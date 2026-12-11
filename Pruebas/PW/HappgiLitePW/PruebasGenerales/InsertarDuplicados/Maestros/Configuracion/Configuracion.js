import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_TRANSACCION = '01';
const DESCRIPCION_TRANSACCION = 'pruebaDuplicado';
const CODIGO_CALENDARIO = '01';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TRANSACCIONES');
    await page.locator('#gridTransacciones .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdTransaccion'), CODIGO_TRANSACCION, {
        reemplazar: false
    });

    await escribir(page.locator('#TxtTransaccion_Descripcion .dx-texteditor-input'), DESCRIPCION_TRANSACCION, {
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
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    await page.waitForTimeout(2000);
    /////PRUEBA CALENDARIO
    //Se ingresa al maestro de Calendario

    await cerrarPestana(page);
    await abrirMaestros(page, 'CALENDARIO');
    await page.locator('#gridCalendario .dx-icon.dx-icon-add').first().click(); //Código '2025-72' Error inesperado al agregar la entidad.;

    await escribir(page.locator('#txtIdCalendario'), CODIGO_CALENDARIO, {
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
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro con');

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Duplicados - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Inserción Duplicados - CONFIGURACIÓN - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Duplicados - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Inserción Duplicados - CONFIGURACIÓN - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
