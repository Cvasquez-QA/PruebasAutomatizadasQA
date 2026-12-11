import {
    test,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    cerrarPestana,
    eliminarRegistroSiExiste,
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_PERFIL = '0001';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirHerramientas(page, 'PERFILES');
        // Elimina el perfil de prueba si quedó de una ejecución anterior
        await eliminarRegistroSiExiste(page, '#gridPerfiles', CODIGO_PERFIL);
        await cerrarPestana(page);
        await cerrarSesion(page);
}

test.describe('Prueba Herramientas Perfiles - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Herramientas - Eliminar Registros - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });
});
