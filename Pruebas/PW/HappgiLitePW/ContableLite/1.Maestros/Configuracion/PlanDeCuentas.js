import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Plan de Cuentas. Revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026.
 * Valida que el grid cargue sin error. Hallazgo del 14-dic-2026: al abrir sale el aviso
 * "Método no encontrado: 'Boolean HGIData.ControllerSql.BaseObject`1.ConsultaInactivos()'" y el grid queda vacío;
 * la prueba falla mientras el ERP tenga ese error.
 */

test.describe('Plan de Cuentas - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Plan de Cuentas carga sin error - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await validarPantallaHappgi(page, {
            modulo: 'Maestros',
            opcion: 'Plan de Cuentas',
            elementos: ['#gridPlanContable'],
            despues: async p => {
                await expect(p.locator('#gridPlanContable tr.dx-data-row').first(), 'El plan de cuentas no trajo cuentas').toBeAttached({ timeout: 30000 });
            }
        });
        await cerrarSesion(page);
    });
});
