import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Herramientas: Previsualizar Formatos y Contabilidad (interfaz contable). Revisado en vivo el 14-dic-2026
 * (empresa 8902, AutPos). Prueba de humo: valida controles sin error. No genera formatos ni la interfaz contable.
 */

fixture `Herramientas POS - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Herramientas Previsualizar Formatos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Previsualizar Formatos', elementos: ['#txtPrevisualizarFormatos_TipoFormato', '#txtPrevisualizarFormatos_Formato', '#BtnPrevisualizarFormatos_Limpiar', '#BtnPrevisualizarFormatos_Ver'] });
    await cerrarSesion(t);
});

test('Herramientas Contabilidad - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Contabilidad', elementos: ['#TxtContabilidad_Transaccion', '#txtContabilidad_Grupo', '#BtnContabilidad_Generar'] });
    await cerrarSesion(t);
});
