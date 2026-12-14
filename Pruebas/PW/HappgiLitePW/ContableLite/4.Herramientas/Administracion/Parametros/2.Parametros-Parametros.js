import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
    localizar,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// En Happgi Lite la pestaña "Parámetros" solo muestra "Mostrar en documentos > ParamDoc 1".
// Los parámetros de terceros, productos, F4/F8, etc. están ocultos, por eso la prueba solo valida ParamDoc 1.
const CAMPO_DOC_PARAMETRO_1 = '#TxtParametrosGenerales_Params_StrDocParametro1 .dx-texteditor-input';
const DOC_PARAM_1_PRUEBA = 'ParametroDocQA';
const MENSAJE_VALIDACION = 'No se guardó el cambio';

async function abrirPestanaParametros(page) {
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.waitForTimeout(3000);
    await page.locator('#tabs_parametros_Params').first().click();

    await page
        .locator('#BtnEditar div')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#tabs_parametros_Params').first().click();

    await expect(localizar(page, CAMPO_DOC_PARAMETRO_1).first(), 'No se ve el campo ParamDoc 1').toBeVisible();
}

async function guardarDocParametro1(page, valor) {
    await localizar(page, CAMPO_DOC_PARAMETRO_1).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(localizar(page, CAMPO_DOC_PARAMETRO_1), valor, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardar div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirPestanaParametros(page);
    const valorOriginal = await localizar(page, CAMPO_DOC_PARAMETRO_1).first().inputValue();
    await guardarDocParametro1(page, DOC_PARAM_1_PRUEBA);
    await cerrarPestana(page);

    await abrirPestanaParametros(page);
    await expect(localizar(page, CAMPO_DOC_PARAMETRO_1).first(), MENSAJE_VALIDACION).toHaveValue(DOC_PARAM_1_PRUEBA);

    // Restaurar el valor que tenía antes de la prueba
    await guardarDocParametro1(page, valorOriginal || 'Parametro Doc 1');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Parametros - Parametros - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Parametros Happgi Contable - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Parametros - Parametros - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Parametros Happgi Contable - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
