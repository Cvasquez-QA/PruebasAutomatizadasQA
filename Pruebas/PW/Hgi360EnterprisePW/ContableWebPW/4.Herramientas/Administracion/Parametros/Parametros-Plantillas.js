import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    cerrarSesion360,
    ingresarAplicacion,
    seleccionarOpcion,
    cerrarPestana360,
    escribir
} from '../../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TIPO_PLANTILLA = 'Nómina';
const NOMBRE_PLANTILLA = 'pruebaNomina';
const MENSAJE_PLANTILLA = 'pruebaMensajeNomina';
const MENSAJE_PLANTILLA_EDIT = 'nuevoMensajepruebaNomina';

async function ejecutarPruebaParametrosPlantillas(page, config) {
    await ingresarAplicacion(page, config);
        await abrirHerramientas360(page, 'Parámetros');
        // Equivale a switchToIframe: lo que sigue (incluidos los desplegables de seleccionarOpcion) va dentro del iframe
        const frame = page.locator('iframe').and(page.locator('[id^="iframe_tab_"]')).first().contentFrame();
        await page.waitForTimeout(1500);
        await page.waitForTimeout(3000);
        await frame.locator('#tabs_parametros_Plantilla').first().click();
        await frame.locator('#BtnEditar div').filter({ hasText: 'Editar' }).first().click();
        await frame.locator('#gridParametrosGeneralesPlantillas .dx-icon.dx-icon-edit-button-addrow').first().click();
        await frame.locator('#gridParametrosGeneralesPlantillas .dx-dropdowneditor-icon').nth(1).click();
    await seleccionarOpcion(frame, TIPO_PLANTILLA);
    await escribir(frame.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(4), NOMBRE_PLANTILLA, { reemplazar: false });
    await escribir(frame.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(5), MENSAJE_PLANTILLA, { reemplazar: false });
    await frame.locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();
    await page.waitForTimeout(2000);
      //'Consultar Parametro - Plantilla';
        await cerrarPestana360(page);
        await abrirHerramientas360(page, 'Parámetros');
        await frame.locator('#tabs_parametros_Plantilla').first().click();
        await frame.locator('#BtnEditar div').filter({ hasText: 'Editar' }).first().click();
        await frame.locator('#gridParametrosGeneralesPlantillas .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_PLANTILLA);
    await escribir(frame.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(1), NOMBRE_PLANTILLA, { reemplazar: false });
    await page.waitForTimeout(2000);
    await expect(frame.locator('#gridParametrosGeneralesPlantillas td').filter({ hasText: NOMBRE_PLANTILLA }).first(), 'No existe el registro').toBeAttached();
      //'Editar Parametro - Plantilla';
        await cerrarPestana360(page);
        await abrirHerramientas360(page, 'Parámetros');
        await frame.locator('#tabs_parametros_Plantilla').first().click();
        await frame.locator('#BtnEditar div').filter({ hasText: 'Editar' }).first().click();
        await frame.locator('#gridParametrosGeneralesPlantillas .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_PLANTILLA);
    await escribir(frame.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(1), NOMBRE_PLANTILLA, { reemplazar: false });
    await page.waitForTimeout(2000);
    await frame.locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon').first().click();
    await frame.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(5).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(frame.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(5), MENSAJE_PLANTILLA_EDIT, { reemplazar: false });
    await frame.locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();
    await frame.locator('#PanelParametrosGenerales div').filter({ hasText: 'Guardar' }).first().click();
    //'Eliminar Parametro - Plantilla';
        await cerrarPestana360(page);
        await abrirHerramientas360(page, 'Parámetros');
        await frame.locator('#tabs_parametros_Plantilla').first().click();
        await frame.locator('#BtnEditar div').filter({ hasText: 'Editar' }).first().click();
        await frame.locator('#gridParametrosGeneralesPlantillas .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_PLANTILLA);
    await escribir(frame.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(1), NOMBRE_PLANTILLA, { reemplazar: false });
    await page.waitForTimeout(2000);
    await frame.locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();
    await frame.locator('span').filter({ hasText: 'Sí' }).first().click();
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Parametros-Plantillas - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Crear Parámetro - Plantilla - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaParametrosPlantillas(page, testAdminConfig);
    });
});

test.describe('Parametros-Plantillas - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Crear Parámetro - Plantilla - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaParametrosPlantillas(page, hgiAdminConfig);
    });
});
