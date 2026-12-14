import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarInformeHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Informes (diseñador de informes). Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Valida que cada pantalla cargue sus controles (informe, plantilla, título, fechas, Generar y campos) sin error.
 * No guarda, copia ni borra plantillas.
 */

fixture `Informes Administrativo - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Informes Documentos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarInformeHappgi(t, 'Documentos', 'IDocumentos');
    await cerrarSesion(t);
});

test('Informes Cartera - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarInformeHappgi(t, 'Cartera', 'ICartera');
    await cerrarSesion(t);
});

test('Informes Inventarios - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarInformeHappgi(t, 'Inventarios', 'IInventarios');
    await cerrarSesion(t);
});

test('Informes Pedidos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarInformeHappgi(t, 'Pedidos', 'IPedidos');
    await cerrarSesion(t);
});

test('Informes Tesoreria - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarInformeHappgi(t, 'Tesoreria', 'ITesoreria');
    await cerrarSesion(t);
});

test('Informes Costos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarInformeHappgi(t, 'Costos', 'ICostos');
    await cerrarSesion(t);
});
