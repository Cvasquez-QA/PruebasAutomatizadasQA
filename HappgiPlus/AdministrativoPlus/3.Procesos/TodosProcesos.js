import { Selector } from 'testcafe';
import {
    cerrarPestana,
    cerrarSesion,
    iframeTab,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
} from '../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';

const btnConfirmarSwal = Selector('.swal2-confirm.btn.btn-success');
const btnAceptarValidacion = Selector('#ModalValidaciones button').withText('Aceptar');

async function abrirMenuProceso(t, nombreProceso, usarSpan = true) {
    const opcion = usarSpan
        ? Selector('span').withText(nombreProceso)
        : Selector('a').withText(nombreProceso);

    await t
        .click(Selector('a').withText('Procesos'))
        .wait(1500)
        .click(opcion)
        .wait(3000);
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

async function ejecutarProcesoConIframeOpcional(t, nombreProceso, usarSpan = true) {
    await abrirMenuProceso(t, nombreProceso, usarSpan);

    if (await iframeTab.exists) {
        await t.switchToIframe(iframeTab).wait(1500);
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
        await abrirMenuProceso(t, 'CARTERA');
        await t.wait(5000);
        await confirmarProceso(t);
    
        // PEDIDOS
        await abrirMenuProceso(t, 'PEDIDOS');
        await confirmarProceso(t);
    
        // INVENTARIO
        await ejecutarProcesoConIframeOpcional(t, 'INVENTARIO');
    
        // INVENTARIO CON SALDO INICIAL
        await ejecutarProcesoConIframeOpcional(t, 'INVENTARIO CON SALDO INICIAL', false);
    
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
