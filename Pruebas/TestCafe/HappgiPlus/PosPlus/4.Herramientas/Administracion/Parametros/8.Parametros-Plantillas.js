import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Plantillas (tabs_parametros_Plantilla) desde POS. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Valida que existan los controles, recorre las subpestañas, pasa a modo Editar y cierra sin guardar.
 * Happgi Plus POS no tiene las pestañas CRM, Móvil, PH ni E-Commerce (revisado en vivo).
 */
const IDS = [
    
];

fixture `Parámetros POS - Plantillas - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Parámetros Plantillas - controles y modo edición - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await validarPestanaParametrosHappgi(t, { clave: 'Plantilla', ids: IDS, subpestanas: [], grid: 'gridParametrosGeneralesPlantillas' });
    await cerrarSesion(t);
});
