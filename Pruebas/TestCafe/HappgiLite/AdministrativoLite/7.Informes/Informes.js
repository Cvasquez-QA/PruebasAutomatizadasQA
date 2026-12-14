import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarInformeHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Informes (diseñador de informes). Happgi Lite solo tiene Informes > Documentos. Revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin).
 * Valida que cada pantalla cargue sus controles (informe, plantilla, título, fechas, Generar y campos) sin error.
 * No guarda, copia ni borra plantillas.
 */

fixture `Informes Administrativo - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Informes Documentos - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await validarInformeHappgi(t, 'Documentos', 'IDocumentos');
    await cerrarSesion(t);
});

