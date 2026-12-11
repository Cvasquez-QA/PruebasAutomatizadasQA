import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MICIUDAD';
const DESCRIPCION = 'MIDESCRIPCION';
const NUEVA_DESCRIPCION = 'MINUEVADESCRIPCION';

async function ejecutarPruebaCiudadesHappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CIUDADES');
    await eliminarRegistroSiExiste(page, '#gridCiudades', CODIGO);
    await page.locator('#gridCiudades .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtCiudad_Idfocus'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCiudad_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Zonas .dx-lookup-field').first().click();

    await page
        .locator('.dx-list-item')
        .filter({
            hasText: '05 - ANTIOQUIA'
        })
        .first()
        .click();

    await page.locator('#txtCiudad_Dane_Ciudad .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '13006 - ACHÍ'
        })
        .nth(9)
        .click();

    await escribir(page.locator('#txtCiudad_Dane_Pais .dx-texteditor-input'), 'MIPAIS', {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Dane_PaisIso .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'AF - Afganistán'
        })
        .nth(9)
        .click();

    await page
        .locator('#BtnGuardarCiudad span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridCiudades td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridCiudades [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtCiudad_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCiudad_Descripcion .dx-texteditor-input'), NUEVA_DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarCiudad div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await eliminarRegistroSiExiste(page, '#gridCiudades', CODIGO);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Ciudades - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Ciudades Happgi CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaCiudadesHappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Ciudades - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Ciudades Happgi CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaCiudadesHappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
