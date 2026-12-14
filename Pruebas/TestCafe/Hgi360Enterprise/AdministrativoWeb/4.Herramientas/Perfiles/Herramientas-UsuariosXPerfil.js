import { Selector } from 'testcafe';
import {
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe,
    popupEdicion360
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { abrirOpcionContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import {
    PERFIL_QA,
    asegurarPerfilQA360,
    eliminarFilaSeguridad360,
    elegirLookupBuscando360,
    guardarPopupSeguridad360,
    marcarCasillaPopup360
} from '../../../../../../Funciones/HelpersSeguridad360Web.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Usuarios x Perfil (Administrativo 360). Probado en vivo el 14-dic-2026 (8902, AutAdmin).
 * En el perfil 0002 - PerfilQAPermisos (lo crea si no existe): agrega el usuario H11 en el popup ("Perfiles Usuario
 * almacenado correctamente."), lo desactiva ("... actualizado correctamente.") y lo quita ("... eliminado correctamente.").
 * El usuario H11 se llama "H11 - PRUEBA 11" (antes la prueba buscaba "H11 - H11").
 */
const USUARIO = 'H11';
const USUARIO_TEXTO = 'H11 - PRUEBA 11';
const GRID = '[data-testid="gridUsuariosPerfil"], #gridUsuariosPerfil';

const filaUsuario = () => Selector(GRID).find('tr.dx-data-row').filterVisible().withText(USUARIO_TEXTO);

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    await asegurarPerfilQA360(t);

    await abrirOpcionContable360(t, 'Herramientas', 'Usuarios x Perfil');
    await elegirLookupBuscando360(t, '#txtUsuariosPerfil_Perfil', PERFIL_QA.codigo, PERFIL_QA.texto);
    if (await filaUsuario().with({ timeout: 3000 }).exists) {
        await eliminarFilaSeguridad360(t, filaUsuario(), /Usuario eliminado correctamente/i);
    }

    // Agregar
    await t
        .click(Selector(GRID).find('.dx-icon-edit-button-addrow'))
        .expect(popupEdicion360.with({ timeout: 10000 }).exists).ok('No se abrió el popup del usuario');
    await elegirLookupBuscando360(t, popupEdicion360.find('[id$="_Usuario"]'), USUARIO, USUARIO_TEXTO);
    await marcarCasillaPopup360(t, 'Activado', true);
    await guardarPopupSeguridad360(t, /Usuario almacenado correctamente/i);
    await t.expect(filaUsuario().with({ timeout: 10000 }).exists).ok(`No quedó ${USUARIO} en el perfil`);

    // Editar: desactivar
    await t
        .click(filaUsuario().find('[aria-label="Editar"]'))
        .expect(popupEdicion360.with({ timeout: 10000 }).exists).ok('No se abrió la edición del usuario');
    await marcarCasillaPopup360(t, 'Activado', false);
    await guardarPopupSeguridad360(t, /Usuario actualizado correctamente/i);
    await t.expect(filaUsuario().find('[aria-checked]').getAttribute('aria-checked')).eql('false', `${USUARIO} sigue activado`, { timeout: 10000 });

    // Eliminar
    await eliminarFilaSeguridad360(t, filaUsuario(), /Usuario eliminado correctamente/i);
    await t.expect(filaUsuario().exists).notOk(`${USUARIO} sigue en el perfil`, { timeout: 10000 });

    await cerrarPestana360(t);
    await cerrarSesion360(t);
}

fixture `Prueba Usuarios x Perfil - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Usuarios x Perfil - Test Hgi360', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});

fixture `Prueba Usuarios x Perfil - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Usuarios x Perfil - Hgi360 Admin', async t => {
    await ejecutarPrueba(t, hgiAdminConfig);
});
