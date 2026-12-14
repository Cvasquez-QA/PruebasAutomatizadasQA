import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Plan de Cuentas. Revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026.
 * Valida que el grid cargue sin error. Hallazgo del 14-dic-2026: al abrir sale el aviso
 * "Método no encontrado: 'Boolean HGIData.ControllerSql.BaseObject`1.ConsultaInactivos()'" y el grid queda vacío;
 * la prueba falla mientras el ERP tenga ese error.
 */

fixture `Plan de Cuentas - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Plan de Cuentas carga sin error - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await validarPantallaHappgi(t, {
        modulo: 'Maestros',
        opcion: 'Plan de Cuentas',
        elementos: ['#gridPlanContable'],
        despues: async tt => {
            await tt.expect(Selector('#gridPlanContable tr.dx-data-row').exists).ok('El plan de cuentas no trajo cuentas', { timeout: 30000 });
        }
    });
    await cerrarSesion(t);
});
