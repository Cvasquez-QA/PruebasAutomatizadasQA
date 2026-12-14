import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Reportes (test.happgi.com, empresa 8902, AutPos). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * Punto de Venta y Seguridad no tienen plantillas en 8902: solo se valida que cargue la pantalla.
 */

fixture `Reportes POS - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Reportes Maestros - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await generarReportesHappgi(t, 'Maestros', ['Terceros', 'Productos']);
    await cerrarSesion(t);
});

test('Reportes Documentos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await generarReportesHappgi(t, 'Documentos', ['Documentos', 'Detalle', 'Documentos Pago']);
    await cerrarSesion(t);
});

test('Reportes Punto de Venta - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await generarReportesHappgi(t, 'Punto de Venta', []);
    await cerrarSesion(t);
});

test('Reportes Inventarios - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await generarReportesHappgi(t, 'Inventarios', ['Saldos', 'Diferencias en Fisico', 'Kardex']);
    await cerrarSesion(t);
});

test('Reportes Cartera - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await generarReportesHappgi(t, 'Cartera', ['Cartera X Edades']);
    await cerrarSesion(t);
});

test('Reportes Costos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await generarReportesHappgi(t, 'Costos', ['Utilidad Operativa']);
    await cerrarSesion(t);
});

test('Reportes Seguridad - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await generarReportesHappgi(t, 'Seguridad', []);
    await cerrarSesion(t);
});
