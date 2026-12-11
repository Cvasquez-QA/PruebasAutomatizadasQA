import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    escribir,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const CODIGO_TURNO = '886';
const DESCRIPCION_TURNO = 'Prueba Turno';
const HORA_INICIAL = '07:30';
const HORA_FINAL = '17:00';
const HORA_FINAL_EDITADA = '16:00';
const HORAS_BASE = '45';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TURNOS');
    await eliminarRegistroSiExiste(page, '#gridTurnos', CODIGO_TURNO);
    await page.locator('#gridTurnos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtTurno_Idfoco'), CODIGO_TURNO, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtTurno_Descripcion .dx-texteditor-input'), DESCRIPCION_TURNO, {
        reemplazar: false
    });

    await page.locator('#txtTurno_HoraInicial .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '07', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, HORA_INICIAL);
    await page.locator('#txtTurno_HoraFinal .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '17', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, HORA_FINAL);

    await escribir(page.locator('#txtTurno_HorasBase .dx-texteditor-input'), HORAS_BASE, {
        reemplazar: false
    });

    await expect(
        page.locator('#txtTurno_TrabajaFestivos .dx-checkbox-icon').first(),
        'Se está mostrando el campo de hgi360'
    ).toBeHidden();

    await expect(
        page.locator('#txtTurno_CompensaFestivos .dx-checkbox-icon').first(),
        'Se está mostrando el campo de hgi360'
    ).toBeHidden();

    await expect(
        page.locator('#txtTurno_BaseFactura .dx-checkbox-icon').first(),
        'Se está mostrando el campo de hgi360'
    ).toBeHidden();

    await expect(
        page.locator('#txtTurno_Descanso .dx-checkbox-icon').first(),
        'Se está mostrando el campo de hgi360'
    ).toBeHidden();

    await page
        .locator('#BtnGuardarTurnos span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridTurnos td')
            .filter({
                hasText: CODIGO_TURNO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridTurnos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtTurno_HoraFinal .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '16', {
        reemplazar: false
    });

    await seleccionarOpcion(page, HORA_FINAL_EDITADA);

    await page
        .locator('#BtnGuardarTurnos span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await eliminarRegistroDesdeGrid(page, '#gridTurnos');
    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Turnos Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Turnos Happgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Turnos Happgi Nomina - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Turnos Happgi - MiHappgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});
