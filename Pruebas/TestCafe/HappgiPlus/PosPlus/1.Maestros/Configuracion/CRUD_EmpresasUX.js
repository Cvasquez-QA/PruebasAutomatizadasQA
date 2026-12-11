import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaEmpresasConsultaTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Empresas Consulta testHappgi - Test Happgi', async t => {
    await ejecutarPruebaEmpresasConsultaTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Empresas Consulta testHappgi - MiHappgi', async t => {
    await ejecutarPruebaEmpresasConsultaTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
