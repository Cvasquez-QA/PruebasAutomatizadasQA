import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Utilitarios. Revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin).
 * Happgi Lite solo tiene Utilitarios > Generales. Prueba de humo: abre la pantalla y valida sus controles sin error;
 * no ejecuta ninguna utilidad.
 */

fixture `Utilitarios Administrativo - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Utilitarios Generales - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
    await cerrarSesion(t);
});

