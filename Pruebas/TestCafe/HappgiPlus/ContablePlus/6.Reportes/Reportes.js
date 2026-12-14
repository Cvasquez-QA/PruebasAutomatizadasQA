import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes (test.happgi.com, empresa 8902, AutContable). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * Administrativos, Tributarios y Seguridad no tienen plantillas en 8902: solo se valida que cargue la pantalla.
 * Maestros (Plan Contable, Terceros) tiene su propia prueba (Maestros.js).
 */

fixture `Reportes Contable - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Reportes Contables - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
    await generarReportesHappgi(t, 'Contables', ['Balance de Prueba', 'Auxiliar']);
    await cerrarSesion(t);
});

test('Reportes Administrativos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
    await generarReportesHappgi(t, 'Administrativos', []);
    await cerrarSesion(t);
});

test('Reportes Tributarios - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
    await generarReportesHappgi(t, 'Tributarios', []);
    await cerrarSesion(t);
});

test('Reportes Seguridad - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
    await generarReportesHappgi(t, 'Seguridad', []);
    await cerrarSesion(t);
});
