import { Selector } from 'testcafe';
import {
    abrirMenuHappgi,
    cerrarPestana,
    cerrarSesion,
    iframeTab,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
} from '../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const btnConfirmarSwal = Selector('.swal2-confirm.btn.btn-success');
const btnAceptarValidacion = Selector('#ModalValidaciones button').withText('Aceptar');

/**
 * Abre la opción del menú Procesos. En Happgi Plus las opciones se llaman "Cartera", "Pedidos", "Inventario"
 * e "Inventario con saldo inicial" (antes se buscaban en mayúsculas en todo el documento).
 * Se busca dentro del módulo Procesos porque "Cartera", "Pedidos" e "Inventario" también existen en otros menús.
 */
async function abrirMenuProceso(t, nombreProceso) {
    await abrirMenuHappgi(t, 'Procesos', nombreProceso);
    await t.switchToMainWindow().wait(1500);
}

async function confirmarProceso(t) {
    if (await btnConfirmarSwal.visible) {
        await t.click(btnConfirmarSwal).wait(1500);
    }
}

async function aceptarValidacionesSiExisten(t) {
    if (await btnAceptarValidacion.visible) {
        await t.click(btnAceptarValidacion).wait(1500);
    }
    if (await btnAceptarValidacion.visible) {
        await t.click(btnAceptarValidacion).wait(1500);
    }
}

async function ejecutarProcesoConIframeOpcional(t, nombreProceso) {
    const pestanasAntes = await iframeTab.count;
    await abrirMenuProceso(t, nombreProceso);

    if (await iframeTab.count > pestanasAntes) {
        await t.switchToIframe(iframeTab.nth(-1)).wait(1500);
        await aceptarValidacionesSiExisten(t);
        await confirmarProceso(t);
        await cerrarPestana(t);
        return;
    }

    await aceptarValidacionesSiExisten(t);
    await confirmarProceso(t);
}

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    
        // CARTERA
        await abrirMenuProceso(t, 'Cartera');
        await t.wait(5000);
        await confirmarProceso(t);
    
        // PEDIDOS
        await abrirMenuProceso(t, 'Pedidos');
        await confirmarProceso(t);
    
        // INVENTARIO
        await ejecutarProcesoConIframeOpcional(t, 'Inventario');
    
        // INVENTARIO CON SALDO INICIAL
        await ejecutarProcesoConIframeOpcional(t, 'Inventario con saldo inicial');
    
        await cerrarSesion(t);
}

fixture `Prueba Procesos - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba ejecucion todos los procesos testHappgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Procesos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba ejecucion todos los procesos testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
