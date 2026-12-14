import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Generales (única opción del menú en 8902). Revisado en vivo el 14-dic-2026 (empresa 8902, AutContable).
 * Prueba de humo: valida controles sin error. No ejecuta utilidades.
 */

fixture `Utilitarios Contable - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Utilitarios Generales - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
    await validarPantallaHappgi(t, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
    await cerrarSesion(t);
});
