import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    filtrarPor,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
//En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan

const CODIGO_EMPRESA = '1';
const CIUDAD_EMPRESA = 'MEDELLÍN';
const CIUDAD_EMPRESA_EDITADA = 'AGUADAS';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'EMPRESAS');

    await expect(
        page
            .locator('#gridEmpresas td')
            .filter({
                hasText: CODIGO_EMPRESA
            })
            .first(),
        'no se encuentra registrada la empresa 1'
    ).toBeAttached();

    await page.locator('#gridEmpresas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtEmpresa_Ciudad .dx-lookup-field').first().click();
    //.typeText('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input','05001')
    //.wait(2000)
    await filtrarPor(page, CIUDAD_EMPRESA_EDITADA);
    await seleccionarOpcion(page, CIUDAD_EMPRESA_EDITADA);

    await page
        .locator('#BtnGuardarEmpresa span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.locator('#gridEmpresas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await expect(
        page
            .locator('#txtEmpresa_Ciudad .dx-lookup-field')
            .filter({
                hasText: CIUDAD_EMPRESA
            })
            .first(),
        'no se encuentra registrada la ciudad'
    ).toBeVisible();

    await page.locator('#txtEmpresa_Ciudad .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CIUDAD_EMPRESA);

    await page
        .locator('#BtnGuardarEmpresa span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Empresas Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Empresas - Mi Happgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Empresas Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Empresas - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
