import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, existe, popupEdicion360 } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirOpcionContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import {
    alternarPermisos360,
    eliminarFilaSeguridad360,
    elegirLookupBuscando360,
    expandirArbolPermisos360,
    guardarPopupSeguridad360,
    leerPermisos360,
    marcarCasillaPopup360,
    toast360
} from '../../../../../../Funciones/HelpersSeguridad360PW.js';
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

const filaTransaccion = page => page.locator(`${GRID_EXTRAS} tr.dx-data-row`).filter({ hasText: TRANSACCION_TEXTO, visible: true });

async function abrirPermisosUsuario(page) {
    await abrirOpcionContable360(page, 'Herramientas', 'Permisos x Usuario');
    await elegirLookupBuscando360(page, '#UsuariosPermisos_Usuario', USUARIO, USUARIO_TEXTO);
}

async function abrirTransacciones(page) {
    await page.locator('#tabs_UsuariosPermisos_extras').first().click();
    await page.locator('#tabs_UsuariosPermisosExtras_transacciones').first().click();
    await expect(page.locator(GRID_EXTRAS).first(), 'No cargó el grid de transacciones').toBeVisible({ timeout: 15000 });
    await page.waitForTimeout(1500);
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);

    // 1) Permisos generales
    await abrirPermisosUsuario(page);
    await expandirArbolPermisos360(page, '#treeListOpcionesPermisos');
    const esperados = await alternarPermisos360(page, PERMISOS);
    await page.locator('#BtnGuardarPermisosUsuario_btn').first().click();
    await expect(toast360(page, /almacenad.*correctamente|guardad/i).first(), 'No se guardaron los permisos del usuario')
        .toBeVisible({ timeout: 30000 });
    await cerrarPestana360(page);

    await abrirPermisosUsuario(page);
    await expandirArbolPermisos360(page, '#treeListOpcionesPermisos');
    expect(await leerPermisos360(page, PERMISOS), 'Los permisos del usuario no quedaron guardados').toEqual(esperados);

    // 2) Transacciones
    await abrirTransacciones(page);
    if (await existe(filaTransaccion(page), 2000)) {
        await eliminarFilaSeguridad360(page, filaTransaccion(page), /eliminado/i);
    }
    await page.locator(`${GRID_EXTRAS} .dx-icon-edit-button-addrow`).first().click();
    await expect(popupEdicion360(page).first(), 'No se abrió el popup de la transacción').toBeVisible({ timeout: 10000 });
    await elegirLookupBuscando360(page, popupEdicion360(page).locator('[id$="_StrValor"]'), TRANSACCION, TRANSACCION_TEXTO);
    await expect(popupEdicion360(page).first(), 'El estado por defecto no es General').toContainText('General');
    for (const casilla of CASILLAS_TRANSACCION) {
        await marcarCasillaPopup360(page, casilla, true);
    }
    await guardarPopupSeguridad360(page, /Registro guardado/i);
    await expect(filaTransaccion(page).first(), 'No quedó la transacción en el grid').toBeVisible({ timeout: 10000 });

    await filaTransaccion(page).locator('[aria-label="Editar"]').first().click();
    await expect(popupEdicion360(page).first(), 'No se abrió la edición de la transacción').toBeVisible({ timeout: 10000 });
    await marcarCasillaPopup360(page, 'Anular', false);
    await guardarPopupSeguridad360(page, /Registro (guardado|actualizado)/i);

    await eliminarFilaSeguridad360(page, filaTransaccion(page), /eliminado/i);
    await expect(filaTransaccion(page), 'La transacción sigue en el grid').toHaveCount(0, { timeout: 10000 });

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Permisos x Usuario - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba crear permisos x usuario - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba Permisos x Usuario - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba crear permisos x usuario - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig);
    });
});
