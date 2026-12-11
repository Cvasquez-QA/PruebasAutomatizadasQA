import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaRedireccionamientoCanalDeYoutube(t, config, ingresar) {
    await ingresar(t, config);
    await t 
        //Se ingresa al maestro de ayuda
    //Canal de Youtube
        .wait(3000)
        .click(Selector('#MenuPrincipal a').withText('Ayuda'))    
        .wait(2000)
        .click(Selector('span').withText('CANAL YOUTUBE'))
        .wait(12000)
        .expect(Selector('#page-header [class^="yt-core-attributed-string yt-core-attributed-strin"]').exists).ok('No se dirigió al canal de youtube de Happgi')
        .closeWindow();
    await cerrarPestana(t);
    await cerrarSesion(t);

}
async function ejecutarPruebaConexionRemota(t, config, ingresar) {
    await ingresar(t, config);
    await t 
        //Se ingresa al maestro de ayuda
     //Conexion Remota
        .wait(3000)
        .click(Selector('#MenuPrincipal a').withText('Ayuda'))    
        .click(Selector('#LinkManualUsuarioApp2 span').withText('SOPORTE REMOTO'))    
        .wait(5000)
        .expect((Selector('h3').withText('Términos y condiciones para la conexión remota')).exists).ok('No se dirigió al Apartado de Soporte Remoto de Happgi')
        .closeWindow();
    await cerrarPestana(t);
    await cerrarSesion(t);

}
async function ejecutarPruebaDocumentacion(t, config, ingresar) {
    await ingresar(t, config);
    await t 
        //Se ingresa al maestro de ayuda
    //Documentacion
        .wait(3000)
        .click(Selector('#MenuPrincipal a').withText('Ayuda'))    
        .wait(2000)
        .click(Selector('#LinkManualUsuarioApp3 span').withText('DOCUMENTACIÓN')) 
        .wait(8000)
        .expect((Selector('main h1').withText('Centro de ayuda Happgi')).exists).ok('No se dirigió al Centro de ayuda Happgi')
        .closeWindow();
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Redireccionamiento canal de Youtube - Test Happgi', async t => {
    await ejecutarPruebaRedireccionamientoCanalDeYoutube(t, testHappgiPosConfig, ingresarAplicacion);
});

test('Prueba Conexion Remota - Test Happgi', async t => {
    await ejecutarPruebaConexionRemota(t, testHappgiPosConfig, ingresarAplicacion);
});

test('Prueba Documentacion - Test Happgi', async t => {
    await ejecutarPruebaDocumentacion(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Redireccionamiento canal de Youtube - MiHappgi', async t => {
    await ejecutarPruebaRedireccionamientoCanalDeYoutube(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});

test('Prueba Conexion Remota - MiHappgi', async t => {
    await ejecutarPruebaConexionRemota(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});

test('Prueba Documentacion - MiHappgi', async t => {
    await ejecutarPruebaDocumentacion(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
