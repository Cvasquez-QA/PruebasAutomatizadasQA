import { Selector } from 'testcafe';
import { cerrarSesion, ingresarAplicacion, cerrarPestana } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js'; 

const CONSULTA_IA = 'hola';

fixture `Prueba IA - Test HappgiLite`
    .page (testHappgiLiteAdminConfig.pagina)

test('Prueba Respuesta IA testhappgi', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await t
        .click(Selector('a').withText('IA'))    
        .click(Selector('span').withText('INTELIGENCIA ARTIFICIAL'))
        .wait(1500)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
        .typeText('#ConsultaIA .dx-texteditor-input', CONSULTA_IA)
        .click('#IAConsultar .dx-icon.dx-icon-arrowup')
        .wait(5000)
        .expect((Selector('#RespuestaIA .text').nth(1)).exists).ok()
    await cerrarPestana(t);
    await cerrarSesion(t);
 });