import { Selector } from 'testcafe';
import { abrirUtilitarios360, cerrarPestana360, cerrarSesion360, elegirEnLookup360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { sinErrorContable360 } from '../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Medios Magnéticos (Definición y Generación). Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Definición: elige el formato 1001 y valida versión y conceptos con cuentas.
 * Generación: valida formato, fechas y botones Cargar/Validar/Finalizar/Generar Xml. No se pulsa Cargar
 * para no reemplazar la información de medios que esté preparando otra persona.
 */
const FORMATO = '1001 - 1001 Pagos o abonos en cuenta y Retenciones practicadas';

async function probar(t) {
    // Definición
    await abrirUtilitarios360(t, 'Definición');
    await t.expect(Selector('#MMDefinicionPage').with({ timeout: 20000 }).visible).ok('No cargó Definición de medios magnéticos');
    await elegirEnLookup360(t, '#cboMMDefinicion_Formato', FORMATO);
    await t
        .expect(Selector('#txtMMDefinicion_Version input.dx-texteditor-input').value).notEql('', 'El formato no trae versión', { timeout: 15000 })
        .expect(Selector('#gridMMDefinicion_Detalle tr.dx-data-row').with({ timeout: 15000 }).exists).ok('El formato 1001 no trae conceptos');
    await sinErrorContable360(t, 'Definición de medios');
    await cerrarPestana360(t);

    // Generación
    await abrirUtilitarios360(t, 'Generación');
    for (const id of ['#cboMMGeneracion_Formato', '#datMMGeneracion_FechaInicial', '#datMMGeneracion_FechaFinal', '#btnMMGeneracion_Consulta',
        '#btnMMGeneracion_Validar', '#btnMMGeneracion_Finalizar', '#gridMMGeneracion_Detalle', '#btnMMGeneracion_GenerarXml']) {
        await t.expect(Selector(id).filterVisible().with({ timeout: 20000 }).exists).ok(`No se ve ${id} en Generación`);
    }
    await cerrarPestana360(t);
}

fixture `Prueba MEDIOS MAGNETICOS - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba MEDIOS MAGNETICOS Test Hgi360 contable - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testContable8901Config);
    await probar(t);
    await cerrarSesion360(t);
});
