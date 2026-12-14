import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirOpcionContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import {
    PERFIL_QA,
    alternarPermisos360,
    asegurarPerfilQA360,
    elegirLookupBuscando360,
    expandirArbolPermisos360,
    leerPermisos360,
    toast360
} from '../../../../../../Funciones/HelpersSeguridad360PW.js';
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

async function abrirPermisosPerfil(page) {
    await abrirOpcionContable360(page, 'Herramientas', 'Permisos x Perfil');
    await elegirLookupBuscando360(page, '#PermisosPerfil_Perfil', PERFIL_QA.codigo, PERFIL_QA.texto);
    await expandirArbolPermisos360(page, ARBOL);
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await asegurarPerfilQA360(page);

    await abrirPermisosPerfil(page);
    const esperados = await alternarPermisos360(page, PERMISOS);
    await page.locator('#BtnGuardarPermisosPerfil_btn').first().click();
    await expect(toast360(page, /almacenados correctamente/i).first(), 'No se guardaron los permisos del perfil')
        .toBeVisible({ timeout: 30000 });
    await cerrarPestana360(page);

    await abrirPermisosPerfil(page);
    expect(await leerPermisos360(page, PERMISOS), 'Los permisos del perfil no quedaron guardados').toEqual(esperados);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Herramientas Permisos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Herramientas - Permisos x Perfil - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba Herramientas Permisos - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Herramientas - Permisos x Perfil - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig);
    });
});
