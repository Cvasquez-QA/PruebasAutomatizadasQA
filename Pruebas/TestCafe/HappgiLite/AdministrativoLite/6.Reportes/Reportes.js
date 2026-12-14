import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes (test.happgi.com, empresa 8901, AutAdmin). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * En Lite 8901 Cartera, Pedidos, Tesorería, Producción, Costos y Seguridad no tienen plantillas e Inventarios solo trae
 * Saldos: en las vacías solo se valida que cargue la pantalla. Lite no tiene Maestro de Reportes.
 * Maestros tiene su propia prueba (Maestros.js).
 */

fixture `Reportes Administrativo - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Reportes Documentos - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await generarReportesHappgi(t, 'Documentos', ['Documentos', 'Detalle', 'Documentos Pago']);
    await cerrarSesion(t);
});

test('Reportes Cartera - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await generarReportesHappgi(t, 'Cartera', []);
    await cerrarSesion(t);
});

test('Reportes Inventarios - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await generarReportesHappgi(t, 'Inventarios', ['Saldos']);
    await cerrarSesion(t);
});

test('Reportes Pedidos - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await generarReportesHappgi(t, 'Pedidos', []);
    await cerrarSesion(t);
});

test('Reportes Tesoreria - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await generarReportesHappgi(t, 'Tesoreria', []);
    await cerrarSesion(t);
});

test('Reportes Producción - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await generarReportesHappgi(t, 'Producción', []);
    await cerrarSesion(t);
});

test('Reportes Costos - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await generarReportesHappgi(t, 'Costos', []);
    await cerrarSesion(t);
});

test('Reportes Seguridad - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await generarReportesHappgi(t, 'Seguridad', []);
    await cerrarSesion(t);
});

