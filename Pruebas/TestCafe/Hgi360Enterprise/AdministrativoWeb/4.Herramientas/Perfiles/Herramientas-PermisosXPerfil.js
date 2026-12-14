import { Selector } from 'testcafe';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { abrirOpcionContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import {
    PERFIL_QA,
    alternarPermisos360,
    asegurarPerfilQA360,
    elegirLookupBuscando360,
    expandirArbolPermisos360,
    leerPermisos360,
    toast360
} from '../../../../../../Funciones/HelpersSeguridad360Web.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Permisos x Perfil (Administrativo 360). Probado en vivo el 14-dic-2026 (8902, AutAdmin).
 * Usa el perfil 0002 - PerfilQAPermisos (lo crea si no existe), cambia una casilla por cada rama del árbol,
 * guarda ("Perfiles Permisos almacenados correctamente.") y, al volver a abrir, valida que quedaron guardadas.
 * Antes: casillas <Accion>_<id> y botón "Aceptar"; ahora son <Accion>_Perfil_<id>, no existe la opción 23104 y no hay "Aceptar".
 */
const PERMISOS = [
    'Consultar_Perfil_23',
    'Editar_Perfil_23101',
    'Crear_Perfil_23102',
    'Eliminar_Perfil_231023',
    'Anular_Perfil_23103',
    'Imprimir_Perfil_23105',
    'Gestion_Perfil_23106',
    'Servicios_Perfil_23500'
];
const ARBOL = '#treeListOpcionesPermisosPerfil';

async function abrirPermisosPerfil(t) {
    await abrirOpcionContable360(t, 'Herramientas', 'Permisos x Perfil');
    await elegirLookupBuscando360(t, '#PermisosPerfil_Perfil', PERFIL_QA.codigo, PERFIL_QA.texto);
    await expandirArbolPermisos360(t, ARBOL);
}

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    await asegurarPerfilQA360(t);

    await abrirPermisosPerfil(t);
    const esperados = await alternarPermisos360(t, PERMISOS);
    await t
        .click(Selector('#BtnGuardarPermisosPerfil_btn'))
        .expect(toast360(/almacenados correctamente/i).with({ timeout: 30000 }).exists).ok('No se guardaron los permisos del perfil');
    await cerrarPestana360(t);

    await abrirPermisosPerfil(t);
    await t.expect(await leerPermisos360(t, PERMISOS)).eql(esperados, 'Los permisos del perfil no quedaron guardados');
    await cerrarPestana360(t);
    await cerrarSesion360(t);
}

fixture `Prueba Herramientas Permisos - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Herramientas - Permisos x Perfil - Test Hgi360', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});

fixture `Prueba Herramientas Permisos - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Herramientas - Permisos x Perfil - Hgi360 Admin', async t => {
    await ejecutarPrueba(t, hgiAdminConfig);
});
