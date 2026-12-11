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

const CODIGO = 'MICODIGO123VENDEDOR';
const NOMBRE = 'VENDEDORCITO';
const NOMBRE_EDIT = 'Vendedor Pérez';
const FILTRO_GENERAL = 'General';
const OPCION_GENERAL = '0 - GENERAL';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'VENDEDORES');
    await eliminarRegistroSiExiste(page, '#gridVendedores', CODIGO);
    await page.locator('#gridVendedores .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtVendedor_Codigo'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtVendedores_Nombre .dx-texteditor-input'), NOMBRE, {
        reemplazar: false
    });

    await page.locator('#txtVendedores_ReporteA .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_GENERAL);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtVendedores_Sucursal .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_GENERAL);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtVendedores_Activo .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnGuardarVendedor div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridVendedores td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridVendedores [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtVendedores_Nombre .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Control+A');

    await escribir(page.locator('#txtVendedores_Nombre .dx-texteditor-input'), NOMBRE_EDIT, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarVendedor span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await eliminarRegistroDesdeGrid(page, '#gridVendedores');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Vendedores - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba CRUD Vendedor testhappgilite - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Vendedores - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba CRUD Vendedor testhappgilite - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
