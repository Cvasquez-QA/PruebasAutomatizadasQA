import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Herramientas > Previsualizar Formatos. Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: valida tipo de formato, formato, Limpiar y Ver sin error. No genera el formato.
 */

fixture `Herramientas Nomina - Test Happgi`
    .page(testHappgiNominaConfig.pagina);

test('Herramientas Previsualizar Formatos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiNominaConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Previsualizar Formatos', elementos: ['#txtPrevisualizarFormatos_TipoFormato', '#txtPrevisualizarFormatos_Formato', '#BtnPrevisualizarFormatos_Limpiar', '#BtnPrevisualizarFormatos_Ver'] });
    await cerrarSesion(t);
});
