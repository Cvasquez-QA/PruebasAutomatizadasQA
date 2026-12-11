import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
    eliminarRegistroSiExiste,
    existe,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_PERFIL = '0001';
const DESCRIPCION = 'MiDescPerfilQA';
const DESCRIPCION_EDIT = 'MiNuevaDescPerfilQA2';
const FILTRO_PERFIL = page => page.locator('#gridPerfiles .dx-texteditor-input').nth(0);
// El primer botón dx-link-edit de la fila es "Ver gestión" (dx-icon-info); el de editar es dx-icon-edit
const BTN_EDITAR = page =>
    page
        .locator('#gridPerfiles tr.dx-data-row .dx-link-edit.dx-icon-edit')
        .filter({
            visible: true
        })
        .nth(0);
const BTN_GUARDAR = page =>
    page.locator('#BtnGuardarPerfiles span').filter({
        hasText: 'Guardar'
    });

async function esperarFiltroGrid(page) {
    await expect(FILTRO_PERFIL(page).first(), 'No apareció el filtro del grid de perfiles').toBeAttached({
        timeout: 20000
    });

    await page.waitForTimeout(1000);
}

async function abrirGridPerfiles(page) {
    await abrirHerramientas(page, 'PERFILES');
    await esperarFiltroGrid(page);
}

async function filtrarPerfil(page, codigo) {
    await esperarFiltroGrid(page);
    await FILTRO_PERFIL(page).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(FILTRO_PERFIL(page), codigo, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);
}

/** Tras Guardar: si ya está el grid, continúa; si no, cierra pestaña y vuelve a abrir. */
async function volverAlGridPerfiles(page) {
    if (await existe(FILTRO_PERFIL(page))) {
        await page.waitForTimeout(1000);
        return;
    }
    await cerrarPestana(page);
    await abrirGridPerfiles(page);
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirGridPerfiles(page);
    await eliminarRegistroSiExiste(page, '#gridPerfiles', CODIGO_PERFIL);

    await page.waitForTimeout(2000);
    await page.locator('#gridPerfiles .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtIdPerfilesfocus'), CODIGO_PERFIL, {
        reemplazar: false
    });

    await escribir(page.locator('#txtDescripcionPerfil .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await BTN_GUARDAR(page).first().click();
    await page.waitForTimeout(3000);

    await volverAlGridPerfiles(page);
    //Se edita el perfil
    await filtrarPerfil(page, CODIGO_PERFIL);

    await expect(
        page
            .locator('#gridPerfiles td')
            .filter({
                hasText: CODIGO_PERFIL
            })
            .first()
    ).toBeAttached();

    await page.waitForTimeout(2000);
    await BTN_EDITAR(page).first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDescripcionPerfil .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDescripcionPerfil .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await BTN_GUARDAR(page).first().click();
    await page.waitForTimeout(3000);

    await volverAlGridPerfiles(page);
    await filtrarPerfil(page, CODIGO_PERFIL);

    await expect(
        page
            .locator('#gridPerfiles td')
            .filter({
                hasText: DESCRIPCION_EDIT
            })
            .first(),
        'No se editó la descripción del perfil'
    ).toBeAttached();

    // El perfil 0001 se deja creado: lo usan Permisos x Perfil y Usuarios x Perfil.
    // Herramientas-EliminarRegistrosPerfiles (se ejecuta primero) lo elimina al iniciar.
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Herramientas Perfiles - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Herramientas - CRUD Perfiles - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Herramientas Perfiles - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Herramientas - CRUD Perfiles - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
