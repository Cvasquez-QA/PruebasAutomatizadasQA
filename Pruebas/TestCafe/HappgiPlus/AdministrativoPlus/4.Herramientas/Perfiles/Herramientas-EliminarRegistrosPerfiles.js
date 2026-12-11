import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
    eliminarRegistroSiExiste,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_PERFIL = '0001';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'PERFILES');
        // Elimina el perfil de prueba si quedó de una ejecución anterior
        await eliminarRegistroSiExiste(t, '#gridPerfiles', CODIGO_PERFIL);
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Herramientas Perfiles - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Herramientas - Eliminar Registros - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Herramientas Perfiles - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Herramientas - Eliminar Registros - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
