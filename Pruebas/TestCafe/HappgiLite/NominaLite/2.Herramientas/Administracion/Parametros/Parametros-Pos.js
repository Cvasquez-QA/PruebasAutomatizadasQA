import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Pos (tabs_parametros_Pos) desde Nómina. Revisado en vivo el 14-dic-2026
 * (empresa 8901, AutNomina). Valida que existan los 9 controles, recorre las subpestañas, pasa a modo Editar
 * y cierra sin guardar. Las pruebas que guardan valores en esta pestaña están en AdministrativoPlus.
 */
const IDS = [
    'TxtParametrosGenerales_Pos_Parametro1',
    'TxtParametrosGenerales_Pos_Parametro2',
    'TxtParametrosGenerales_Pos_Formato',
    'TxtParametrosGenerales_Pos_IntTempxUsuario',
    'TxtParametrosGenerales_Pos_IntPBalanza',
    'TxtParametrosGenerales_Pos_IntPBalanzaBs',
    'TxtParametrosGenerales_Pos_IntPBalanzaBDatos',
    'TxtParametrosGenerales_Pos_IntPBalanzaParidad',
    'TxtParametrosGenerales_Pos_IntPBalanzaBParada'
];

fixture `Parámetros Nomina - Pos - Test HappgiLite`
    .page(testHappgiLiteNominaConfig.pagina);

test('Parámetros Pos - controles y modo edición - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await validarPestanaParametrosHappgi(t, { clave: 'Pos', ids: IDS, subpestanas: [], grid: null });
    await cerrarSesion(t);
});
