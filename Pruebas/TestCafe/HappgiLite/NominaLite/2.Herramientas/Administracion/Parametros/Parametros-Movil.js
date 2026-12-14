import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Móvil / Servicios (tabs_parametros_Movil) desde Nómina. Prueba nueva: en Lite 8901, con AutNomina,
 * Parámetros muestra 12 pestañas (además de las 9 de Admin/Contable trae CRM, Móvil / Servicios y PH); revisada en vivo
 * el 14-dic-2026. Valida que existan los 8 controles, pasa a modo Editar y cierra sin guardar.
 * Al abrir Parámetros el ERP muestra "Método no encontrado ...ConsultaInactivos()" (hallazgo para desarrollo).
 */
const IDS = [
    'TxtParametrosGenerales_Movil_IntTiempoToken',
    'TxtParametrosGenerales_Movil_IntMovilCampo1',
    'TxtParametrosGenerales_Movil_IntMovilCampo2',
    'TxtParametrosGenerales_Movil_IntMovilCampo3',
    'TxtParametrosGenerales_Movil_IntMovilCampo4',
    'TxtParametrosGenerales_Movil_IntTiempoSincronizacion',
    'TxtParametrosGenerales_Movil_IntMostrarSaldoCero',
    'TxtParametrosGenerales_Movil_IntEstadoPedidoMovil'
];

fixture `Parámetros Nomina - Movil - Test HappgiLite`
    .page(testHappgiLiteNominaConfig.pagina);

test('Parámetros Movil - controles y modo edición - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await validarPestanaParametrosHappgi(t, { clave: 'Movil', ids: IDS, subpestanas: [], grid: null });
    await cerrarSesion(t);
});
