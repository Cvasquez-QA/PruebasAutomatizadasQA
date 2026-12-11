import { miHappgiNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirProcesos,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    salirIframe
} from '../../../../../Funciones/HelpersHappgiPW.js';

const BANCO = 'BANCOLOMBIA';
const FORMA_PAGO = 'Transferencia';
const MENSAJE_PROCESO_FINALIZADO = 'Proceso Finalizado';
const ID_EMPLEADO = '1000099598';

async function seleccionarLookup(page, hostSelector, texto) {
    await page.locator(`${hostSelector} .dx-lookup-field`).first().click();
    await seleccionarOpcion(page, texto);
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirProcesos(page, 'LIQUIDACIÓN DE PERIODO');

    await seleccionarLookup(page, '#txtMaestroLiquidarPeriodo_Banco', BANCO);
    await seleccionarLookup(page, '#txtMaestroLiquidarPeriodo_FormaDePago', FORMA_PAGO);

    await page.locator('#txtMaestroLiquidarPeriodo_Empleado div').first().click();
    await filtrarPor(page, ID_EMPLEADO);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, ID_EMPLEADO);

    await page
        .locator('span')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page
        .locator('#BtnLiquidarPeriodo span')
        .filter({
            hasText: 'Liquidar'
        })
        .first()
        .click();

    await page.waitForTimeout(5000);

    const mensaje = await page.locator('#swal2-content').first().innerText();
    await expect(mensaje, 'no se realizó la liquidación corretamente').toEqual(MENSAJE_PROCESO_FINALIZADO);

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Proceso Liquidacion Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Proceso liquidacion', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Proceso Liquidacion Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Proceso liquidacion', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
