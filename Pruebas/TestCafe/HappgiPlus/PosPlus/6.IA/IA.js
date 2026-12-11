import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaRespuestaIa(t, config, ingresar) {
    await ingresar(t, config);
    await t 
        .click(Selector('a').withText('IA'))    
        .click(Selector('span').withText('INTELIGENCIA ARTIFICIAL'))
        .wait(1500)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
        .typeText('#ConsultaIA .dx-texteditor-input', 'hola')
        .click('#IAConsultar .dx-icon.dx-icon-arrowup')
        .wait(5000)
        .expect((Selector('#RespuestaIA .text').nth(1)).exists).ok();
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Respuesta IA - Test Happgi', async t => {
    await ejecutarPruebaRespuestaIa(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Respuesta IA - MiHappgi', async t => {
    await ejecutarPruebaRespuestaIa(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
