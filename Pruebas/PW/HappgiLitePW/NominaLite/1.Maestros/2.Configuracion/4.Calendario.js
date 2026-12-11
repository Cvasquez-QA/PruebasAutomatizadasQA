import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
//En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan
import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const CODIGO_CALENDARIO = '72';
const ANIO = '2025';
const FECHA_INICIAL = '2025-01-01';
const FECHA_FINAL = '2025-01-31';
const FESTIVOS = '2';
const FESTIVOS_EDITADOS = '4';
const DIAS = '30';
const HORAS = '24';
const HORAS_EDITADAS = '36';
const MES = '01';
const NUMERO_PERIODO = '01';
const DESCRIPCION = 'enero';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CALENDARIO');

    await eliminarRegistroSiExiste(page, '#gridCalendarioNom', CODIGO_CALENDARIO);

    await page.locator('#gridCalendarioNom .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIdCalendarioNom'), CODIGO_CALENDARIO, {
        reemplazar: false
    });

    await page.locator('#txtCalendarioNom_A�os .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCalendarioNom_Anyo .dx-texteditor-input'), ANIO, {
        reemplazar: false
    });

    await page.locator('#txtCalendarioNom_FechaInicial .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCalendarioNom_FechaInicial .dx-texteditor-input'), FECHA_INICIAL, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCalendarioNom_Festivos .dx-texteditor-input'), FESTIVOS, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCalendarioNom_FechaFinal .dx-texteditor-input'), FECHA_FINAL, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCalendarioNom_Dias .dx-texteditor-input'), DIAS, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCalendarioNom_Horas .dx-texteditor-input'), HORAS, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCalendarioNom_Mes .dx-texteditor-input'), MES, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCalendarioNom_Numero .dx-texteditor-input'), NUMERO_PERIODO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCalendarioNom_Descipcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtCalendarioNom_NovedadesPeriodo .dx-checkbox-icon').first().click();
    await page.locator('#BtnGuardarCalendarioNom .dx-icon.dx-icon-save').first().click();

    await page
        .locator('#BtnGuardarCalendarioNom span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await escribir(page.locator('#gridCalendarioNom .dx-texteditor-input'), CODIGO_CALENDARIO, {
        reemplazar: false
    });

    await page
        .locator('#gridCalendarioNom [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtCalendarioNom_Festivos .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCalendarioNom_Festivos .dx-texteditor-input'), FESTIVOS_EDITADOS, {
        reemplazar: false
    });

    await page.locator('#txtCalendarioNom_Horas .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCalendarioNom_Horas .dx-texteditor-input'), HORAS_EDITADAS, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarCalendarioNom div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    //Se elimina el CalendarioNom
    await eliminarRegistroDesdeGrid(page, '#gridCalendarioNom');
    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Calendario Nom Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Calendario Nom - Mi Happgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Calendario Nom Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Calendario Nom - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
