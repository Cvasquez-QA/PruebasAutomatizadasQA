import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirHerramientas360,
    existe,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Herramientas > Parámetros > pestaña Parámetros (test.hgi360.com).
// Deja los nombres de los parámetros en los que usan como nombre de menú las pruebas CRUD:
//  - producto 1..6: Parametro11..Parametro66 (CRUD_ParametroProducto1..6)
//  - tercero 1..5: PT11..PT55 (CRUD_ParametroTercero1UX..5UX)
//  - documento 1: ParamDoc11 (CRUD_ParametroDocumento1UX)
// 14-dic-2026: se agregaron terceros y documento. En test.hgi360.com (8902) habían quedado "TerParQA2" y
// "DocParQA2" (una corrida fallida de 2.Parametros-Parametros no los restauró) y por eso no se encontraban
// en el menú las opciones PT11 y ParamDoc11. Correr esta prueba antes de los CRUD de parámetros.
const NOMBRES = [
    ...['Parametro11', 'Parametro22', 'Parametro33', 'Parametro44', 'Parametro55', 'Parametro66']
        .map((nombre, i) => ({ campo: `StrProductoParametro${i + 1}`, nombre, que: `producto ${i + 1}` })),
    ...['PT11', 'PT22', 'PT33', 'PT44', 'PT55']
        .map((nombre, i) => ({ campo: `StrTerceroParametro${i + 1}`, nombre, que: `tercero ${i + 1}` })),
    { campo: 'StrDocParametro1', nombre: 'ParamDoc11', que: 'documento 1' }
];

const campoParametro = p => `#TxtParametrosGenerales_Params_${p.campo} .dx-texteditor-input`;
const toastExito = page => page.locator('.erp-toast[data-type="success"]').filter({ visible: true });
const botonConfirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirHerramientas360(page, 'Parámetros');
    await page.locator('#tabs_parametros_Params').first().click({ timeout: 20000 });
    await page.locator('#BtnEditar_btn').filter({ visible: true }).first().click({ timeout: 15000 });
    await expect(page.locator(campoParametro(NOMBRES[0])).filter({ visible: true }).first(), 'No se habilitó la edición de parámetros')
        .toBeAttached({ timeout: 10000 });

    for (const p of NOMBRES) {
        await escribir(page.locator(campoParametro(p)), p.nombre);
        await page.keyboard.press('Tab');
    }

    await page.locator('#BtnGuardar_btn').filter({ visible: true }).first().click();
    // Según la versión, el guardado confirma con un toast o con un diálogo "Aceptar"
    if (await existe(botonConfirmar(page), 5000)) {
        await botonConfirmar(page).first().click();
    }
    await page.waitForTimeout(1500);
    const hayToast = await existe(toastExito(page));

    // Validar recargando la pantalla de parámetros
    await cerrarPestana360(page);
    await abrirHerramientas360(page, 'Parámetros');
    await page.locator('#tabs_parametros_Params').first().click({ timeout: 20000 });
    for (const p of NOMBRES) {
        await expect(page.locator(campoParametro(p)).first(),
            `El parámetro de ${p.que} no quedó guardado${hayToast ? '' : ' (no se vio confirmación)'}`)
            .toHaveValue(p.nombre, { timeout: 10000 });
    }

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba ParametroProd1 - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Config Parametros Productos, Terceros y Documentos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});
