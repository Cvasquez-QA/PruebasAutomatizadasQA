import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const CODIGO = 'codParametro1';
const DESCRIPCION = 'descParametro1';
const NUEVA_DESCRIPCION = 'NuevaDescParametro1';

async function ejecutarPruebaParametrodoc1Happgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'PARAMETRO DOC 1');
    await eliminarRegistroSiExiste(t, '#gridDocParametro1', CODIGO);
    await t
        .click('#gridDocParametro1 .dx-icon.dx-icon-add')
        .typeText('#DocParametro1_StrIdCodigo', CODIGO)
        .typeText('#txtDocParametro1_StrDescripcion .dx-texteditor-input', DESCRIPCION)
        .click(Selector('#BtnGuardarDocParametro1 div').withText('Guardar'))
        .wait(4000)
        .expect(Selector('#gridDocParametro1 td').withText(CODIGO).exists).ok()
        .click(Selector('#gridDocParametro1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#DocParametro1_StrDescripcion')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#DocParametro1_StrDescripcion', NUEVA_DESCRIPCION)
        .click('#BtnGuardarDocParametro1')
        .wait(4000);
    await eliminarRegistroSiExiste(t, '#gridDocParametro1', CODIGO);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba ParametroDoc1 - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba ParametroDoc1 Happgi CRUD - Test Happgi', async t => {
    await ejecutarPruebaParametrodoc1Happgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba ParametroDoc1 - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba ParametroDoc1 Happgi CRUD - MiHappgi', async t => {
    await ejecutarPruebaParametrodoc1Happgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
