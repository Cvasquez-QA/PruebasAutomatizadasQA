import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Plan de Cuentas. Revisado en vivo el 14-dic-2026 (empresa 8902; portada a Contable el 14-dic-2026, AutContable).
 * Valida que el grid cargue sin error. Hallazgo del 14-dic-2026: al abrir sale el aviso
 * "Método no encontrado: 'Boolean HGIData.ControllerSql.BaseObject`1.ConsultaInactivos()'" y el grid queda vacío;
 * la prueba falla mientras el ERP tenga ese error.
 */

fixture `Plan de Cuentas - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Plan de Cuentas carga sin error - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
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
