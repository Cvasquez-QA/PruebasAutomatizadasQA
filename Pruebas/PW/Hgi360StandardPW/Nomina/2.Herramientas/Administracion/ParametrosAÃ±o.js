import { test, expect } from '@playwright/test';
import { llenarCampos, guardarYConfirmar } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import {
    ingresarAplicacion,
    cerrarSesion360,
    abrirHerramientas360,
    buscarEnGrid360,
    filaGrid360,
    accionFilaGrid360,
    eliminarFilaGrid360,
    existe
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { eliminarSiExiste360 } from '../../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Herramientas > Parametros Año (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy:
// crea el año de prueba con "Cargar", valida los valores por defecto y hace el CRUD. El año se borra al final.
const GRID = 'gridParametrosAno';
const ANIO_PRUEBA = '2023';
const GUARDADO = /almacenad|guardad|cread|actualizad/i;

const VALORES_INICIALES = [
    { id: 'txtParametrosAno_Adm', valor: '01' },
    { id: 'txtParametrosAno_Con', valor: '02' },
    { id: 'txtParametrosAno_SalaMini', valor: '800000' },
    { id: 'txtParametrosAno_AuxTransporte', valor: '1000' },
    { id: 'txtParametrosAno_ValorUVT', valor: '50000' },
    { id: 'txtParametrosAno_Pension', valor: '10' },
    { id: 'txtParametrosAno_Salud', valor: '7' },
    { id: 'txtParametrosAno_Ccf', valor: '1' },
    { id: 'txtParametrosAno_Ibcf', valor: '9825' },
    { id: 'txtParametrosAno_Sena', valor: '78' },
    { id: 'txtParametrosAno_Esap', valor: '99' },
    { id: 'txtParametrosAno_MinEdu', valor: '55' },
    { id: 'txtParametrosAno_PensionE', valor: '78' },
    { id: 'txtParametrosAno_SaludE', valor: '54' }
];
const VALORES_EDITADOS = [
    { id: 'txtParametrosAno_Adm', valor: '12' },
    { id: 'txtParametrosAno_Con', valor: '13' }
];

const MAYORES_A_CERO = [
    'txtParametrosAno_Adm', 'txtParametrosAno_Con', 'txtParametrosAno_SalaMini', 'txtParametrosAno_AuxTransporte',
    'txtParametrosAno_ValorUVT', 'txtParametrosAno_Pension', 'txtParametrosAno_Salud', 'txtParametrosAno_Ccf',
    'txtParametrosAno_Ibcf', 'txtParametrosAno_Sena', 'txtParametrosAno_PensionE', 'txtParametrosAno_SaludE'
];
const EN_CERO = ['txtParametrosAno_Esap', 'txtParametrosAno_MinEdu'];

const btnCerrar = page => page.locator('#BtnCancelarParametrosAno_btn').filter({ visible: true });

/** "1.000.000", "10,00 %", "$ 800.000" -> número. */
async function leerNumero(page, id) {
    const texto = await page.locator(`#${id} .dx-texteditor-input`).first().inputValue();
    const limpio = String(texto || '').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.');
    return parseFloat(limpio);
}

async function abrirParametrosAno(page) {
    await abrirHerramientas360(page, 'Parametros Año');
    await eliminarSiExiste360(page, GRID, ANIO_PRUEBA);
}

async function cargarAnio(page) {
    await page.locator('#BtnNuevoParametrosAno').filter({ visible: true }).first().click();
    await expect(page.locator('#txtParametrosAno_Ano').filter({ visible: true }).first(), 'No se abrió el formulario de Parametros Año').toBeAttached({ timeout: 15000 });
    await llenarCampos(page, [{ id: 'txtParametrosAno_Ano', valor: ANIO_PRUEBA }]);
    await page.locator('#BtnCargarParametrosAno_btn').filter({ visible: true }).first().click();
    await page.waitForTimeout(3000);
}

test.describe('Prueba Parametros Año Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Parametros Año - valores por defecto al crear - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirParametrosAno(page);
        await cargarAnio(page);

        for (const id of MAYORES_A_CERO) {
            expect(await leerNumero(page, id), `El valor por defecto de ${id} es menor o igual a 0`).toBeGreaterThan(0);
        }
        for (const id of EN_CERO) {
            expect(await leerNumero(page, id), `El valor por defecto de ${id} debería ser 0`).toEqual(0);
        }

        await btnCerrar(page).first().click();
        await page.waitForTimeout(1500);
        if (await existe(page.locator('button.swal2-confirm').filter({ visible: true }))) {
            await page.locator('button.swal2-confirm').filter({ visible: true }).first().click();
        }
        await eliminarSiExiste360(page, GRID, ANIO_PRUEBA);
        await cerrarSesion360(page);
    });

    test('Parametros Año - CRUD y persistencia - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirParametrosAno(page);
        await cargarAnio(page);

        await llenarCampos(page, VALORES_INICIALES);
        await guardarYConfirmar(page, 'BtnGuardarParametrosAno_btn', GUARDADO, `Crear Parametros Año ${ANIO_PRUEBA}`);
        await buscarEnGrid360(page, GRID, ANIO_PRUEBA);
        await expect(filaGrid360(page, GRID, ANIO_PRUEBA).first(), 'No se creó el registro del año').toBeAttached({ timeout: 15000 });

        await accionFilaGrid360(page, GRID, ANIO_PRUEBA, 'Editar');
        await llenarCampos(page, VALORES_EDITADOS);
        await guardarYConfirmar(page, 'BtnGuardarParametrosAno_btn', GUARDADO, `Editar Parametros Año ${ANIO_PRUEBA}`);

        await buscarEnGrid360(page, GRID, ANIO_PRUEBA);
        await accionFilaGrid360(page, GRID, ANIO_PRUEBA, 'Editar');
        await expect(page.locator('#txtParametrosAno_Adm').filter({ visible: true }).first(), 'No se abrió la edición del año').toBeAttached({ timeout: 15000 });
        await page.waitForTimeout(1500);
        expect(await leerNumero(page, 'txtParametrosAno_Adm'), 'El valor administrativo no se guardó').toEqual(12);
        expect(await leerNumero(page, 'txtParametrosAno_Con'), 'El valor contable no se guardó').toEqual(13);
        await btnCerrar(page).first().click();
        await page.waitForTimeout(1500);

        await buscarEnGrid360(page, GRID, ANIO_PRUEBA);
        await eliminarFilaGrid360(page, GRID, ANIO_PRUEBA);
        await cerrarSesion360(page);
    });
});
