import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Perfiles (Administrativo 360). Probado en vivo el 14-dic-2026 (8902, AutAdmin): crea el perfil 0001,
 * cambia la descripción y lo elimina. Al crear, el ERP muestra "Registro guardado ¿Deseas llenar la información
 * adicional?" (se responde No); al editar y eliminar, los avisos "Registro actualizado/eliminado con éxito".
 * Reemplaza la versión vieja (#gridPerfiles .dx-icon-add, #txtIdPerfilesfocus), que ya no existe en la pantalla.
 * Permisos x Perfil y Usuarios x Perfil usan otro perfil (0002, ver Funciones/HelpersSeguridad360Web.js).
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

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
}

fixture `Prueba Herramientas Perfiles - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Herramientas - CRUD Perfiles - Test Hgi360', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});

fixture `Prueba Herramientas Perfiles - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Herramientas - CRUD Perfiles - Hgi360 Admin', async t => {
    await ejecutarPrueba(t, hgiAdminConfig);
});
