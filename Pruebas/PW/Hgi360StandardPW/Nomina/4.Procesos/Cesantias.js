import { test, expect } from '@playwright/test';
import { llenarCampos } from '../../../../../Funciones/HelpersMaestros360PW.js';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirProcesos360,
    elegirEnLookup360,
    existe
} from '../../../../../Funciones/HelpersHgi360PW.js';
import {
    abrirYCerrarLista360,
    elegirEnLista360,
    elegirRegistro360,
    escribirFechaNomina360,
    existeConEspera360
} from '../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Procesos > Cesantías (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy: liquida las
// cesantías del empleado de prueba, las carga en nómina y valida las opciones de impresión.
const FECHA_CORTE = '2026-06-15';
const TASA = '10';
const ANIO = '2026';
const CCOSTO = '07 - Q.A';
const ID_EMPLEADO = '1000099598';

const swal = page => page.locator('.swal2-popup').filter({ visible: true });
const toastError = page => page.locator('.erp-toast[data-type="error"]').filter({ visible: true });

const textoSwal = async page => (await existe(swal(page))) ? (await swal(page).first().innerText()).replace(/\s+/g, ' ') : '';

/** Pulsa el botón y atiende los avisos: si primero pregunta, confirma y espera el resultado. */
async function ejecutarAccion(page, id, accion) {
    await page.locator(`#${id}`).filter({ visible: true }).first().click();
    let espera = 15000;
    while (await existeConEspera360(page, swal(page), espera)) {
        const texto = await textoSwal(page);
        await expect(swal(page).first(), `${accion}: ${texto}`).not.toContainClass('swal2-icon-error');
        const confirmar = swal(page).locator('button.swal2-confirm').filter({ visible: true });
        if (!await existe(confirmar)) {
            await page.waitForTimeout(1000);
            continue;
        }
        const pregunta = await swal(page).first().evaluate((el, c) => el.classList.contains(c), 'swal2-icon-question') || await swal(page).first().evaluate((el, c) => el.classList.contains(c), 'swal2-icon-warning');
        await confirmar.first().click();
        // Al confirmar, el aviso se cierra o lo reemplaza el del resultado
        const inicio = Date.now();
        while (await textoSwal(page) === texto && Date.now() - inicio < 20000) {
            await page.waitForTimeout(500);
        }
        expect(await textoSwal(page) !== texto, `${accion}: el aviso "${texto}" no se cerró`).toBeTruthy();
        if (!pregunta) {
            break;
        }
        espera = 120000;
    }
    await expect(toastError(page), `${accion}: la aplicación mostró un error`).toHaveCount(0);
}

test.describe('Prueba Proceso Cesantias Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Proceso Cesantias - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirProcesos360(page, 'Cesantías');
        await expect(page.locator('#TxtCes_FechaCorte').filter({ visible: true }).first(), 'No se abrió Procesos > Cesantías').toBeAttached({ timeout: 20000 });

        await escribirFechaNomina360(page, '#TxtCes_FechaCorte', FECHA_CORTE);
        await llenarCampos(page, [{ id: 'NumCes_Tasa', valor: TASA }]);
        await elegirEnLista360(page, '#CboCes_Ano', ANIO, ANIO);
        await abrirYCerrarLista360(page, '#TxtCes_Sucursal');
        await elegirEnLookup360(page, '#TxtCes_CCosto', CCOSTO);
        await abrirYCerrarLista360(page, '#TxtCes_SubCCosto');
        await elegirRegistro360(page, '#TxtCes_Empleado', ID_EMPLEADO);

        await ejecutarAccion(page, 'BtnCes_Liquidar', 'Liquidar cesantías');
        await ejecutarAccion(page, 'BtnCes_CargarNomina', 'Cargar cesantías en nómina');

        await page.locator('#BtnCes_Imprimir').locator('.dx-icon-spindown, .dx-dropdowneditor-icon, .dx-buttongroup-item').filter({ visible: true }).last().click();
        const opciones = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
        await expect(opciones.filter({ hasText: 'PDF' }).first(), 'No se visualiza la opción PDF').toBeAttached({ timeout: 10000 });
        await expect(opciones.filter({ hasText: 'Mail' }).first(), 'No se visualiza la opción Mail').toBeAttached();
        await page.keyboard.press('Escape');

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
