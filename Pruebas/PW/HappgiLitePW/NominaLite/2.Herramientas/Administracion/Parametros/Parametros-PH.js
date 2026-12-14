import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > PH (tabs_parametros_PH) desde Nómina. Prueba nueva: en Lite 8901, con AutNomina,
 * Parámetros muestra 12 pestañas (además de las 9 de Admin/Contable trae CRM, Móvil / Servicios y PH); revisada en vivo
 * el 14-dic-2026. Valida que existan los 16 controles, pasa a modo Editar y cierra sin guardar.
 * Al abrir Parámetros el ERP muestra "Método no encontrado ...ConsultaInactivos()" (hallazgo para desarrollo).
 */
const IDS = [
    'TxtParametrosGenerales_GenMaestros_PhFacturaxInmueble',
    'txtParametrosGenerales_Gen_IntPhTerceroAux',
    'TxtParametrosGenerales_General_IntPhTiempoAsamblea',
    'txtParametrosGenerales_Gen_IntDocVal1',
    'txtParametrosGenerales_Gen_IntDocVal2',
    'txtParametrosGenerales_Gen_IntDocVal3',
    'txtParametrosGenerales_Gen_IntDocVal4',
    'TxtParametrosGenerales_Gen_IntDocValST',
    'txtParametrosGenerales_Gen_IntIncentivoModo',
    'TxtParametros_IntIncentivoPorDia',
    'TxtParametros_General_TblIncentivoProducto',
    'TxtParametrosGenerales_GenMaestros_IntOperacionIncentivo',
    'TxtTransaccion_IntIncentivoPorFestivo',
    'TxtParametrosGenerales_General_IntDecimalesVotos',
    'TxtParametrosGenerales_GenMaestros_IntSepararIntereses',
    'TxtParametrosGenerales_GenMaestros_IntFacturaxIva'
];

test.describe('Parámetros Nomina - PH - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Parámetros PH - controles y modo edición - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'PH', ids: IDS, subpestanas: [], grid: null });
        await cerrarSesion(page);
    });
});
