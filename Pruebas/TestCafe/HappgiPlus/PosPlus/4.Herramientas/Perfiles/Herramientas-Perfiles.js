import { Selector } from 'testcafe';
import { abrirHerramientas, cerrarSesion, ingresarAplicacion, cerrarPestana, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const CODIGO_PERFIL = '0001';
const DESCRIPCION = 'MiDescPerfilQA';
const DESCRIPCION_EDIT = 'MiNuevaDescPerfilQA2';

async function ejecutarPruebaHerramientasPerfiles(t, config, ingresar) {
    await ingresar(t, config);
    await abrirHerramientas(t, 'PERFILES');
    await t
        .wait(2000)
        .click('#gridPerfiles .dx-icon.dx-icon-add')
        .wait(2000)
        .typeText('#txtIdPerfilesfocus', CODIGO_PERFIL)
        .typeText('#txtDescripcion .dx-texteditor-input', DESCRIPCION)
        .click(Selector('#BtnGuardarPerfiles span').withText('Guardar'));;

    await cerrarPestana(t);
    await abrirHerramientas(t, 'PERFILES');
    await t
        .typeText('#gridPerfiles .dx-texteditor-input', CODIGO_PERFIL)
        .wait(3000)
        .expect(Selector('#gridPerfiles td').withText(CODIGO_PERFIL).exists).ok()
        .wait(2000)
        .click('#gridPerfiles [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .wait(2000)
        .click('#txtDescripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDescripcion .dx-texteditor-input', DESCRIPCION_EDIT)
        .click(Selector('#BtnGuardarPerfiles span').withText('Guardar'));
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Herramientas Perfiles - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Herramientas - CRUD Perfiles - Test Happgi', async t => {
    await ejecutarPruebaHerramientasPerfiles(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Herramientas Perfiles - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Herramientas - CRUD Perfiles - MiHappgi', async t => {
    await ejecutarPruebaHerramientasPerfiles(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
