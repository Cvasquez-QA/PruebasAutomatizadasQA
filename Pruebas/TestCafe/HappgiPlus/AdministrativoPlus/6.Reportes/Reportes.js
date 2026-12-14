import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { generarReportesHappgi, validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes (test.happgi.com, empresa 8902, AutAdmin). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * Pedidos, Tesorería, Producción y Seguridad no tienen plantillas en 8902: solo se valida que cargue la pantalla.
 * Maestros tiene su propia prueba (Maestros.js).
 */

fixture `Reportes Administrativo - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Reportes Documentos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await generarReportesHappgi(t, 'Documentos', ['Documentos', 'Detalle', 'Documentos Pago']);
    await cerrarSesion(t);
});

test('Reportes Cartera - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await generarReportesHappgi(t, 'Cartera', ['Cartera X Edades', 'Pagos', 'Cartera x Tipo']);
    await cerrarSesion(t);
});

test('Reportes Inventarios - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await generarReportesHappgi(t, 'Inventarios', ['Saldos', 'Diferencias en Fisico', 'Kardex']);
    await cerrarSesion(t);
});

test('Reportes Pedidos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await generarReportesHappgi(t, 'Pedidos', []);
    await cerrarSesion(t);
});

test('Reportes Tesoreria - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await generarReportesHappgi(t, 'Tesoreria', []);
    await cerrarSesion(t);
});

test('Reportes Producción - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await generarReportesHappgi(t, 'Producción', []);
    await cerrarSesion(t);
});

test('Reportes Costos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await generarReportesHappgi(t, 'Costos', ['Utilidad Operativa']);
    await cerrarSesion(t);
});

test('Reportes Seguridad - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await generarReportesHappgi(t, 'Seguridad', []);
    await cerrarSesion(t);
});

test('Reportes Maestro de Reportes - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Reportes', opcion: 'Maestro de Reportes', elementos: ['#gridReportes'] });
    await cerrarSesion(t);
});
