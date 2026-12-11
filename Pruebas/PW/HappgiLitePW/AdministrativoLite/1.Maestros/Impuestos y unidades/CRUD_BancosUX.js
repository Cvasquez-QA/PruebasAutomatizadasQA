import {
    test,
    expect,
    filtrarPor,
    seleccionarOpcion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Código único por ejecución: un banco que quedó de otra ejecución puede tener movimientos y no se deja eliminar
const CODIGO = `qab${Date.now().toString().slice(-7)}`;
const DESCRIPCION = 'midescripcion';
const CONSECUTIVO = '1212';
const FILTRO_CUENTA_ACTIVO = 'ACTIVO';
const OPCION_CUENTA_ACTIVO = '1 - ACTIVO';
const OPCION_TIPO_AHORROS = 'Ahorros';
const NUMERO_CUENTA = '24006124298';
const FILTRO_ENTIDAD_FIN = '07';
const OPCION_BANCOLOMBIA = '07 - BANCOLOMBIA';
const FILTRO_GENERAL = 'GENERAL';
const OPCION_GENERAL = '0 - GENERAL';
const FILTRO_CCOSTO = 'GENERAL';
const OPCION_FORMATO_BANCOLOMBIA = 'BancolombiaSAP';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'BANCOS');
    await eliminarRegistroSiExiste(page, '#gridBancos', CODIGO);
    await page.locator('#gridBancos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtBancos_Codigofoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtBancos_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarBanco span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridBancos td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridBancos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtBancos_Consecutivo .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtBancos_Consecutivo .dx-texteditor-input'), CONSECUTIVO, {
        reemplazar: false
    });

    await page
        .locator('#txtBancos_AutoIncremento span')
        .filter({
            hasText: 'AutoIncremento'
        })
        .first()
        .click();

    await page.locator('#txtMaestroBancos_CuentaPCGA div').first().click();

    // La lista de cuentas es larga: se filtra para que aparezca la cuenta 1 - ACTIVO
    await escribir(
        page
            .locator('.dx-overlay-content .dx-texteditor-input')
            .filter({
                visible: true
            })
            .nth(0),
        FILTRO_CUENTA_ACTIVO,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, OPCION_CUENTA_ACTIVO);
    await page.locator('#txtMaestroBancos_CuentaNIIF div').first().click();

    // La lista de cuentas es larga: se filtra para que aparezca la cuenta 1 - ACTIVO
    await escribir(
        page
            .locator('.dx-overlay-content .dx-texteditor-input')
            .filter({
                visible: true
            })
            .nth(0),
        FILTRO_CUENTA_ACTIVO,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, OPCION_CUENTA_ACTIVO);
    await page.locator('#txtBancos_Tipo div').first().click();
    await seleccionarOpcion(page, OPCION_TIPO_AHORROS);
    await page.locator('#txtBancos_NroCuenta .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtBancos_NroCuenta .dx-texteditor-input'), NUMERO_CUENTA, {
        reemplazar: false
    });

    await page.locator('#txtMaestroBancos_EntidadFin .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_ENTIDAD_FIN);
    await seleccionarOpcion(page, OPCION_BANCOLOMBIA);
    await page.locator('#txtMaestroBancos_Tercero .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_GENERAL);
    await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtBancos_Formato .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_FORMATO_BANCOLOMBIA);
    await page.locator('#txtMaestroBancos_CCosto .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_CCOSTO);
    await page.waitForTimeout(2000);

    await filtrarPor(page, FILTRO_GENERAL);
    await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtBancos_Red .dx-radiobutton-icon').nth(1).click();

    await page
        .locator('#BtnActualizarBanco span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await eliminarRegistroDesdeGrid(page, '#gridBancos');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Banco - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Banco CRUD happgi test - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Banco - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Banco CRUD happgi test - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
