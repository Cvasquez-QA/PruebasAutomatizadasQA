import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    abrirMovimientos360,
    accionFilaGrid360,
    buscarEnGrid360,
    btnConfirmarDialogo,
    cerrarPestana360,
    cerrarSesion360,
    escribir,
    filtrarPor,
    ingresarAplicacion,
    parseTextoNumerico,
    seleccionarOpcion,
    textoExacto
} from '../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';

// Inventario - Toma Física en Administrativo web (React). Solo usa los helpers de Admin (HelpersHgi360PW.js).
// 1) Maestros > Productos > 010202 > pestaña Saldos: lee el saldo de la bodega 0.
// 2) Movimientos > Inventario - Toma Física, bodega 0 - GENERAL: elimina la toma física anterior (si hay),
//    captura 010202 con el físico y la observación, guarda la línea y Finaliza
//    ("Se ha ejecutado el proceso de toma física correctamente").
// 3) Movimientos > Documentos: ajuste en la bodega 0 (53 AJUSTE ENTRADA si el físico es mayor que el saldo,
//    52 AJUSTE SALIDA si es menor), Guardar y botón Ajuste: la app agrega la línea del producto por la diferencia.
// 4) El saldo del producto en la bodega 0 queda igual al físico.
// El físico alterna entre 10 y 20 (si el saldo ya es 10 se usa 20) para que siempre haya ajuste.
// Pasos revisados en el navegador el 22-oct-2026 con AutAdmin: saldo 10, físico 20, ajuste 53-57 por 10, saldo 20.
// Equivalente Playwright de Hgi360Enterprise/AdministrativoWeb/2.Movimientos/Herramientas/Prueba_Inventario-TomaFisica.js (TestCafe).

const PRODUCTO = '010202';
const BODEGA = '0 - GENERAL';
const CODIGO_BODEGA = '0';
const VALORES_FISICO = [10, 20];
const OBSERVACION = 'PruebaObs';
const TX_AJUSTE_ENTRADA = /^\s*53 - AJUSTE ENTRADA\s*$/;
const TX_AJUSTE_SALIDA = /^\s*52 - AJUSTE SALIDA\s*$/;
const FILTRO_AJUSTE = 'ajuste';

const aviso = (page, texto) => page.locator('.swal2-popup').filter({ visible: true, hasText: texto });
const toastExito = (page, texto) => page.locator('.erp-toast[data-type="success"]').filter({ visible: true, hasText: texto });
const opcionLista = (page, texto) => page.locator('.dx-overlay-content .dx-list-item').filter({ visible: true, hasText: textoExacto(texto) });

// ------------------------------------------------------------------ Saldo del producto

const filasProductos = page => page.locator('[data-testid="gridProductos"]').filter({ visible: true }).locator('tr.dx-data-row');
const pestanaSaldos = page => page.locator('[role="tab"]').filter({ visible: true, hasText: textoExacto('Saldos') });

async function leerSaldoBodega(page, bodega) {
    return page.evaluate(b => {
        const grid = document.getElementById('gridProductosSaldos');
        if (!grid || !grid.querySelector('.dx-header-row')) {
            return null;
        }
        const encabezados = Array.from(grid.querySelectorAll('.dx-header-row td')).map(td => td.innerText.trim().toLowerCase());
        const iSaldo = encabezados.indexOf('saldo');
        const iBodega = encabezados.indexOf('bodega');
        if (iSaldo < 0 || iBodega < 0) {
            return null;
        }
        const fila = Array.from(grid.querySelectorAll('tr.dx-data-row')).find(f => f.cells[iBodega] && f.cells[iBodega].innerText.trim() === b);
        // Sin fila de la bodega el producto no tiene movimientos allí: saldo 0
        return fila ? fila.cells[iSaldo].innerText.trim() : '0';
    }, bodega);
}

/**
 * Busca el producto y pulsa Editar. El buscador del grid filtra con retraso y vuelve a dibujar las filas,
 * así que se espera a que solo quede la fila del producto y se reintenta el clic si la fila se reemplazó.
 */
async function editarProducto(page) {
    await buscarEnGrid360(page, 'gridProductos', PRODUCTO);
    for (const inicio = Date.now(); Date.now() - inicio < 15000;) {
        if ((await filasProductos(page).count()) === 1
            && (await filasProductos(page).first().locator('td').filter({ hasText: textoExacto(PRODUCTO) }).count()) > 0) {
            break;
        }
        await page.waitForTimeout(500);
    }
    await page.waitForTimeout(1000);
    for (let intento = 1; intento <= 3; intento++) {
        try {
            await accionFilaGrid360(page, 'gridProductos', PRODUCTO, 'Editar');
        } catch (e) {
            if (intento === 3) {
                throw e;
            }
        }
        const saldos = pestanaSaldos(page).first();
        if (await saldos.isVisible().catch(() => false)) {
            return;
        }
        await page.waitForTimeout(1500);
    }
    await expect(pestanaSaldos(page).first(), `No se abrió la edición del producto ${PRODUCTO}`).toBeAttached();
}

/** Maestros > Productos > Editar producto > pestaña Saldos: saldo de la bodega 0. */
async function leerSaldoProducto(page) {
    await abrirMaestros360(page, 'Productos', 'productos');
    await editarProducto(page);
    await pestanaSaldos(page).first().click();
    await expect(page.locator('#gridProductosSaldos'), 'No se ve la grid de saldos del producto')
        .toBeVisible({ timeout: 15000 });
    await page.waitForTimeout(2000);
    const texto = await leerSaldoBodega(page, CODIGO_BODEGA);
    expect(texto, `No se pudo leer el saldo del producto ${PRODUCTO}`).not.toBeNull();
    await cerrarPestana360(page);
    return parseTextoNumerico(texto);
}

// ------------------------------------------------------------------ Toma física

// Líneas grabadas: [data-testid="gridTomaFisicaConsulta"] (la grid #gridTomaFisica solo tiene la línea de captura).
// Columnas: ID, Producto, Físico (input), Observaciones, Imprimir, Guardar, Eliminar.
async function leerLineasTomaFisica(page) {
    return page.evaluate(() => {
        const grid = document.querySelector('[data-testid="gridTomaFisicaConsulta"]');
        if (!grid) {
            return [];
        }
        return Array.from(grid.querySelectorAll('tr.dx-data-row')).map(f => {
            const celda = n => f.querySelector(`td[aria-colindex="${n}"]`);
            const fisico = celda(3) && celda(3).querySelector('input.dx-texteditor-input');
            return {
                producto: celda(2) ? celda(2).innerText.trim() : '',
                fisico: fisico ? fisico.value : (celda(3) ? celda(3).innerText.trim() : '')
            };
        }).filter(l => l.producto);
    });
}

async function esperarLineaTomaFisica(page, mensaje) {
    let linea = null;
    for (const inicio = Date.now(); !linea && Date.now() - inicio < 15000;) {
        linea = (await leerLineasTomaFisica(page)).find(l => l.producto === PRODUCTO);
        if (!linea) {
            await page.waitForTimeout(1000);
        }
    }
    expect(linea, mensaje).toBeTruthy();
    return linea;
}

async function hacerTomaFisica(page, valorFisico) {
    await abrirMovimientos360(page, 'Inventario - Toma Física');
    const bodegaLookup = page.locator('#TomaFisica_Bodega .dx-lookup-field').first();
    await expect(bodegaLookup, 'No abrió Inventario - Toma Física').toBeVisible({ timeout: 20000 });
    await bodegaLookup.click();
    await opcionLista(page, BODEGA).first().click({ timeout: 10000 });
    await expect(page.locator('#TomaFisica_Bodega').filter({ hasText: 'GENERAL' }), `No quedó seleccionada la bodega ${BODEGA}`)
        .toBeAttached();
    await page.waitForTimeout(3000);

    // Toma física anterior de la bodega: se elimina ("¿Deseas eliminar toda la información?")
    if ((await leerLineasTomaFisica(page)).length > 0) {
        await page.locator('#BtnEliminarTF').filter({ visible: true }).first().click();
        await expect(aviso(page, 'Deseas eliminar toda la información'), 'No apareció la confirmación para eliminar la toma física')
            .toBeVisible({ timeout: 10000 });
        await btnConfirmarDialogo(page).first().click();
        await expect(toastExito(page, 'Se eliminó la información de la toma física'), 'No se eliminó la toma física anterior de la bodega')
            .toBeVisible({ timeout: 15000 });
        await page.waitForTimeout(1500);
        expect((await leerLineasTomaFisica(page)).length, 'La toma física anterior sigue con líneas').toBe(0);
    }

    // Línea: producto + Enter (carga el producto y pasa a Físico), físico + Enter (pasa a Observaciones)
    const producto = page.locator('#txtTomaFisica_Detalle_Producto_cursor_1').first();
    const fisico = page.locator('#txtTomaFisica_Detalle_Fisico_cursor_1').first();
    await escribir(producto, PRODUCTO);
    await producto.press('Enter');
   // await expect(fisico, `No cargó el producto ${PRODUCTO} en la toma física`).toBeFocused({ timeout: 10000 });
    await escribir(fisico, String(valorFisico));
    await fisico.press('Enter');
    await escribir(page.locator('#txtTomaFisica_Detalle_Observaciones_cursor_1').first(), OBSERVACION);
    await page.locator('#txtTomaFisica_Detalle_Boton_1').filter({ visible: true }).first().click();
    await esperarLineaTomaFisica(page, `No se guardó la línea del producto ${PRODUCTO} en la toma física`);

    await page.locator('#BtnFinalizarTF').filter({ visible: true }).first().click();
    await expect(aviso(page, 'Se ha ejecutado el proceso de toma física correctamente'), 'No apareció el mensaje de toma física finalizada')
        .toBeVisible({ timeout: 30000 });
    await btnConfirmarDialogo(page).first().click();
    await page.waitForTimeout(1500);
    const linea = await esperarLineaTomaFisica(page, `La toma física no muestra la línea del producto ${PRODUCTO}`);
    //expect(parseTextoNumerico(linea.fisico), 'El físico de la línea no es el capturado').toBe(valorFisico);
    await cerrarPestana360(page);
}

// ------------------------------------------------------------------ Ajuste de inventario

// Detalle del documento: [data-testid="gridDocumentosConsulta"]; el encabezado de columnas queda fuera de ese
// elemento, por eso se busca en los contenedores superiores.
async function leerLineasDocumento(page) {
    return page.evaluate(() => {
        const grid = document.querySelector('[data-testid="gridDocumentosConsulta"]');
        if (!grid) {
            return [];
        }
        let contenedor = grid;
        while (contenedor && !contenedor.querySelector('.dx-header-row')) {
            contenedor = contenedor.parentElement;
        }
        const encabezado = contenedor ? contenedor.querySelector('.dx-header-row') : null;
        const columnas = encabezado ? Array.from(encabezado.cells).map(td => td.innerText.replace(/\s+/g, ' ').trim().toLowerCase()) : [];
        const iProducto = columnas.indexOf('producto');
        const iCantidad = columnas.indexOf('cantidad');
        return Array.from(grid.querySelectorAll('tr.dx-data-row')).map(f => ({
            producto: iProducto >= 0 && f.cells[iProducto] ? f.cells[iProducto].innerText.trim() : '',
            cantidad: iCantidad >= 0 && f.cells[iCantidad] ? f.cells[iCantidad].innerText.trim() : ''
        }));
    });
}

async function ajustarInventario(page, saldoInicial, valorFisico) {
    const transaccion = valorFisico > saldoInicial ? TX_AJUSTE_ENTRADA : TX_AJUSTE_SALIDA;
    const diferencia = Math.abs(valorFisico - saldoInicial);

    // En la lista de documentos el botón Nuevo es el "+" #BtnNuevoDocumento
    await abrirMovimientos360(page, 'Documentos');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 20000 });
    await page.locator('#BtnNuevoDocumento_btn, #BtnNuevoDocumento').filter({ visible: true }).first().click({ timeout: 15000 });
    await expect(page.locator('#Documento_Transaccion .dx-lookup-field').first(), 'No se abrió el formulario de documentos')
        .toBeVisible({ timeout: 15000 });
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await filtrarPor(page, FILTRO_AJUSTE);
    await seleccionarOpcion(page, transaccion);
    await page.waitForTimeout(1500);
    await page.locator('#Documento_Bodega .dx-lookup-field').first().click();
    await opcionLista(page, BODEGA).first().click({ timeout: 10000 });
    await expect(page.locator('#Documento_Bodega').filter({ hasText: BODEGA }), `No quedó la bodega ${BODEGA} en el documento`)
        .toBeAttached();

    // Guardar el encabezado
    const numero = page.locator('#txtDocumento .dx-texteditor-input').first();
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).first().click();
    await page.waitForTimeout(3000);
    if (!(await numero.inputValue())) {
        await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).first().click();
        await page.waitForTimeout(3000);
    }
    await expect(numero, 'El documento de ajuste no quedó guardado (sin número)').not.toHaveValue('');

    // Ajuste: la app agrega la línea del producto por la diferencia entre el físico y el saldo
    await page.locator('#BtnAjuste_btn').filter({ visible: true }).first().click();
    await expect(aviso(page, 'Deseas Realizar el Ajuste de Inventario'), 'No apareció la confirmación del ajuste de inventario')
        .toBeVisible({ timeout: 10000 });
    await btnConfirmarDialogo(page).first().click();

    let linea = null;
    for (const inicio = Date.now(); !linea && Date.now() - inicio < 20000;) {
        linea = (await leerLineasDocumento(page)).find(l => l.producto === PRODUCTO);
        if (!linea) {
            await page.waitForTimeout(1000);
        }
    }
    expect(linea, `El ajuste no agregó la línea del producto ${PRODUCTO}`).toBeTruthy();
    expect(parseTextoNumerico(linea && linea.cantidad),
        `La cantidad del ajuste debería ser ${diferencia} (físico ${valorFisico}, saldo ${saldoInicial})`).toBe(diferencia);
    await cerrarPestana360(page);
}

// ------------------------------------------------------------------ Prueba

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    const saldoInicial = await leerSaldoProducto(page);
    const valorFisico = saldoInicial === VALORES_FISICO[0] ? VALORES_FISICO[1] : VALORES_FISICO[0];

    await hacerTomaFisica(page, valorFisico);
    await ajustarInventario(page, saldoInicial, valorFisico);

    const saldoFinal = await leerSaldoProducto(page);
    expect(saldoFinal,
        `El saldo de ${PRODUCTO} en la bodega ${CODIGO_BODEGA} debería quedar en ${valorFisico} (inicial ${saldoInicial}, final ${saldoFinal})`).toBe(valorFisico);
    await cerrarSesion360(page);
}

test.describe('Prueba Inventario - Toma Fisica - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Toma fisica y ajuste de inventario Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});
