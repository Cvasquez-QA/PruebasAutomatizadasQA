import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarInformeHappgi, validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Informes. Revisado en vivo el 14-dic-2026 (empresa 8901, AutNomina).
 * Liquidación es el diseñador de informes (sufijo ILiquidacion); Planilla Pago es un formulario con empleado,
 * opciones General/Vacaciones/Retirados y Generar. Prueba de humo: valida controles sin error. No genera ni guarda nada.
 */

fixture `Informes Nomina - Test HappgiLite`
    .page(testHappgiLiteNominaConfig.pagina);

test('Informes Liquidación - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await validarInformeHappgi(t, 'Liquidación', 'ILiquidacion');
    await cerrarSesion(t);
});

test('Informes Planilla Pago - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await validarPantallaHappgi(t, { modulo: 'Informes', opcion: 'Planilla Pago', elementos: ['#TxtInfoPlanillaPago_Empleado', '#TxtInfoPlanillaPago_Opcion_General', '#TxtInfoPlanillaPago_Opcion_Vacaciones', '#TxtInfoPlanillaPago_Opcion_Retirados', '#BtnGenerarInfoPlanillaPago'] });
    await cerrarSesion(t);
});
