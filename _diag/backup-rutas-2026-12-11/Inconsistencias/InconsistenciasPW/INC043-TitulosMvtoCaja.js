import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    abrirPuntoDeVenta360,
    agregarProductoPV,
    elegirTransaccionPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';
import { testHappgiPosConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const PRODUCTOS_360 = ['01', '01', '01', '01'];

/** Alto del contenido y del área visible del grid de productos del Punto de Venta. */
async function medirGridProductosPV(page) {
    return page.evaluate(() => {
        const grid = document.querySelector('#PuntoDeVenta_GridProductosConsulta');
        if (!grid) {
            return null;
        }
        const contenedor = grid.querySelector('.dx-datagrid-rowsview .dx-scrollable-container') || grid.querySelector('.dx-scrollable-container');
        const barra = grid.querySelector('.dx-datagrid-rowsview .dx-scrollable-scroll') || grid.querySelector('.dx-scrollable-scroll');
        return {
            contenido: contenedor ? contenedor.scrollHeight : 0,
            visible: contenedor ? contenedor.clientHeight : 0,
            barraOculta: barra ? barra.classList.contains('dx-state-invisible') || getComputedStyle(barra).display === 'none' : true,
            filas: grid.querySelectorAll('tr.dx-data-row').length
        };
    });
}

/**
 * Hgi360 (ERP web): con varias líneas en el Punto de Venta, el grid de productos debe mostrar la barra de
 * desplazamiento vertical (sin pantalla completa). Las líneas se borran con el temporal al final.
 */
async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await abrirPuntoDeVenta360(page);
    await elegirTransaccionPV(page);
    await limpiarTemporalPV(page);

    try {
        for (const producto of PRODUCTOS_360) {
            await agregarProductoPV(page, producto, '1');
        }
        const salirPantallaCompleta = page.locator('#PuntoDeVenta_BtnSalirFullPantalla').filter({ visible: true });
        if (await salirPantallaCompleta.count()) {
            await salirPantallaCompleta.click();
            await page.waitForTimeout(2000);
        }
        const medida = await medirGridProductosPV(page);
        expect(medida, 'No se encontró el grid de productos del Punto de Venta').toBeTruthy();
        expect(medida.contenido > medida.visible && !medida.barraOculta,
            `No se encontró la barra de desplazamiento vertical (filas: ${medida.filas}, alto contenido ${medida.contenido}, alto visible ${medida.visible})`).toBeTruthy();
    } finally {
        await limpiarTemporalPV(page);
        await salirPuntoDeVenta360(page);
    }
    await cerrarSesion360(page);
}

test.describe('INC043 Titulos Mvto Caja - Test Hgi360 Pos', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC043 Titulos Mvto Caja - Test Hgi360 Pos', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

// Happgi aún no tiene helper Playwright: el bloque original queda omitido.
test.describe.skip('INC043 Titulos Mvto Caja - Test Happgi Pos', () => {
    test('INC043 Titulos Mvto Caja - Test Happgi Pos', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar ejecutarPruebaHappgi con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('INC043 Titulos Mvto Caja - Hgi360 Pos', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('INC043 Titulos Mvto Caja - Hgi360 Pos', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiPosConfig);
//     });
// });