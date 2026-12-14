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

// Plantillas de Reportes > Liquidación en 8902 (revisado en vivo el 14-dic-2026): solo existen Liquidacion y Prenomina.
// Novedades, Relacion de Pagos, Ausentismo y Novedades Turno ya no aparecen en la lista.
const REPORTES_LIQUIDACION = ['Liquidacion', 'Prenomina'];
const GRID_SIN_DATOS = Selector('.dx-datagrid-rowsview.dx-datagrid-nowrap.dx-empty .dx-datagrid-nodata');

const generarReporteLiquidacion = async (t, nombreReporte) => {
    await abrirReportes(t, 'LIQUIDACIÓN');
    await t
        .click(Selector('div').withText('Seleccione un reporte').nth(19))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText(nombreReporte).nth(10))
        .click(Selector('.dx-button-text').withText('Generar'))
        .wait(2000)
        .expect(GRID_SIN_DATOS.exists).notOk(`El reporte ${nombreReporte} no está llenando el grid`);
    await cerrarPestana(t);
    await t.wait(2000);
};

const probarReportesLiquidacion = async (t, config, ingresar) => {
    await ingresar(t, config);

    for (const reporte of REPORTES_LIQUIDACION) {
        await generarReporteLiquidacion(t, reporte);
    }

    await cerrarSesion(t);
};

fixture('Prueba Reportes Liquidacion Nomina - Mi Happgi')
    .page(miHappgiNominaConfig.pagina);

test('Mi Happgi - Prueba Reportes Nomina - Liquidacion', async t => {
    await probarReportesLiquidacion(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture('Prueba Reportes Liquidacion Nomina - Test Happgi')
    .page(testHappgiNominaConfig.pagina);

test('Test Happgi - Prueba Reportes Nomina - Liquidacion', async t => {
    await probarReportesLiquidacion(t, testHappgiNominaConfig, ingresarAplicacion);
});
