import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Herramientas: Previsualizar Formatos, Contabilidad (interfaz contable) y Movimiento (importación).
 * Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin). Prueba de humo: valida controles sin error.
 * No genera la interfaz contable ni importa archivos.
 */

fixture `Herramientas Administrativo - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Herramientas Previsualizar Formatos - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Previsualizar Formatos', elementos: ['#txtPrevisualizarFormatos_TipoFormato', '#txtPrevisualizarFormatos_Formato', '#BtnPrevisualizarFormatos_Limpiar', '#BtnPrevisualizarFormatos_Ver'] });
    await cerrarSesion(t);
});

test('Herramientas Contabilidad - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Contabilidad', elementos: ['#TxtContabilidad_Transaccion', '#txtContabilidad_Grupo', '#BtnContabilidad_Generar'] });
    await cerrarSesion(t);
});

test('Herramientas Movimiento - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarPantallaHappgi(t, { modulo: 'Herramientas', opcion: 'Movimiento', elementos: ['#txtAdmMovimiento_Tipo', '#DropZoneAdmMovimiento', '#BtnAdmMovimiento_Importar'] });
    await cerrarSesion(t);
});
