import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Herramientas > Previsualizar Formatos. Revisado en vivo el 14-dic-2026 (empresa 8902, AutContable).
 * Prueba de humo: valida controles sin error. No genera formatos.
 */

fixture `Herramientas Contable - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Herramientas Previsualizar Formatos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Previsualizar Formatos', elementos: ['#txtPrevisualizarFormatos_TipoFormato', '#txtPrevisualizarFormatos_Formato', '#BtnPrevisualizarFormatos_Limpiar', '#BtnPrevisualizarFormatos_Ver'] });
    await cerrarSesion(t);
});
