import { test, expect } from '@playwright/test';
import { abrirCambioPeriodo360, cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { hgiAdminConfig, testAdminConfig, testHappgiAdminConfig, miHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const leerDosPrimerasOpciones = async (page, contenedor) => {
    const opciones = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
    await page.locator(`${contenedor} .dx-lookup-field`).click();
    const total = await opciones.count();
    expect(total, `La lista de ${contenedor} tiene menos de dos opciones`).toBeGreaterThanOrEqual(2);
    const primera = Number((await opciones.nth(0).innerText()).trim().split(/\s|-/)[0]);
    const segunda = Number((await opciones.nth(1).innerText()).trim().split(/\s|-/)[0]);
    await page.keyboard.press('Escape');
    return [primera, segunda];
};

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await abrirCambioPeriodo360(page);

    const [anno1, anno2] = await leerDosPrimerasOpciones(page, '#TxtCambioPeriodo_Anyo');
    expect(anno1, `Los años NO están en orden descendente (${anno1}, ${anno2})`).toBeGreaterThan(anno2);
    const [periodo1, periodo2] = await leerDosPrimerasOpciones(page, '#TxtCambioPeriodo_Periodo');
    expect(periodo1, `Los periodos NO están en orden descendente (${periodo1}, ${periodo2})`).toBeGreaterThan(periodo2);

    await page.keyboard.press('Escape');
    await cerrarSesion360(page);
}

test.describe('Prueba fechas Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba fechas Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba fechas admin Hgi360', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba fechas Admin Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiAdminConfig);
//     });
// });

test.describe.skip('Prueba fechas Admin testhappgi', () => {
    test('Prueba fechas Admin testerp', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe.skip('Prueba fechas Admin mihappgi', () => {
//     test('Prueba fechas Admin mihappgi', async ({ page }) => {
//         await page.goto(miHappgiAdminConfig.pagina);
//     });
// });