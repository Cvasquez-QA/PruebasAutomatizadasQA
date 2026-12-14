import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Utilitarios. Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Prueba de humo: abre cada pantalla y valida sus controles principales sin error. No consulta ni genera planos
 * de dispersión, no ejecuta utilidades generales y no activa documentos.
 */

fixture `Utilitarios Administrativo - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Utilitarios Dispersión de Fondos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Utilitarios', opcion: 'Dispersión de Fondos', elementos: ['#frmDispersionFondosAd', '#txt_lista_DispersionFondoAd_Banco', '#BtnConsultarDispersionFondosAd', '#dispersionFondoAd_GridConsignacionElectronica'] });
    await cerrarSesion(t);
});

test('Utilitarios Generales - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
    await cerrarSesion(t);
});

test('Utilitarios Activar - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Utilitarios', opcion: 'Activar', elementos: ['#frmActivarDocumentos', '#txtActivarDocumentos_Transaccion', '#txtActivarDocumentos_DocumentoI', '#txtActivarDocumentos_DocumentoF', '#BtnActivarDocumentos_Aceptar'] });
    await cerrarSesion(t);
});
