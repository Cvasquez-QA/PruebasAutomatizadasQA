import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, abrirHerramientas, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = '0001';

async function ejecutarPruebaHerramientasEliminarRegistros(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'PERFILES');
        await t
        .typeText('#gridPerfiles .dx-texteditor-input', CODIGO)
        .wait(3000)
        .expect(Selector('#gridPerfiles td').withText(CODIGO).exists).ok('El perfil no existe');
    await eliminarRegistroDesdeGrid(t, '#gridPerfiles');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Herramientas - Eliminar Registros - Test Happgi', async t => {
    await ejecutarPruebaHerramientasEliminarRegistros(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Herramientas - Eliminar Registros - MiHappgi', async t => {
    await ejecutarPruebaHerramientasEliminarRegistros(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
