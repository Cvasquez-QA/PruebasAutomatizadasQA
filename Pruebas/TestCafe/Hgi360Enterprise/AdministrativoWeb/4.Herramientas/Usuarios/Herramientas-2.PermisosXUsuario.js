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
    alternarPermisos360,
    eliminarFilaSeguridad360,
    elegirLookupBuscando360,
    expandirArbolPermisos360,
    guardarPopupSeguridad360,
    leerPermisos360,
    marcarCasillaPopup360,
    toast360
} from '../../../../../../Funciones/HelpersSeguridad360Web.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Permisos x Usuario (Administrativo 360). Revisado en vivo el 14-dic-2026 (8902, AutAdmin).
 * Usa MiUsuarioQA, que crea Herramientas-1.Usuarios.js (corre antes en la misma carpeta).
 * 1) Pestaña general: cambia una casilla por rama del árbol, guarda y valida al volver a abrir.
 * 2) Pestaña de opciones extra > Transacciones: agrega 01A - FACTURA DE VENTA ELECTRÓNICA (estado General) con todos
 *    los permisos en el popup ("Registro guardado"), le quita Anular y la elimina ("Registro eliminado con éxito").
 * Antes: lookup #txt_lista_UsuariosPermisos_Usuario, casilla Imprimir_23104 (ya no existe), grid editado en línea y
 * pestañas .nav-tabs; ahora #UsuariosPermisos_Usuario, popup de edición y pestañas DevExtreme.
 * Aviso: una vez (14-dic) la pantalla se cayó con 'Remote "common" no disponible: e.lookup.calculateCellValue is not
 * a function' al agregar la transacción; al reintentar funcionó. Si vuelve a pasar es un error del ERP.
 */
const USUARIO = 'MiUsuarioQA';
const USUARIO_TEXTO = 'MiUsuarioQA - NombreMiUsuarioQA';
const PERMISOS = [
    'Consultar_23',
    'Editar_23101',
    'Crear_23102',
    'Eliminar_231023',
    'Anular_23103',
    'Imprimir_23105',
    'Gestion_23106',
    'Servicios_23500'
];
const TRANSACCION = '01A';
const TRANSACCION_TEXTO = '01A - FACTURA DE VENTA ELECTRÓNICA';
const CASILLAS_TRANSACCION = ['Activado', 'Editar', 'Ingresar', 'Eliminar', 'Anular', 'Imprimir', 'Gestion', 'Seguimiento'];
const GRID_EXTRAS = '#grid_opc_extras_usuario';

const filaTransaccion = () => Selector(`${GRID_EXTRAS} tr.dx-data-row`).filterVisible().withText(TRANSACCION_TEXTO);

async function abrirPermisosUsuario(t) {
    await abrirOpcionContable360(t, 'Herramientas', 'Permisos x Usuario');
    await elegirLookupBuscando360(t, '#UsuariosPermisos_Usuario', USUARIO, USUARIO_TEXTO);
}

async function abrirTransacciones(t) {
    await t
        .click('#tabs_UsuariosPermisos_extras')
        .click('#tabs_UsuariosPermisosExtras_transacciones')
        .expect(Selector(GRID_EXTRAS).with({ timeout: 15000 }).visible).ok('No cargó el grid de transacciones')
        .wait(1500);
}

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);

    // 1) Permisos generales
    await abrirPermisosUsuario(t);
    await expandirArbolPermisos360(t, '#treeListOpcionesPermisos');
    const esperados = await alternarPermisos360(t, PERMISOS);
    await t
        .click('#BtnGuardarPermisosUsuario_btn')
        .expect(toast360(/almacenad.*correctamente|guardad/i).with({ timeout: 30000 }).exists).ok('No se guardaron los permisos del usuario');
    await cerrarPestana360(t);

    await abrirPermisosUsuario(t);
    await expandirArbolPermisos360(t, '#treeListOpcionesPermisos');
    await t.expect(await leerPermisos360(t, PERMISOS)).eql(esperados, 'Los permisos del usuario no quedaron guardados');

    // 2) Transacciones
    await abrirTransacciones(t);
    if (await filaTransaccion().with({ timeout: 2000 }).exists) {
        await eliminarFilaSeguridad360(t, filaTransaccion(), /eliminado/i);
    }
    await t
        .click(Selector(`${GRID_EXTRAS} .dx-icon-edit-button-addrow`))
        .expect(popupEdicion360.with({ timeout: 10000 }).exists).ok('No se abrió el popup de la transacción');
    await elegirLookupBuscando360(t, popupEdicion360.find('[id$="_StrValor"]'), TRANSACCION, TRANSACCION_TEXTO);
    await t.expect(popupEdicion360.innerText).contains('General', 'El estado por defecto no es General');
    for (const casilla of CASILLAS_TRANSACCION) {
        await marcarCasillaPopup360(t, casilla, true);
    }
    await guardarPopupSeguridad360(t, /Registro guardado/i);
    await t.expect(filaTransaccion().with({ timeout: 10000 }).exists).ok('No quedó la transacción en el grid');

    await t
        .click(filaTransaccion().find('[aria-label="Editar"]'))
        .expect(popupEdicion360.with({ timeout: 10000 }).exists).ok('No se abrió la edición de la transacción');
    await marcarCasillaPopup360(t, 'Anular', false);
    await guardarPopupSeguridad360(t, /Registro (guardado|actualizado)/i);

    await eliminarFilaSeguridad360(t, filaTransaccion(), /eliminado/i);
    await t.expect(filaTransaccion().exists).notOk('La transacción sigue en el grid', { timeout: 10000 });

    await cerrarPestana360(t);
    await cerrarSesion360(t);
}

fixture `Prueba Permisos x Usuario - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba crear permisos x usuario - Test Hgi360', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});

fixture `Prueba Permisos x Usuario - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba crear permisos x usuario - Hgi360 Admin', async t => {
    await ejecutarPrueba(t, hgiAdminConfig);
});
