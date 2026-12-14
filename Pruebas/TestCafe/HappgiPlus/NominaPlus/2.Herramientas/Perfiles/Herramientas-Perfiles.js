import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirHerramientas,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';

const PERFIL_CODIGO = '0001';
const PERFIL_DESCRIPCION = 'MiDescPerfilQA';
const PERFIL_DESCRIPCION_ACTUALIZADA = 'MiNuevaDescPerfilQA2';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirHerramientas(t, 'PERFILES');
    await t
        .wait(2000)
        //Se crea el perfil
        .click('#gridPerfiles .dx-icon.dx-icon-add')
        .wait(2000)
        .typeText('#txtIdPerfilesfocus', PERFIL_CODIGO)
        .typeText('#txtDescripcionPerfil .dx-texteditor-input', PERFIL_DESCRIPCION)
        .click(Selector('#BtnGuardarPerfiles span').withText('Guardar'))
    await cerrarPestana(t);
    await abrirHerramientas(t, 'PERFILES');
    await t
    //Se CONSULTA
        .wait(10000)
        .typeText('#gridPerfiles .dx-texteditor-input', PERFIL_CODIGO)
        .wait(3000)
        .expect(Selector('#gridPerfiles td').withText(PERFIL_CODIGO).exists).ok()
    //Se edita
        .wait(2000)
        //Se edita el perfil
        .click('#gridPerfiles [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .wait(2000)
        .click('#txtDescripcionPerfil .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDescripcionPerfil .dx-texteditor-input', PERFIL_DESCRIPCION_ACTUALIZADA)
        .click(Selector('#BtnGuardarPerfiles span').withText('Guardar'));
    await cerrarPestana(t);
        /*
    //Se elimina
        await abrirHerramientas(t, 'PERFILES');
        await t
        .wait(2000)
        .typeText('#gridPerfiles .dx-texteditor-input', '0001')
        .wait(3000);
    await eliminarRegistroDesdeGrid(t, '#gridPerfiles');
        */
    await cerrarSesion(t);
}

fixture('Prueba Perfiles Happgi Nómina - Mi Happgi')
    .page(miHappgiNominaConfig.pagina);

test('Mi Happgi - Prueba Perfil CRUD', async t => {
    await ejecutarPrueba(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture('Prueba Perfiles Happgi Nómina - Test Happgi')
    .page(testHappgiNominaConfig.pagina);

test('Test Happgi - Prueba Perfil CRUD', async t => {
    await ejecutarPrueba(t, testHappgiNominaConfig, ingresarAplicacion);
});
