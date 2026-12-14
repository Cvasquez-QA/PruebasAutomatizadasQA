import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Parámetros (tabs_parametros_Params) desde Nómina. Revisado en vivo el 14-dic-2026
 * (empresa 8901, AutNomina). Valida que existan los 70 controles, recorre las subpestañas, pasa a modo Editar
 * y cierra sin guardar. Las pruebas que guardan valores en esta pestaña están en AdministrativoPlus.
 */
const IDS = [
    'TxtParametrosGenerales_Params_StrTerceroDato0',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDato0',
    'TxtParametrosGenerales_Params_StrTerceroDato1',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDato1',
    'TxtParametrosGenerales_Params_StrTerceroDato2',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDato2',
    'TxtParametrosGenerales_Params_StrTerceroDato3',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDato3',
    'TxtParametrosGenerales_Params_StrTerceroDato4',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDato4',
    'TxtParametrosGenerales_Params_StrTerceroDato5',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDato5',
    'TxtParametrosGenerales_Params_StrTerceroDato6',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDato6',
    'TxtParametrosGenerales_Params_StrTerceroDato7',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDato7',
    'TxtParametrosGenerales_Params_StrTerceroDatoN1',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDatoN1',
    'TxtParametrosGenerales_Params_StrTerceroDatoN2',
    'TxtParametrosGenerales_Params_IntTerceroAnchoDatoN2',
    'TxtParametrosGenerales_Params_BitTerceroConsultaDato1',
    'TxtParametrosGenerales_Params_IntMaestrosMemoria',
    'TxtParametrosGenerales_Params_StrNombreContactoTecnico1',
    'TxtParametrosGenerales_Params_StrNombreContactoTecnico2',
    'TxtParametrosGenerales_Params_StrNombreContactoTecnico3',
    'TxtParametrosGenerales_Params_StrNombreContactoTecnico4',
    'TxtParametrosGenerales_Params_StrNombreContactoTecnico5',
    'TxtParametrosGenerales_Params_StrTerceroParametro1',
    'TxtParametrosGenerales_Params_StrTerceroParametro2',
    'TxtParametrosGenerales_Params_StrTerceroParametro3',
    'TxtParametrosGenerales_Params_StrTerceroParametro4',
    'TxtParametrosGenerales_Params_StrTerceroParametro5',
    'TxtParametrosGenerales_Params_StrParam1Producto',
    'TxtParametrosGenerales_Params_IntParam1ProductoAncho',
    'TxtParametrosGenerales_Params_StrParam2Producto',
    'TxtParametrosGenerales_Params_IntParam2ProductoAncho',
    'TxtParametrosGenerales_Params_StrParam3Producto',
    'TxtParametrosGenerales_Params_IntParam3ProductoAncho',
    'TxtParametrosGenerales_Params_StrParam4Producto',
    'TxtParametrosGenerales_Params_IntParam4ProductoAncho',
    'TxtParametrosGenerales_Params_StrParam5Producto',
    'TxtParametrosGenerales_Params_IntParam5ProductoAncho',
    'TxtParametrosGenerales_Params_StrParam6Producto',
    'TxtParametrosGenerales_Params_IntParam6ProductoAncho',
    'TxtParametrosGenerales_Params_StrParam7Producto',
    'TxtParametrosGenerales_Params_IntParam7ProductoAncho',
    'TxtParametrosGenerales_Params_StrParam8Producto',
    'TxtParametrosGenerales_Params_IntParam8ProductoAncho',
    'TxtParametrosGenerales_Params_StrParam9Producto',
    'TxtParametrosGenerales_Params_IntParam9ProductoAncho',
    'TxtParametrosGenerales_Params_BitProductoConsultaCodAlt',
    'TxtParametrosGenerales_Params_IntLabel1Doc',
    'TxtParametrosGenerales_Params_IntLabel2Doc',
    'TxtParametrosGenerales_Params_IntLabel3Doc',
    'TxtParametrosGenerales_Params_StrDocParametro1',
    'TxtParametrosGenerales_Params_StrProductoParametro1',
    'TxtParametrosGenerales_Params_StrProductoParametro2',
    'TxtParametrosGenerales_Params_StrProductoParametro3',
    'TxtParametrosGenerales_Params_StrProductoParametro4',
    'TxtParametrosGenerales_Params_StrProductoParametro5',
    'TxtParametrosGenerales_Params_StrProductoParametro6',
    'TxtParametrosGenerales_Params_IntF4ListasDePrecio',
    'TxtParametrosGenerales_Params_StrF4Dato1',
    'TxtParametrosGenerales_Params_StrF4Dato2',
    'TxtParametrosGenerales_Params_IntF4TodasListas',
    'TxtParametrosGenerales_Params_StrF8Dato1',
    'TxtParametrosGenerales_Params_StrF8Dato2',
    'TxtParametrosGenerales_Params_IntF8SoloBodega',
    'TxtParametrosGenerales_Params_IntF6TodasListas',
    'TxtParametrosGenerales_Params_IntF6ProdutosSinSaldo'
];

test.describe('Parámetros Nomina - Parámetros - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Parámetros Parámetros - controles y modo edición - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Params', ids: IDS, subpestanas: [], grid: null });
        await cerrarSesion(page);
    });
});
