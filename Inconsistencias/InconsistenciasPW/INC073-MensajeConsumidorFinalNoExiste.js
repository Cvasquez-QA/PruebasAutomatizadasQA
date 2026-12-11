import { test } from '@playwright/test';

/**
 * INC073 - Mensaje cuando el consumidor final (222222222222) no existe.
 * Solo tenía fixtures en ambientes no-test; quedan comentados como en el original TestCafe.
 */

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC073 Mensaje Consumidor Final no Existe HGI360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba INC073 Mensaje Consumidor Final no Existe', async ({ page }) => { ... });
// });

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC073 Mensaje Consumidor Final no Existe HGI360 Pos', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba INC073 Mensaje Consumidor Final no Existe', async ({ page }) => { ... });
// });

test.describe.skip('INC073-MensajeConsumidorFinalNoExiste - sin pruebas en ambientes de test', () => {
    test('INC073-MensajeConsumidorFinalNoExiste - sin pruebas en ambientes de test', async () => {});
});