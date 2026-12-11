import { test } from '@playwright/test';

/**
 * INC055 - En el Punto de Venta, Retiro parcial: con Enter en la forma de pago la lista no debe quedarse
 * desplegada y el foco debe pasar al siguiente campo. Solo tiene ambiente de producción (hgi360.com).
 */

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC055 mipos POS', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba INC055 validar desplegable en PV con Enter mipos', async ({ page }) => {
//         await ejecutarPrueba(page, hgiPosConfig);
//     });
// });

// [02-nov-2026] Esta inconsistencia solo tenía pruebas en ambientes que no son de test (hgi360.com / mi): quedaron comentadas arriba.
test.describe.skip('INC055-ListasDesplegablesMvtoCaja - sin pruebas en ambientes de test', () => {
    test('INC055-ListasDesplegablesMvtoCaja - sin pruebas en ambientes de test', async () => {
        // Sin ejecución en test.
    });
});