import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirHerramientas,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';

const PERFIL_CODIGO = '0001';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirHerramientas(t, 'PERFILES');
    await t
        .typeText('#gridPerfiles .dx-texteditor-input', PERFIL_CODIGO)
        .wait(3000)
        .expect(Selector('#gridPerfiles td').withText(PERFIL_CODIGO).exists).ok('El perfil no existe');
    await eliminarRegistroDesdeGrid(t, '#gridPerfiles');
    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture('Eliminar registros de perfiles Happgi Nómina - Mi Happgi')
    .page(miHappgiNominaConfig.pagina);

test('Mi Happgi - Eliminar Registros Perfiles', async t => {
    await ejecutarPrueba(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture('Eliminar registros de perfiles Happgi Nómina - Test Happgi')
    .page(testHappgiNominaConfig.pagina);

test('Test Happgi - Eliminar Registros Perfiles', async t => {
    await ejecutarPrueba(t, testHappgiNominaConfig, ingresarAplicacion);
});
