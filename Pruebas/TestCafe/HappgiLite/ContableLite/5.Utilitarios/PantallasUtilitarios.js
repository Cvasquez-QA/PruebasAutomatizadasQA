import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Generales (única opción del menú en 8901). Revisado en vivo el 14-dic-2026 (empresa 8901, AutContable).
 * Prueba de humo: valida controles sin error. No ejecuta utilidades.
 */

fixture `Utilitarios Contable - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Utilitarios Generales - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await validarPantallaHappgi(t, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
    await cerrarSesion(t);
});
