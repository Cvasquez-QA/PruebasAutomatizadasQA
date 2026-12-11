import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    entrarIframe,
    iframeTab
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaEjecucionTodosLosProcesos(page, config, ingresar) {
    await ingresar(page, config);

    await page
        .locator('a')
        .filter({
            hasText: 'Procesos'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'CARTERA'
        })
        .first()
        .click();

    await page.waitForTimeout(6000);
    await page.locator('.swal2-confirm.btn.btn-success').first().click();
    await page.waitForTimeout(1500);
    await page.waitForTimeout(4000);

    await page
        .locator('a')
        .filter({
            hasText: 'Procesos'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('span')
        .filter({
            hasText: 'INVENTARIO'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);
    await entrarIframe(page, iframeTab(page));
    await page.waitForTimeout(1500);
    //Validación
    const mensaje = await page.locator('#lblValidacion');
    if (await mensaje.visible) {
        await page
            .locator('#ModalValidaciones button')
            .filter({
                hasText: 'Aceptar'
            })
            .first()
            .click();

        await page.waitForTimeout(1500);
    }
    if (await mensaje.visible) {
        await page
            .locator('#ModalValidaciones button')
            .filter({
                hasText: 'Aceptar'
            })
            .first()
            .click();

        await page.waitForTimeout(1500);
    }
    await page.locator('.swal2-confirm.btn.btn-success').first().click();
    await page.waitForTimeout(1500);

    await page
        .locator('a')
        .filter({
            hasText: 'Procesos'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);

    await page
        .locator('a')
        .filter({
            hasText: 'INVENTARIO CON SALDO INICIAL'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);
    if (await mensaje.visible) {
        await page
            .locator('#ModalValidaciones button')
            .filter({
                hasText: 'Aceptar'
            })
            .first()
            .click();

        await page.waitForTimeout(1500);
    }
    if (await mensaje.visible) {
        await page
            .locator('#ModalValidaciones button')
            .filter({
                hasText: 'Aceptar'
            })
            .first()
            .click();

        await page.waitForTimeout(1500);
    }
    await page.locator('.swal2-confirm.btn.btn-success').first().click();
    await page.waitForTimeout(1500);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba ejecucion todos los procesos mierp - Test Happgi', async ({ page }) => {
        await ejecutarPruebaEjecucionTodosLosProcesos(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba ejecucion todos los procesos mierp - MiHappgi', async ({ page }) => {
        await ejecutarPruebaEjecucionTodosLosProcesos(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
