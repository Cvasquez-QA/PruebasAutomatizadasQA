import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Reportes (test.happgi.com, empresa 8901, AutNomina). Revisado en vivo el 14-dic-2026.
 * En Lite 8901 el menú Reportes trae Liquidación, Planilla Pago, Prestaciones, Saldo Contable, Seguridad Social,
 * Certificados y Otros, y ninguna tiene plantillas (Plus 8902 tiene Liquidacion y Prenomina en Liquidación, y además
 * Maestros y Seguridad): se valida que cargue la pantalla (lista de plantillas y Generar) sin error del ERP.
 */

fixture `Reportes Nomina - Test HappgiLite`
    .page(testHappgiLiteNominaConfig.pagina);

test('Reportes Liquidación - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await generarReportesHappgi(t, 'Liquidación', []);
    await cerrarSesion(t);
});

test('Reportes Planilla Pago - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await generarReportesHappgi(t, 'Planilla Pago', []);
    await cerrarSesion(t);
});

test('Reportes Prestaciones - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await generarReportesHappgi(t, 'Prestaciones', []);
    await cerrarSesion(t);
});

test('Reportes Saldo Contable - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await generarReportesHappgi(t, 'Saldo Contable', []);
    await cerrarSesion(t);
});

test('Reportes Seguridad Social - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await generarReportesHappgi(t, 'Seguridad Social', []);
    await cerrarSesion(t);
});

test('Reportes Certificados - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await generarReportesHappgi(t, 'Certificados', []);
    await cerrarSesion(t);
});

test('Reportes Otros - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await generarReportesHappgi(t, 'Otros', []);
    await cerrarSesion(t);
});

