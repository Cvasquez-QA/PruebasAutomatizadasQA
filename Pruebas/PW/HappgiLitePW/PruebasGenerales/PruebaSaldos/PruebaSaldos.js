import {
    test,
    expect,
    abrirReportes,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
    textoExacto
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Reporte Kardex de Reportes > Inventarios (Happgi Plus, revisado el 27-nov-2026 en test.happgi.com, empresa 8902).
// El reporte se genera por rango desde el año 2000 y se valida la bodega 01:
//  - en cada movimiento: saldo inicial + entradas - salidas = saldo final
//  - la suma de entradas y salidas de los movimientos = totales que muestra el reporte para la bodega
// Antes la prueba recorría celdas por posición (nth) y filtraba por código de producto, columna que el reporte ya no trae.
const REPORTE = 'Kardex';
const ANIO_DESDE = '2000';
const BODEGA = '01';

const listaPlantillas = page => page.locator('[id$="_Lista_Plantillas"] .dx-lookup-field');
const opcionVisible = (page, texto) =>
    page
        .locator('.dx-overlay-content .dx-list-item')
        .filter({
            visible: true
        })
        .filter({
            hasText: textoExacto(texto)
        });
const filasReporte = page =>
    page.locator('[id$="_GridReportes"] tr.dx-data-row, [id$="_GridReportes"] tr.dx-group-row');

/** Lee los movimientos del reporte (desde el grid de DevExtreme) y hace las sumas de la bodega. */
// Se evalúa sobre el grid (dentro del iframe de la pestaña); equivale al ClientFunction de la versión TestCafe.
const resumenBodega = (page, bodega) =>
    page
        .locator('[id$="_GridReportes"]')
        .first()
        .evaluate((elemento, bodega) => {
            const $ = window.jQuery || window.$;
            const grid = $(elemento).dxDataGrid('instance');
            const store = grid.option('dataSource').store;
            const numero = v => Number(v) || 0;
            const esBodega = fila =>
                String(fila.BodegaIDD || '')
                    .trim()
                    .split(/\s+/)[0] === bodega;
            return store.load({ take: 100000, skip: 0 }).then(respuesta => {
                const filas = (Array.isArray(respuesta) ? respuesta : respuesta.data || []).filter(esBodega);
                const descuadres = filas.filter(
                    f => Math.abs(numero(f.SaldoI) + numero(f.Entradas) - numero(f.Salidas) - numero(f.SalF)) > 0.001
                );
                const grupo = grid
                    .getDataSource()
                    .items()
                    .filter(
                        i =>
                            String(i.key || '')
                                .trim()
                                .split(/\s+/)[0] === bodega
                    )[0];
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
                    totalSalidas: total('Salidas')
                };
            });
        }, bodega);

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirReportes(page, 'Inventarios');
    await listaPlantillas(page).first().click();
    await opcionVisible(page, REPORTE).first().click();
    await page.waitForTimeout(1500);

    await page
        .locator('[id$="_RBFechas"] .dx-radiobutton')
        .filter({
            hasText: 'Rango'
        })
        .locator('.dx-radiobutton-icon')
        .first()
        .click();

    await page.waitForTimeout(1000);
    await page.locator('[id$="_AnioDesde"] .dx-lookup-field').first().click();
    await opcionVisible(page, ANIO_DESDE).first().click();
    await page.waitForTimeout(1000);

    await page
        .locator('[id$="_BtnGenerar"] span')
        .filter({
            hasText: 'Generar'
        })
        .first()
        .click();

    await expect(filasReporte(page).first(), 'El reporte Kardex no devolvió datos').toBeAttached({
        timeout: 90000
    });

    await page.waitForTimeout(3000);

    const resumen = await resumenBodega(page, BODEGA);

    await expect(resumen.movimientos, `El Kardex no tiene movimientos para la bodega ${BODEGA}`).toBeGreaterThan(0);

    await expect(
        resumen.descuadres,
        'Hay movimientos donde saldo inicial + entradas - salidas no da el saldo final'
    ).toEqual([]);

    await expect(resumen.totalEntradas, 'La suma de entradas no coincide con el total del reporte').toEqual(
        resumen.entradas
    );

    await expect(resumen.totalSalidas, 'La suma de salidas no coincide con el total del reporte').toEqual(
        resumen.salidas
    );

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Saldos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba sumatoria moviminetos reporte Inventario - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Saldos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba sumatoria moviminetos reporte Inventario - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
