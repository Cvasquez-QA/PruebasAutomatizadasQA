import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosConfiguraci(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TRANSACCIONES');
    await page.locator('#gridTransacciones .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdTransaccion'), '01', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtTransaccion_Descripcion .dx-texteditor-input'), 'pruebaDuplicado', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTransaccion span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    let mensaje = page.locator('#swal2-content').first().innerText();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro con');

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await abrirMaestros(page, 'CALENDARIO');
    await page.locator('#gridCalendario .dx-icon.dx-icon-add').first().click(); //Código '2025-72' Error inesperado al agregar la entidad.

    await escribir(page.locator('#txtIdCalendario'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(200);
    await page.locator('#txtCalendario_FechaInicial .dx-texteditor-input').first().click();
    await page.keyboard.press('2');
    await page.keyboard.press('0');
    await page.keyboard.press('2');
    await page.keyboard.press('5');
    await page.keyboard.press('0');
    await page.keyboard.press('1');
    await page.keyboard.press('0');
    await page.keyboard.press('1');
    await page.locator('#txtCalendario_FechaFinal .dx-texteditor-input').first().dblclick();
    await page.keyboard.press('2');
    await page.keyboard.press('0');
    await page.keyboard.press('2');
    await page.keyboard.press('5');
    await page.keyboard.press('0');
    await page.keyboard.press('1');
    await page.keyboard.press('3');
    await page.keyboard.press('1');

    await page
        .locator('#BtnGuardarCalendario div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(1000);

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro con');

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - CONFIGURACIÓN - Test Happgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosConfiguraci(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - CONFIGURACIÓN - MiHappgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosConfiguraci(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
