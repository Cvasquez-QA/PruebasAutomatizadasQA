import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    escribir,
    localizar,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
//En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan

const CODIGO_CIUDAD = 'MICIUDAD';
const DESCRIPCION_CIUDAD = 'MIDESCRIPCION';
const DESCRIPCION_CIUDAD_EDITADA = 'MINUEVADESCRIPCION';
const ZONA_INICIAL = 'GENERAL';
const ZONA_EDITADA = 'ZONA';
const CIUDAD_DANE = 'AGUADAS';
const PAIS = 'MIPAIS';
const PAIS_ISO = 'Alemania';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CIUDADES');

    await page.locator('#gridCiudades .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtCiudad_Idfocus'), CODIGO_CIUDAD, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCiudad_Descripcion .dx-texteditor-input'), DESCRIPCION_CIUDAD, {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Zonas .dx-lookup-field').first().click();
    await seleccionarOpcion(page, ZONA_INICIAL);
    await page.locator('#txtCiudad_Dane_Ciudad .dx-lookup-field').first().click();

    await escribir(localizar(page, filtrarPor), 'CIUDAD_DANE', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, CIUDAD_DANE);

    await escribir(page.locator('#txtCiudad_Dane_Pais .dx-texteditor-input'), PAIS, {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Dane_PaisIso .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PAIS_ISO);

    await page
        .locator('#BtnGuardarCiudad span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await escribir(page.locator('#gridCiudades .dx-texteditor-input'), CODIGO_CIUDAD, {
        reemplazar: false
    });

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridCiudades td')
            .filter({
                hasText: CODIGO_CIUDAD
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridCiudades [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtCiudad_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCiudad_Descripcion .dx-texteditor-input'), DESCRIPCION_CIUDAD_EDITADA, {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Zonas .dx-lookup-field').first().click();
    await seleccionarOpcion(page, ZONA_EDITADA);

    await page
        .locator('#BtnGuardarCiudad div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await eliminarRegistroDesdeGrid(page, '#gridCiudades');
    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Ciudades Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Ciudades - Mi Happgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Ciudades Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Ciudades - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
