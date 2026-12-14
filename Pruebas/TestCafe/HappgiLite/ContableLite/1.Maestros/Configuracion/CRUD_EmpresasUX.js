import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    abrirMaestros,
    cerrarSesion,
    cerrarPestana,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const IDENTIFICACION = '811021438';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'EMPRESAS');
        await t
            .wait(2000)
            .expect(Selector('#gridEmpresas td').withText(IDENTIFICACION).exists).ok();
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Empresas - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Empresas Consulta testHappgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteContableConfig, ingresarAplicacion);
});

// fixture `Prueba Empresas - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Empresas Consulta testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
