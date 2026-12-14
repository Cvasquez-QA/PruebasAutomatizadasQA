import { Selector } from 'testcafe';
import { abrirUtilitarios360, cerrarPestana360, cerrarSesion360, elegirEnLookup360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { sinErrorContable360 } from '../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Generales > Visor Contable. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Elige la plantilla Documentos (filtro por defecto Ventas = 1), Generar y valida que el pivote muestre Gran total.
 */
async function probar(t) {
    await abrirUtilitarios360(t, 'Visor Contable');
    await t.expect(Selector('#PnlVisorContable').with({ timeout: 20000 }).visible).ok('No cargó Visor Contable');
    await elegirEnLookup360(t, '#PnlVisorContable', 'Documentos');
    await t
        .click(Selector('#Reportes_BtnGenerar').filterVisible().with({ timeout: 20000 }))
        .expect(Selector('#dataPivotVisorGerencial').innerText).contains('Gran total', 'El visor no generó datos', { timeout: 60000 })
        .expect(Selector('#dataPivotVisorGerencial td').withText(/\d/).with({ timeout: 60000 }).exists).ok('El visor no trajo valores');
    await sinErrorContable360(t, 'Visor Contable');
    await cerrarPestana360(t);
}

fixture `Prueba VISOR CONTABLE - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba VISOR CONTABLE Test Hgi360 contable - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await probar(t);
    await cerrarSesion360(t);
});
