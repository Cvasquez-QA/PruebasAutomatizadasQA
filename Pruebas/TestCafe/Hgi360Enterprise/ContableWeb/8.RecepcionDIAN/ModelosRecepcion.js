import { Selector } from 'testcafe';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { abrirOpcionContable360 } from '../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Recepción DIAN > Modelos Recepción. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Valida la lista de modelos y que Nuevo abra el formulario con código consecutivo y la grilla del asiento;
 * se cierra sin guardar porque la empresa de pruebas responde "No se encontró parametrización" al guardar.
 */
async function probar(t) {
    await abrirOpcionContable360(t, 'Recepción DIAN', 'Modelos Recepción');
    const filas = Selector('#gridModelosRecepcion tr.dx-data-row').filterVisible();
    await t
        .expect(filas.with({ timeout: 20000 }).exists).ok('Modelos Recepción no trajo modelos')
        .click(Selector('#PnlGridModelosRecepcion [aria-label="Nuevo"]').filterVisible())
        .expect(Selector('#PnlGestionModelosRecepcion').with({ timeout: 10000 }).visible).ok('No abrió el formulario del modelo')
        .expect(Selector('#txtMR_Codigo input.dx-texteditor-input').value).notEql('', 'El modelo nuevo no trae código')
        .expect(Selector('#gridMR_AsientoContable').visible).ok('No se ve la grilla del asiento contable')
        .click('#BtnCerrarModeloRecepcion_btn')
        .expect(filas.with({ timeout: 10000 }).exists).ok('No volvió a la lista de modelos');
    await cerrarPestana360(t);
}

fixture `Prueba MODELOS RECEPCION - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba MODELOS RECEPCION Test Hgi360 contable - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await probar(t);
    await cerrarSesion360(t);
});
