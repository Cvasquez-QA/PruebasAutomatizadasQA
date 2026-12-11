import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MICODIGO123VENDEDOR';

async function ejecutarPruebaVendedoresTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'VENDEDORES');

    if (
        await existe(
            page.locator('#gridVendedores td').filter({
                hasText: CODIGO
            })
        )
    ) {
        await eliminarRegistroDesdeGrid(page, '#gridVendedores');
    }
    await page.locator('#gridVendedores .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtVendedor_Codigo'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtVendedores_Nombre .dx-texteditor-input'), 'VENDEDORCITO', {
        reemplazar: false
    });

    await page.locator('#txtVendedores_ReporteA .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'GENERAL'
        })
        .first()
        .click();

    await page.locator('#txtVendedores_Sucursal .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'GENERAL'
        })
        .first()
        .click();

    await page.locator('#txtVendedores_Activo .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnActualizarVendedor div')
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

    await escribir(page.locator('#txtVendedores_Nombre .dx-texteditor-input'), 'Vendedor Pérez', {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarVendedor span')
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

test.describe('Prueba Vendedores - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Vendedores TestHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaVendedoresTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Vendedores - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Vendedores TestHappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaVendedoresTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
