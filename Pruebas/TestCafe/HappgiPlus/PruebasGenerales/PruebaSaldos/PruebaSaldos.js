import { ClientFunction, Selector } from 'testcafe';
import {
    abrirReportes,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
} from '../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Reporte Kardex de Reportes > Inventarios (Happgi Plus, revisado el 27-nov-2026 en test.happgi.com, empresa 8902).
// El reporte se genera por rango desde el año 2000 y se valida la bodega 01:
//  - en cada movimiento: saldo inicial + entradas - salidas = saldo final
//  - la suma de entradas y salidas de los movimientos = totales que muestra el reporte para la bodega
// Antes la prueba recorría celdas por posición (nth) y filtraba por código de producto, columna que el reporte ya no trae.
const REPORTE = 'Kardex';
const ANIO_DESDE = '2000';
const BODEGA = '01';

const listaPlantillas = Selector('[id$="_Lista_Plantillas"] .dx-lookup-field');
const opcionVisible = texto => Selector('.dx-overlay-content .dx-list-item').filterVisible().withExactText(texto);
const filasReporte = Selector('[id$="_GridReportes"] tr.dx-data-row, [id$="_GridReportes"] tr.dx-group-row');

/** Lee los movimientos del reporte (desde el grid de DevExtreme) y hace las sumas de la bodega. */
const resumenBodega = ClientFunction(bodega => {
    const $ = window.jQuery || window.$;
    const elemento = Array.prototype.slice.call(document.querySelectorAll('[id$="_GridReportes"]'))[0];
    const grid = $(elemento).dxDataGrid('instance');
    const store = grid.option('dataSource').store;
    const numero = v => Number(v) || 0;
    const esBodega = fila => String(fila.BodegaIDD || '').trim().split(/\s+/)[0] === bodega;
    return store.load({ take: 100000, skip: 0 }).then(respuesta => {
        const filas = (Array.isArray(respuesta) ? respuesta : (respuesta.data || [])).filter(esBodega);
        const descuadres = filas.filter(f => Math.abs(numero(f.SaldoI) + numero(f.Entradas) - numero(f.Salidas) - numero(f.SalF)) > 0.001);
        const grupo = grid.getDataSource().items().filter(i => String(i.key || '').trim().split(/\s+/)[0] === bodega)[0];
        const resumen = grid.option('summary.groupItems') || [];
        const total = campo => {
            const i = resumen.map(s => `${s.column}:${s.summaryType}`).indexOf(`${campo}:sum`);
            return grupo && i >= 0 ? numero(grupo.aggregates[i]) : null;
        };
        return {
            movimientos: filas.length,
            descuadres: descuadres.slice(0, 5).map(f => `${f.Transaccion} ${f.Documento} ${f.Fecha}`),
            entradas: filas.reduce((a, f) => a + numero(f.Entradas), 0),
            salidas: filas.reduce((a, f) => a + numero(f.Salidas), 0),
            totalEntradas: total('Entradas'),
            totalSalidas: total('Salidas'),
        };
    });
});

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirReportes(t, 'Inventarios');
    await t
        .click(listaPlantillas)
        .click(opcionVisible(REPORTE))
        .wait(1500)
        // Rango de periodos: desde el año 2000 hasta el periodo actual
        .click(Selector('[id$="_RBFechas"] .dx-radiobutton').withText('Rango').find('.dx-radiobutton-icon'))
        .wait(1000)
        .click(Selector('[id$="_AnioDesde"] .dx-lookup-field'))
        .click(opcionVisible(ANIO_DESDE))
        .wait(1000)
        .click(Selector('[id$="_BtnGenerar"] span').withText('Generar'))
        .expect(filasReporte.exists).ok('El reporte Kardex no devolvió datos', { timeout: 90000 })
        .wait(3000);

    const resumen = await resumenBodega(BODEGA);
    await t
        .expect(resumen.movimientos).gt(0, `El Kardex no tiene movimientos para la bodega ${BODEGA}`)
        .expect(resumen.descuadres).eql([], 'Hay movimientos donde saldo inicial + entradas - salidas no da el saldo final')
        .expect(resumen.totalEntradas).eql(resumen.entradas, 'La suma de entradas no coincide con el total del reporte')
        .expect(resumen.totalSalidas).eql(resumen.salidas, 'La suma de salidas no coincide con el total del reporte');

    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture `Prueba Saldos - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba sumatoria moviminetos reporte Inventario - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Saldos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba sumatoria moviminetos reporte Inventario - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
