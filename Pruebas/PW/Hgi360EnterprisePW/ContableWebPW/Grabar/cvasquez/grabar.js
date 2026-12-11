import { test, expect } from '@playwright/test';
import {
    cerrarSesion360,
    escribir,
    rutaArchivo
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

test.describe('INC0000 Grabacion Prueba', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://mi.hgi360.com/');
    });

    test('GRABACION', async ({ page }) => {

    });



    test('New Test', async ({ page }) => {
    
    });




    test('New Test 1', async ({ page }) => {
        await escribir(page.locator('#TxtEmpresaIdentificacion .dx-texteditor-input'), '8902', { reemplazar: false });
        await page.keyboard.press('Enter');
        await escribir(page.locator('#TxtUsuarioCodigo .dx-texteditor-input'), 'cvasq', { reemplazar: false });
        await page.keyboard.press('Backspace');
        await page.keyboard.press('Backspace');
        await page.keyboard.press('Backspace');
        await page.keyboard.press('Backspace');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#TxtUsuarioCodigo .dx-texteditor-input'), 'admin', { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.keyboard.press('capslock');
        await escribir(page.locator('#TxtUsuarioClave .dx-texteditor-input'), 'C', { reemplazar: false });
        await page.keyboard.press('capslock');
        await escribir(page.locator('#TxtUsuarioClave .dx-texteditor-input'), 'alidad2026*', { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.keyboard.press('Enter');
        await page.locator('header a').filter({ hasText: 'Administrativo' }).first().click();
        await page.locator('header span').filter({ hasText: 'Contable' }).nth(1).click();
    });

    test('New Test 2', async ({ page }) => {
        await escribir(page.locator('#TxtEmpresaIdentificacion .dx-texteditor-input'), '8902', { reemplazar: false });
        await page.keyboard.press('Enter');
        await escribir(page.locator('#TxtUsuarioCodigo .dx-texteditor-input'), 'admin', { reemplazar: false });
        await page.keyboard.press('capslock');
        await escribir(page.locator('#TxtUsuarioClave .dx-texteditor-input'), 'C', { reemplazar: false });
        await page.keyboard.press('capslock');
        await page.keyboard.press('Enter');
        await escribir(page.locator('#TxtUsuarioClave .dx-texteditor-input'), 'alidad2026*', { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.keyboard.press('Enter');
        await page.locator('#ErpSidebarModulos span').filter({ hasText: 'Movimientos' }).first().click();
        await page.locator('#ErpMenuCardGrid span').filter({ hasText: 'Documentos' }).first().click();
        await page.locator('#filtros_ConDocumento_Comprobante .dx-dropdowneditor-icon').first().click();
        await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'ingresos', { reemplazar: false });
        await page.locator('#dx-b366e93d-81c2-436a-a033-2ae4c53e4a72 div').filter({ hasText: '01 - INGRESOS' }).first().click();
        await page.locator('span').filter({ hasText: 'Aceptar' }).first().click();
        await page.locator('#filtros_ConDocumento_NumeroConDocumento .dx-texteditor-input').first().click();
        await escribir(page.locator('#filtros_ConDocumento_NumeroConDocumento .dx-texteditor-input'), '8', { reemplazar: false });
        await page.locator('#BtnConsultarConDocumento span').filter({ hasText: 'Consultar' }).first().click();
        await page.locator('[data-tooltip="Ver"] .erp-grid-action-glyph').first().click();
        await page.locator('#PnlGestionConDocumentos span').filter({ hasText: 'Eliminar' }).first().click();
        await page.locator('button').filter({ hasText: 'Eliminar' }).first().click();
        await page.locator('#ErpSidebarModulos a').filter({ hasText: 'Herramientas' }).first().click();
        await page.locator('#ErpMenuCardGrid span').filter({ hasText: 'Importar/Exportar' }).first().click();
        await page.locator('#RgrTipoOperacion .dx-radiobutton-icon-dot').nth(1).click();
            // await page.locator('[class^="dx-item dx-item-selected dx-radiobutton-checked dx"] div').filter({ hasText: 'Exportar' }).first().click();
        await page.locator('#CmbComprobante .dx-lookup-field').first().click();
        await page.locator('#dx-a1a59d7a-a3d8-3fc4-2dde-6bb8e1537ad2 div').filter({ hasText: '01 - INGRESOS' }).nth(6).click();
        await page.locator('#BtnGenerar .dx-icon.dx-icon-preferences').first().click();
        // await page.locator('#ImportarExportarConPage div').filter({ hasText: 'Exportando…' }).nth(1).click();
        await page.locator('.erp-busy-overlay div').filter({ hasText: 'Exportando…' }).first().click();
        await page.locator('#RgrTipoOperacion .dx-radiobutton-icon-dot').first().click();
        await page.locator('[class^="dx-item dx-item-selected dx-radiobutton-checked dx"] div').filter({ hasText: 'Importar' }).first().click();
        await page.locator('#LinkExaminarImportarExportarCon').first().click();
        await page.locator('#InputArchivoImportar').first().setInputFiles(rutaArchivo('..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\ExportacionContable.csv'));
        await page.locator('#BtnGenerar .dx-icon.dx-icon-preferences').first().click();
        await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
    
            // page.locator('.swal2-html-container.erp-swal-message')
        await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
        await page.locator('#ErpSidebarModulos span').filter({ hasText: 'Movimientos' }).first().click();
        await page.locator('#ErpMenuCardGrid span').filter({ hasText: 'Documentos' }).first().click();
        await page.locator('#filtros_ConDocumento_Comprobante .dx-dropdowneditor-icon').first().click();
        await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'ingresos', { reemplazar: false });
        await page.locator('#dx-b366e93d-81c2-436a-a033-2ae4c53e4a72 div').filter({ hasText: '01 - INGRESOS' }).first().click();
        await page.locator('span').filter({ hasText: 'Aceptar' }).first().click();
        await page.locator('#filtros_ConDocumento_NumeroConDocumento .dx-texteditor-input').first().click();
        await escribir(page.locator('#filtros_ConDocumento_NumeroConDocumento .dx-texteditor-input'), '8', { reemplazar: false });
        // En la grabación original la aserción quedó incompleta: .expect('td').withText('8').visible
        await expect(page.locator('td').filter({ hasText: '8' }).first()).toBeVisible();
        cerrarSesion360
    });
});