import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
    eliminarRegistroSiExiste,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_PERFIL = '0001';
const DESCRIPCION = 'MiDescPerfilQA';
const DESCRIPCION_EDIT = 'MiNuevaDescPerfilQA2';
const FILTRO_PERFIL = Selector('#gridPerfiles .dx-texteditor-input').nth(0);
// El primer botón dx-link-edit de la fila es "Ver gestión" (dx-icon-info); el de editar es dx-icon-edit
const BTN_EDITAR = Selector('#gridPerfiles tr.dx-data-row .dx-link-edit.dx-icon-edit').filterVisible().nth(0);
const BTN_GUARDAR = Selector('#BtnGuardarPerfiles span').withText('Guardar');

async function esperarFiltroGrid(t) {
    await t
        .expect(FILTRO_PERFIL.exists)
        .ok('No apareció el filtro del grid de perfiles', { timeout: 20000 })
        .wait(1000);
}

async function abrirGridPerfiles(t) {
    await abrirHerramientas(t, 'PERFILES');
    await esperarFiltroGrid(t);
}

async function filtrarPerfil(t, codigo) {
    await esperarFiltroGrid(t);
    await t
        .click(FILTRO_PERFIL)
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(FILTRO_PERFIL, codigo)
        .wait(3000);
}

/** Tras Guardar: si ya está el grid, continúa; si no, cierra pestaña y vuelve a abrir. */
async function volverAlGridPerfiles(t) {
    if (await FILTRO_PERFIL.exists) {
        await t.wait(1000);
        return;
    }
    await cerrarPestana(t);
    await abrirGridPerfiles(t);
}

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirGridPerfiles(t);
    await eliminarRegistroSiExiste(t, '#gridPerfiles', CODIGO_PERFIL);

    await t
        .wait(2000)
        .click('#gridPerfiles .dx-icon.dx-icon-add')
        .wait(2000)
        .typeText('#txtIdPerfilesfocus', CODIGO_PERFIL)
        .typeText('#txtDescripcionPerfil .dx-texteditor-input', DESCRIPCION)
        .click(BTN_GUARDAR)
        .wait(3000);

    await volverAlGridPerfiles(t);
    //Se edita el perfil
    await filtrarPerfil(t, CODIGO_PERFIL);
    await t
        .expect(Selector('#gridPerfiles td').withText(CODIGO_PERFIL).exists).ok()
        .wait(2000)
        .click(BTN_EDITAR)
        .wait(2000)
        .click('#txtDescripcionPerfil .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDescripcionPerfil .dx-texteditor-input', DESCRIPCION_EDIT)
        .click(BTN_GUARDAR)
        .wait(3000);

    await volverAlGridPerfiles(t);
    await filtrarPerfil(t, CODIGO_PERFIL);
    await t.expect(Selector('#gridPerfiles td').withText(DESCRIPCION_EDIT).exists).ok('No se editó la descripción del perfil');
    // El perfil 0001 se deja creado: lo usan Permisos x Perfil y Usuarios x Perfil.
    // Herramientas-EliminarRegistrosPerfiles (se ejecuta primero) lo elimina al iniciar.
    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture `Prueba Herramientas Perfiles - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Prueba Herramientas - CRUD Perfiles - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiContableConfig, ingresarAplicacion);
});

// fixture `Prueba Herramientas Perfiles - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Herramientas - CRUD Perfiles - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
