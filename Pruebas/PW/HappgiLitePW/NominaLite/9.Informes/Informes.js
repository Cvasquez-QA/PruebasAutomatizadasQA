import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarInformeHappgi, validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Informes. Revisado en vivo el 14-dic-2026 (empresa 8901, AutNomina).
 * Liquidación es el diseñador de informes (sufijo ILiquidacion); Planilla Pago es un formulario con empleado,
 * opciones General/Vacaciones/Retirados y Generar. Prueba de humo: valida controles sin error. No genera ni guarda nada.
 */

test.describe('Informes Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Informes Liquidación - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await validarInformeHappgi(page, 'Liquidación', 'ILiquidacion');
        await cerrarSesion(page);
    });

    test('Informes Planilla Pago - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await validarPantallaHappgi(page, { modulo: 'Informes', opcion: 'Planilla Pago', elementos: ['#TxtInfoPlanillaPago_Empleado', '#TxtInfoPlanillaPago_Opcion_General', '#TxtInfoPlanillaPago_Opcion_Vacaciones', '#TxtInfoPlanillaPago_Opcion_Retirados', '#BtnGenerarInfoPlanillaPago'] });
        await cerrarSesion(page);
    });
});
