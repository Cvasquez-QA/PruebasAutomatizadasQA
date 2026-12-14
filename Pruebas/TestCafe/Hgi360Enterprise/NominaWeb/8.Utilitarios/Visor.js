import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Utilitarios > Visor > Visor (plantilla Liquidacion). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Utilitarios", "opcion": "Visor", "elementos": ["#PnlVisorContable", "#Reportes_BtnGenerar"], despues: async t => {
        // Plantilla Liquidacion: en 8902 / periodo 22 de 2026 puede responder "No se encontraron datos"
        await elegirEnLookupNomina360(t, '#PnlVisorContable', 'Liquidacion');
        await t
            .click(Selector('#Reportes_BtnGenerar').filterVisible())
            .expect(Selector('#dataPivotVisorGerencial').filterVisible().innerText).match(/Gran total/i, 'El visor no generó', { timeout: 60000 });
    }}
];

fixture `Prueba Visor Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Visor Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
