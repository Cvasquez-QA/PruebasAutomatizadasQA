import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    seleccionarOpcion,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const CAJA = '10 - Caja Automatizacion';

/** Si el PV avisa caja ocupada, acepta; si está abierto, sale. */
const cerrarOAceptarPuntoDeVenta = async page => {
    await page.waitForTimeout(2000);

    const mensajeCajaOcupada = page.locator('.swal2-popup').filter({ visible: true })
        .filter({ hasText: /La caja se encuentra en operaci[oó]n por/ });
    const btnSalir = page.locator('#PuntoDeVenta_BtnSalir_btn, #PuntoDeVenta_BtnSalir').filter({ visible: true });
    const ingresoPV = page.locator('.dx-overlay-content, .modal-content').filter({ visible: true })
        .filter({ hasText: /Ingreso al punto de venta/i });

    if (await existe(mensajeCajaOcupada.first(), 3000)) {
        await page.locator('button.swal2-confirm').filter({ visible: true }).click();
        await page.waitForTimeout(1000);
    } else if (await existe(ingresoPV.first(), 3000)) {
        await ingresoPV.locator('.dx-button, button').filter({ hasText: /^\s*Cancelar\s*$/ }).first().click();
        await page.waitForTimeout(1500);
    } else if (await existe(btnSalir.first(), 3000)) {
        await btnSalir.first().click();
        await page.waitForTimeout(2000);
    }
};

async function ejecutarPrueba(page, config) {
    const caja = config.caja || CAJA;

    await ingresarAplicacion(page, config);
    await abrirMovimientos360(page, 'Punto de Venta');
    await cerrarOAceptarPuntoDeVenta(page);

    try {
        await cerrarPestana360(page);
    } catch (e) {
        // Si ya no hay pestaña abierta, continuar
    }

    await abrirMovimientos360(page, 'Movimientos de Caja');
    await page.locator('#txtMovimientosCaja_StrIdCaja .dx-lookup-field').click();
    const opcionCaja = page.locator('.dx-overlay-content .dx-list-item').filter({ visible: true }).filter({ hasText: caja });
    if (await existe(opcionCaja.first(), 5000)) {
        await opcionCaja.first().click();
        await page.waitForTimeout(2000);
    } else {
        await seleccionarOpcion(page, caja);
    }

    const detalle = page.locator('#PnlGridMovimientosCaja h2, .movimientos-de-caja-estado').filter({ visible: true })
        .filter({ hasText: /Detalle de caja/i });
    await expect(detalle.first(), `No se mostró el detalle de caja para "${caja}"`).toBeAttached({ timeout: 15000 });

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('INC108 Usuario con una caja - Test Hgi360 Pos', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC108 Usuario con una caja - Test Hgi360 Pos', async ({ page }) => {
        await ejecutarPrueba(page, testPosWebConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC108 Usuario con una caja - Hgi360 Pos`
//     .page(hgiPosConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC108 Usuario con una caja - Hgi360 Pos', async t => {
//     await ejecutarPrueba(t, hgiPosConfig);
// });