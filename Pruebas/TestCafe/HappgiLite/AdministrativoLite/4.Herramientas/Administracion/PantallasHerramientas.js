import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Herramientas: Contabilidad (interfaz contable) y Movimiento (importación). Happgi Lite no tiene Previsualizar Formatos.
 * Revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin). Prueba de humo: valida controles sin error.
 * No genera la interfaz contable ni importa archivos.
 */

fixture `Herramientas Administrativo - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Herramientas Contabilidad - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Contabilidad', elementos: ['#TxtContabilidad_Transaccion', '#txtContabilidad_Grupo', '#BtnContabilidad_Generar'] });
    await cerrarSesion(t);
});

test('Herramientas Movimiento - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Movimiento', elementos: ['#txtAdmMovimiento_Tipo', '#DropZoneAdmMovimiento', '#BtnAdmMovimiento_Importar'] });
    await cerrarSesion(t);
});
