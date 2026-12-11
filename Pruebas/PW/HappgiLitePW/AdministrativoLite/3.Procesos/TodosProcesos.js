import {
    test,
    expect,
    abrirMenuHappgi,
    cerrarPestana,
    cerrarSesion,
    iframeTab,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    salirIframe,
    entrarIframe,
    esVisible
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const btnConfirmarSwal = page => page.locator('.swal2-confirm.btn.btn-success');
const btnAceptarValidacion = page =>
    page.locator('#ModalValidaciones button').filter({
        hasText: 'Aceptar'
    });

/**
 * Abre la opción del menú Procesos. En Happgi Plus las opciones se llaman "Cartera", "Pedidos", "Inventario"
 * e "Inventario con saldo inicial" (antes se buscaban en mayúsculas en todo el documento).
 * Se busca dentro del módulo Procesos porque "Cartera", "Pedidos" e "Inventario" también existen en otros menús.
 */
async function abrirMenuProceso(page, nombreProceso) {
    await abrirMenuHappgi(page, 'Procesos', nombreProceso);
    await salirIframe(page);
    await page.waitForTimeout(1500);
}

async function confirmarProceso(page) {
    if (await esVisible(btnConfirmarSwal(page))) {
        await btnConfirmarSwal(page).first().click();
        await page.waitForTimeout(1500);
    }
}

async function aceptarValidacionesSiExisten(page) {
    if (await esVisible(btnAceptarValidacion(page))) {
        await btnAceptarValidacion(page).first().click();
        await page.waitForTimeout(1500);
    }
    if (await esVisible(btnAceptarValidacion(page))) {
        await btnAceptarValidacion(page).first().click();
        await page.waitForTimeout(1500);
    }
}

async function ejecutarProcesoConIframeOpcional(page, nombreProceso) {
    const pestanasAntes = await iframeTab(page).count();
    await abrirMenuProceso(page, nombreProceso);

    if ((await iframeTab(page).count()) > pestanasAntes) {
        await entrarIframe(page, iframeTab(page).nth(-1));
        await page.waitForTimeout(1500);
        await aceptarValidacionesSiExisten(page);
        await confirmarProceso(page);
        await cerrarPestana(page);
        return;
    }

    await aceptarValidacionesSiExisten(page);
    await confirmarProceso(page);
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);

    // CARTERA
    await abrirMenuProceso(page, 'Cartera');
    await page.waitForTimeout(5000);
    await confirmarProceso(page);

    // PEDIDOS
    await abrirMenuProceso(page, 'Pedidos');
    await confirmarProceso(page);

    // INVENTARIO
    await ejecutarProcesoConIframeOpcional(page, 'Inventario');

    // INVENTARIO CON SALDO INICIAL
    await ejecutarProcesoConIframeOpcional(page, 'Inventario con saldo inicial');

    await cerrarSesion(page);
}

test.describe('Prueba Procesos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba ejecucion todos los procesos testHappgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Procesos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba ejecucion todos los procesos testHappgi - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
