import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Perfiles (Administrativo 360). Probado en vivo el 14-dic-2026 (8902, AutAdmin): crea el perfil 0001,
 * cambia la descripción y lo elimina. Al crear, el ERP muestra "Registro guardado ¿Deseas llenar la información
 * adicional?" (se responde No); al editar y eliminar, los avisos "Registro actualizado/eliminado con éxito".
 * Reemplaza la versión vieja (#gridPerfiles .dx-icon-add, #txtIdPerfilesfocus), que ya no existe en la pantalla.
 * Permisos x Perfil y Usuarios x Perfil usan otro perfil (0002, ver Funciones/HelpersSeguridad360PW.js).
 */
const MAESTRO = {
    modulo: 'Herramientas',
    opcion: 'Perfiles',
    grid: '#PnlGridPerfiles',
    btnNuevo: '#BtnNuevoPerfiles',
    formulario: '#PnlGestionPerfiles',
    btnGuardar: '#BtnGuardarPerfiles_btn',
    codigo: '0001',
    crear: [
        { id: 'txtIdPerfiles', valor: '0001' },
        { id: 'txtDescripcionPerfil', valor: 'MiDescPerfilQA' }
    ],
    editar: [
        { id: 'txtDescripcionPerfil', valor: 'MiNuevaDescPerfilQA2' }
    ],
    textoCreado: 'MiDescPerfilQA',
    textoEditado: 'MiNuevaDescPerfilQA2'
};

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await ejecutarCrudMaestroContable360(page, MAESTRO);
    await cerrarSesion360(page);
}

test.describe('Prueba Herramientas Perfiles - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Herramientas - CRUD Perfiles - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba Herramientas Perfiles - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Herramientas - CRUD Perfiles - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig);
    });
});
