import {
    test,
    expect,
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
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MICIUDAD';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';
const ZONA = '05 - ANTIOQUIA';
const DANE_CIUDAD = '13006 - ACHÍ';
const PAIS = 'MIPAIS';
const PAIS_ISO = 'AF - Afganistán';

async function ejecutarPrueba(page, config, ingresar) {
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
    await seleccionarOpcion(page, ZONA);
    await page.locator('#txtCiudad_Dane_Ciudad .dx-lookup-field').first().click();
    await seleccionarOpcion(page, DANE_CIUDAD);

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

    await escribir(page.locator('#txtCiudad_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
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
    await eliminarRegistroDesdeGrid(page, '#gridCiudades');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Ciudades - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Ciudades testhappgi CRUD - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Ciudades - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Ciudades testhappgi CRUD - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
