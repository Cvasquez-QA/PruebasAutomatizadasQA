import { miHappgiNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirNominaE,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../Funciones/HelpersHappgiPW.js';

const AMBIENTE_HABILITACION = '2 - Habilitación';
const ID_SET_ENVIO = '1';
const ID_SET_CONSULTA = '2';

const probarEnvioNominaE = async (page, config, ingresar) => {
    await ingresar(page, config);
    await abrirNominaE(page, 'ENVIO');
    await page.locator('#Documentos_Electronicos_Ambiente .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: AMBIENTE_HABILITACION
        })
        .nth(9)
        .click();

    await escribir(page.locator('#Documentos_NominaElectronica_IdSetDian_Cursor'), ID_SET_ENVIO, {
        reemplazar: false
    });

    await page
        .locator('#DocumentosNominaElectronicaConsultaController div')
        .filter({
            hasText: 'Cargar'
        })
        .nth(5)
        .click();

    await page.waitForTimeout(2000);

    await escribir(page.locator('#ListagridDocumentosNominaElectronica .dx-texteditor-input'), config.idEmpleado, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    await page.locator('#ListagridDocumentosNominaElectronica .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnEnvioDianEnvios div')
        .filter({
            hasText: 'Enviar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await abrirNominaE(page, 'ENVIO');
    await page.waitForTimeout(2000);
    await page.locator('#tabs_documento_Consulta').first().click();
    await page.locator('#Documentos_Electronicos_Ambiente .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: AMBIENTE_HABILITACION
        })
        .nth(9)
        .click();

    await escribir(page.locator('#Documentos_NominaElectronica_IdSetDian_Cursor'), ID_SET_CONSULTA, {
        reemplazar: false
    });

    await page
        .locator('#DocumentosNominaElectronicaConsultaController div')
        .filter({
            hasText: 'Cargar'
        })
        .nth(5)
        .click();

    await page.waitForTimeout(2000);

    await escribir(
        page.locator('#ListagridDocumentosNominaElectronicaEnviados .dx-texteditor-input'),
        config.idEmpleado,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#ListagridDocumentosNominaElectronicaEnviados td')
            .filter({
                hasText: config.idEmpleado
            })
            .first(),
        'No se envió correctamente'
    ).toBeAttached();

    await cerrarSesion(page);
};

test.describe('Prueba Nomina E Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Enviar NominaE', async ({ page }) => {
        await probarEnvioNominaE(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Nomina E Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Enviar NominaE', async ({ page }) => {
        await probarEnvioNominaE(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
