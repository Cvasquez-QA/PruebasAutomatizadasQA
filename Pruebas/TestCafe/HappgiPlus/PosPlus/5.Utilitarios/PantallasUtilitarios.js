import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Utilitarios: Activar y Generales. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: valida controles sin error. No activa documentos ni ejecuta utilidades.
 */

fixture `Utilitarios POS - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Utilitarios Activar - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await validarPantallaHappgi(t, { modulo: 'Utilitarios', opcion: 'Activar', elementos: ['#frmActivarDocumentos', '#txtActivarDocumentos_Transaccion', '#txtActivarDocumentos_DocumentoI', '#txtActivarDocumentos_DocumentoF', '#BtnActivarDocumentos_Aceptar'] });
    await cerrarSesion(t);
});

test('Utilitarios Generales - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await validarPantallaHappgi(t, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
    await cerrarSesion(t);
});
