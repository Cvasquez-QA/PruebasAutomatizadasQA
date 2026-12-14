import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarInformeHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Informes (diseñador de informes). Revisado en vivo el 14-dic-2026 (empresa 8901, AutContable).
 * Valida que cada pantalla cargue sus controles (informe, plantilla, título, fechas, Generar y campos) sin error.
 * No guarda, copia ni borra plantillas.
 */

fixture `Informes Contable - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Informes Contables - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await validarInformeHappgi(t, 'Informes Contables', 'IContables');
    await cerrarSesion(t);
});

test('Informes Tributarios - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await validarInformeHappgi(t, 'Informes Tributarios', 'ITributarios');
    await cerrarSesion(t);
});
