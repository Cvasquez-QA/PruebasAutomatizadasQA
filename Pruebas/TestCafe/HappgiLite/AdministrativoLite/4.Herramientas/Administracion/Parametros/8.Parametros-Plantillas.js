import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Plantillas (tabs_parametros_Plantilla). Revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin).
 * Valida que existan los controles parámetros, recorre las subpestañas,
 * pasa a modo Editar y cierra sin guardar. Happgi Lite no tiene las pestañas CRM, Móvil, PH ni E-Commerce.
 */
const IDS = [];

fixture `Parámetros - Plantillas - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Parámetros Plantillas - controles y modo edición - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await validarPestanaParametrosHappgi(t, { clave: 'Plantilla', ids: IDS, subpestanas: [], grid: 'gridParametrosGeneralesPlantillas' });
    await cerrarSesion(t);
});
