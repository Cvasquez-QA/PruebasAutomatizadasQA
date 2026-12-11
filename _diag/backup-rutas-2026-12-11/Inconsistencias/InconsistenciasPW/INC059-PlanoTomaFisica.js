import { test, expect } from '@playwright/test';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { abrirMovimientos360, cerrarSesion360, ingresarAplicacion, rutaArchivo } from '../../Funciones/HelpersHgi360PW.js';

test.describe('Prueba Inventario - Toma Fisica testERP POS', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Inventario-TomaFisica testerp (Llenar campos inventario de Bodega GENERAL manualmente)', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await abrirMovimientos360(page, 'Inventario - toma física');
        await page.locator('#TomaFisica_Bodega .dx-lookup-field').click();
        await page.locator('.dx-list-item').filter({ hasText: 'GENERAL' }).click();
        await page.waitForTimeout(1500);
        await page.locator('#BtnImportarTF span').filter({ hasText: 'Importar' }).click();
        await page.locator('#file_uploader .dx-fileuploader-input').setInputFiles(rutaArchivo('../../../ArchivosDePrueba/TblFisico.xls'));
        await page.locator('button').filter({ hasText: 'Aceptar' }).click();
        await expect(
            page.locator('.swal2-content div').filter({ hasText: 'Importación de archivo Excel exitosa.' }),
            'No se muestra el mensaje de importación exitosa'
        ).toBeVisible();
        await page.locator('button').filter({ hasText: 'Aceptar' }).click();
        await page.locator('#BtnEliminarTF span').filter({ hasText: 'Eliminar' }).click();
        await page.locator('button').filter({ hasText: 'Aceptar' }).click();
        await page.waitForTimeout(1500);
        await cerrarSesion360(page);
    });
});