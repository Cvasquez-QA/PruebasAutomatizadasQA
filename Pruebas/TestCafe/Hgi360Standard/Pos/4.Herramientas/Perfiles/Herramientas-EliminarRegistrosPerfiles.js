import { Selector } from 'testcafe';
import {
    abrirHerramientas360,
    cerrarSesion360,
    ingresarAplicacion,
    cerrarPestana360,
    eliminarRegistroDesdeGrid,
    limpiarCacheChromeTestCafe
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_PERFIL = '0001';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas360(t, 'Perfiles');
        await t
            .typeText('#gridPerfiles .dx-texteditor-input', CODIGO_PERFIL)
            .wait(3000)
            .expect(Selector('#gridPerfiles td').withText(CODIGO_PERFIL).exists).ok('El perfil no existe');
        await eliminarRegistroDesdeGrid(t, '#gridPerfiles');

        await cerrarPestana360(t);
        await cerrarSesion360(t);
}

fixture `Prueba Herramientas Perfiles - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testPosWeb8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Herramientas - Eliminar Registros - Test Hgi360 Standard', async t => {
    await ejecutarPrueba(t, testPosWeb8901Config, ingresarAplicacion);
});

