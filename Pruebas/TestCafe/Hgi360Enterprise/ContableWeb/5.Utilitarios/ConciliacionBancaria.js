import { Selector } from 'testcafe';
import { abrirUtilitarios360, cerrarPestana360, cerrarSesion360, elegirEnLookup360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { sinErrorContable360 } from '../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Conciliación Bancaria (Extractos y Conciliación). Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Extractos: valida Banco, Origen, Decimales, zona de archivo e Importar (no se importa archivo).
 * Conciliación: banco 02 - BANCOLOMBIA, orden Fecha, sin Recalcula, Generar y valida que la grilla traiga filas.
 */
const BANCO = '02 - BANCOLOMBIA';

async function probar(t) {
    // Extractos
    await abrirUtilitarios360(t, 'Extractos');
    for (const id of ['#txtExtracto_StrBanco', '#txtExtracto_Origen', '#txtExtracto_Decimales', '#BtnExtracto_Archivo', '#BtnExtracto_Importar']) {
        await t.expect(Selector(id).filterVisible().with({ timeout: 20000 }).exists).ok(`No se ve ${id} en Extractos`);
    }
    await cerrarPestana360(t);

    // Conciliación
    await abrirUtilitarios360(t, 'Conciliación');
    await t.expect(Selector('#PnlGestionConciliacion').with({ timeout: 20000 }).visible).ok('No cargó Conciliación');
    await elegirEnLookup360(t, '#txtConciliacion_StrBanco', BANCO);
    await elegirEnLookup360(t, '#txtConciliacion_Orden', 'Fecha');
    if (await Selector('#txtConciliacion_Recalcula input').value === 'true') await t.click('#txtConciliacion_Recalcula');
    await t
        .click('#BtnConciliacion_Generar')
        .expect(Selector('#gridConciliacion tr.dx-data-row').with({ timeout: 30000 }).exists).ok('La conciliación no trajo filas');
    await sinErrorContable360(t, 'Conciliación');
    await cerrarPestana360(t);
}

fixture `Prueba CONCILIACION BANCARIA - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba CONCILIACION BANCARIA Test Hgi360 contable - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await probar(t);
    await cerrarSesion360(t);
});
