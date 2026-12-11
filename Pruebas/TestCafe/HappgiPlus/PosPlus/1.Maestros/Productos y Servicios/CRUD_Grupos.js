import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const CODIGO = 'MiGrupo123';
const DESCRIPCION = 'MiDescripciónGrupo';
const NUEVA_DESCRIPCION = 'MiNuevaDescripciónGrupo';

async function ejecutarPruebaGruposHappgi(t, config, ingresar) {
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
        .typeText('#txtGrupo_Descripcion .dx-texteditor-input', NUEVA_DESCRIPCION)
        .click(Selector('#BtnGuardarGrupos div').withText('Guardar'))
        .wait(3000);
    await eliminarRegistroSiExiste(t, '#gridGrupos', CODIGO);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Grupos - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Grupos Happgi CRUD - Test Happgi', async t => {
    await ejecutarPruebaGruposHappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Grupos - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Grupos Happgi CRUD - MiHappgi', async t => {
    await ejecutarPruebaGruposHappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
