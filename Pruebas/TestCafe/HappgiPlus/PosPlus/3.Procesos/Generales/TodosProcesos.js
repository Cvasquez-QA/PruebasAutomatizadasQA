import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaEjecucionTodosLosProcesos(t, config, ingresar) {
     await ingresar(t, config);
    await t
        .click(Selector('a').withText('Procesos'))
        .click(Selector('span').withText('CARTERA'))
        .wait(6000)
            .click(Selector('.swal2-confirm.btn.btn-success'))
            .wait(1500)
        await t 
        .wait(4000)
        .click(Selector('a').withText('Procesos'))
        .wait(2000)
        .click(Selector('span').withText('INVENTARIO'))
        .wait(1500)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
     //Validación
     const mensaje = await Selector('#lblValidacion');
         if(await mensaje.visible){
            await t
            .click(Selector('#ModalValidaciones button').withText('Aceptar'))
            .wait(1500)
        }
         if(await mensaje.visible){
            await t
            .click(Selector('#ModalValidaciones button').withText('Aceptar'))
            .wait(1500)
        }
        await t
        .click(Selector('.swal2-confirm.btn.btn-success'))
        .wait(1500)
        .click(Selector('a').withText('Procesos'))
        .wait(1500)
        .click(Selector('a').withText('INVENTARIO CON SALDO INICIAL'))
        .wait(1500)
         if(await mensaje.visible){
            await t
            .click(Selector('#ModalValidaciones button').withText('Aceptar'))
            .wait(1500)
        }
         if(await mensaje.visible){
            await t
            .click(Selector('#ModalValidaciones button').withText('Aceptar'))
            .wait(1500)
        }
            await t
            .click(Selector('.swal2-confirm.btn.btn-success'))
            .wait(1500);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba ejecucion todos los procesos mierp - Test Happgi', async t => {
    await ejecutarPruebaEjecucionTodosLosProcesos(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba ejecucion todos los procesos mierp - MiHappgi', async t => {
    await ejecutarPruebaEjecucionTodosLosProcesos(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
