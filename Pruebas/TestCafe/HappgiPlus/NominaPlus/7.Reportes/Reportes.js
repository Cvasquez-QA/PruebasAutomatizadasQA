import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Reportes (test.happgi.com, empresa 8902, AutNomina). Revisado en vivo el 14-dic-2026.
 * Planilla Pago, Prestaciones, Saldo Contable, Seguridad Social, Certificados, Otros y Seguridad no tienen plantillas
 * en 8902: se valida que cargue la pantalla (lista de plantillas y Generar) sin error del ERP.
 * Maestros y Liquidación tienen su propia prueba (Mestros/Maestros.js y Nomina/Liquidacion.js).
 */

fixture `Reportes Nomina - Test Happgi`
    .page(testHappgiNominaConfig.pagina);

test('Reportes Planilla Pago - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiNominaConfig);
    await generarReportesHappgi(t, 'Planilla Pago', []);
    await cerrarSesion(t);
});

test('Reportes Prestaciones - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiNominaConfig);
    await generarReportesHappgi(t, 'Prestaciones', []);
    await cerrarSesion(t);
});

test('Reportes Saldo Contable - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiNominaConfig);
    await generarReportesHappgi(t, 'Saldo Contable', []);
    await cerrarSesion(t);
});

test('Reportes Seguridad Social - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiNominaConfig);
    await generarReportesHappgi(t, 'Seguridad Social', []);
    await cerrarSesion(t);
});

test('Reportes Certificados - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiNominaConfig);
    await generarReportesHappgi(t, 'Certificados', []);
    await cerrarSesion(t);
});

test('Reportes Otros - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiNominaConfig);
    await generarReportesHappgi(t, 'Otros', []);
    await cerrarSesion(t);
});

test('Reportes Seguridad - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiNominaConfig);
    await generarReportesHappgi(t, 'Seguridad', []);
    await cerrarSesion(t);
});
