import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes (test.happgi.com, empresa 8901, AutContable). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * En Lite 8901 Contables, Administrativos, Tributarios y Seguridad no tienen plantillas (en Plus, Contables trae
 * Balance de Prueba y Auxiliar): solo se valida que cargue la pantalla. Maestros (solo Terceros en 8901) tiene su
 * propia prueba (Maestros.js).
 */

fixture `Reportes Contable - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Reportes Contables - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await generarReportesHappgi(t, 'Contables', []);
    await cerrarSesion(t);
});

test('Reportes Administrativos - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await generarReportesHappgi(t, 'Administrativos', []);
    await cerrarSesion(t);
});

test('Reportes Tributarios - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await generarReportesHappgi(t, 'Tributarios', []);
    await cerrarSesion(t);
});

test('Reportes Seguridad - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await generarReportesHappgi(t, 'Seguridad', []);
    await cerrarSesion(t);
});
