import { test } from '@playwright/test';

/**
 * INC042 - Con varias líneas en el Punto de Venta, el grid de productos debe mostrar la barra de
 * desplazamiento vertical. Solo tiene ambiente de producción (hgi360.com); en test se valida con INC043/INC044.
 */

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC042 mipos POS', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba INC042 validar barra desplazamiento detalles PV mipos', async ({ page }) => {
//         await ejecutarPrueba(page, hgiPosConfig);
//     });
// });

// [02-nov-2026] Esta inconsistencia solo tenía pruebas en ambientes que no son de test (hgi360.com / mi): quedaron comentadas arriba.
test.describe.skip('INC042-BarraDetalleDocPv - sin pruebas en ambientes de test', () => {
    test('INC042-BarraDetalleDocPv - sin pruebas en ambientes de test', async () => {
        // Sin ejecución en test.
    });
});