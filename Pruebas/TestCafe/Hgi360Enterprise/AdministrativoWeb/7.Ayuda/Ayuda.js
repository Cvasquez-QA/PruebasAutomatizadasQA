import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Ayuda del menú lateral (Administrativo 360). Revisado en vivo el 14-dic-2026 (8902, AutAdmin).
 * El panel de Ayuda (#BtnErpAyudaToggle) tiene: Chatea con Isa (#ErpAyudaChatIsa, abre #isa-chatbot-widget),
 * Soporte Remoto (#LinkManualUsuarioApp2 -> https://hgi.com.co/conexion-remota/, título h2) y Documentación
 * (#LinkManualUsuarioApp3 -> http://documentacionerpweb.hginet.co/, que muestra el centro de ayuda en un iframe).
 * Ya no hay "CANAL YOUTUBE" ni el menú viejo #MenuPrincipal, así que esa prueba se quitó.
 */
const enlaceAyuda = id => Selector(`#${id}`);

async function abrirEnlaceAyuda(t, id) {
    if (!await enlaceAyuda(id).filterVisible().with({ timeout: 3000 }).exists) {
        await t.click('#BtnErpAyudaToggle').wait(1000);
    }
    await t.click(enlaceAyuda(id).filterVisible());
}

async function pruebaChatIsa(t, config) {
    await ingresarAplicacion(t, config);
    await abrirEnlaceAyuda(t, 'ErpAyudaChatIsa');
    await t.expect(Selector('#isa-chatbot-widget').filterVisible().with({ timeout: 15000 }).exists).ok('No se abrió el chat con Isa');
    await cerrarSesion360(t);
}

async function pruebaSoporteRemoto(t, config) {
    await ingresarAplicacion(t, config);
    await t.expect(enlaceAyuda('LinkManualUsuarioApp2').getAttribute('href')).contains('hgi.com.co/conexion-remota');
    await abrirEnlaceAyuda(t, 'LinkManualUsuarioApp2'); // target=_blank: TestCafe pasa a la ventana nueva
    await t
        .expect(Selector('h1, h2, h3').withText(/Términos y condiciones para la conexión remota/i).with({ timeout: 20000 }).exists)
        .ok('No se dirigió al apartado de Soporte Remoto de HGI')
        .closeWindow();
    await cerrarSesion360(t);
}

async function pruebaDocumentacion(t, config) {
    await ingresarAplicacion(t, config);
    await t.expect(enlaceAyuda('LinkManualUsuarioApp3').getAttribute('href')).contains('documentacionerpweb.hginet.co');
    await abrirEnlaceAyuda(t, 'LinkManualUsuarioApp3');
    await t
        .expect(Selector('iframe[src*="centro-ayuda"]').with({ timeout: 20000 }).exists)
        .ok('No se dirigió al Centro de ayuda HGI360')
        .closeWindow();
    await cerrarSesion360(t);
}

fixture `Ayuda - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Chatea con Isa - Test Hgi360', async t => {
    await pruebaChatIsa(t, testAdminConfig);
});

test('Prueba Conexion Remota testerp - Test Hgi360', async t => {
    await pruebaSoporteRemoto(t, testAdminConfig);
});

test('Prueba Documentacion - Test Hgi360', async t => {
    await pruebaDocumentacion(t, testAdminConfig);
});

fixture `Ayuda - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Chatea con Isa - Hgi360 Admin', async t => {
    await pruebaChatIsa(t, hgiAdminConfig);
});

test('Prueba Conexion Remota Hgi360 Admin - Hgi360 Admin', async t => {
    await pruebaSoporteRemoto(t, hgiAdminConfig);
});

test('Prueba Documentacion - Hgi360 Admin', async t => {
    await pruebaDocumentacion(t, hgiAdminConfig);
});
