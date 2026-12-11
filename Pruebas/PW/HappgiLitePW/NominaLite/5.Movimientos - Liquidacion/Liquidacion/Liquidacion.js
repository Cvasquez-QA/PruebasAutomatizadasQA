import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirMovimiento,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const probarMovimientoLiquidacion = async (page, config, ingresar) => {
    await ingresar(page, config);
    await abrirMovimiento(page, 'LIQUIDACION');
    await page.locator('#txt_lista_NominaEmpleado .dx-lookup-field').first().click();

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        config.idEmpleado,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: `${config.idEmpleado} - ${config.nombreEmpleado}`
        })
        .nth(9)
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page.locator('#gridLiquidacionEmpleado td').first(),
        'no se ha liquidado u ocurrió un error con este usuario'
    ).toBeAttached();

    await cerrarSesion(page);
};

test.describe('Prueba Movimiento Liquidacion Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Movimiento liquidacion', async ({ page }) => {
        await probarMovimientoLiquidacion(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Movimiento Liquidacion Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Movimiento liquidacion', async ({ page }) => {
        await probarMovimientoLiquidacion(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
