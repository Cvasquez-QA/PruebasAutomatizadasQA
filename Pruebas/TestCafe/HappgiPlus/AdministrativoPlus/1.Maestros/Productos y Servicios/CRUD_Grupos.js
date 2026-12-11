import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiGrupo123';
const DESCRIPCION = 'MiDescripciónGrupo';
const DESCRIPCION_EDIT = 'MiNuevaDescripciónGrupo';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'GRUPOS');
        await eliminarRegistroSiExiste(t, '#gridGrupos', CODIGO);
        await t
            .click('#gridGrupos .dx-icon.dx-icon-add')
            .typeText('#txtStrIdGrupo', CODIGO)
            .typeText('#txtGrupo_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#BtnGuardarGrupos div').withText('Guardar'))
            .wait(2000)
            .expect(Selector('td').withText(CODIGO).exists).ok()
            .click(Selector('#gridGrupos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click(Selector('#txtGrupo_Descripcion .dx-texteditor-input'))
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtGrupo_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnGuardarGrupos div').withText('Guardar'))
            .wait(3000);
        await eliminarRegistroDesdeGrid(t, '#gridGrupos');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Grupos - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba CRUD Grupos testHappgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Grupos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CRUD Grupos testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
