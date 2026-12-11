import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirReportes,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi
} from '../../../../../../Funciones/HelpersHappgi.js';

const REPORTES_MAESTROS = ['Empleados', 'Conceptos'];
const FILAS_REPORTE = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"] td');

const generarReporteMaestro = async (t, nombreReporte) => {
    await abrirReportes(t, 'MAESTROS');
    await t
        .click(Selector('div').withText('Seleccione un reporte').nth(19))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText(nombreReporte).nth(10))
        .click(Selector('.dx-button-text').withText('Generar'))
        .wait(2000)
        .expect(FILAS_REPORTE.exists).ok(`El reporte ${nombreReporte} no contiene registros`);
    await cerrarPestana(t);
    await t.wait(2000);
};

const probarReportesMaestros = async (t, config, ingresar) => {
    await ingresar(t, config);

    for (const reporte of REPORTES_MAESTROS) {
        await generarReporteMaestro(t, reporte);
    }

    await cerrarSesion(t);
};

fixture('Prueba Reportes Happgi Nomina - Mi Happgi')
    .page(miHappgiNominaConfig.pagina);

test('Mi Happgi - Prueba Reportes Nomina - Empleados y Conceptos', async t => {
    await probarReportesMaestros(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture('Prueba Reportes Happgi Nomina - Test Happgi')
    .page(testHappgiNominaConfig.pagina);

test('Test Happgi - Prueba Reportes Nomina - Empleados y Conceptos', async t => {
    await probarReportesMaestros(t, testHappgiNominaConfig, ingresarAplicacion);
});
