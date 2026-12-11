import { miHappgiNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirMovimiento,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    localizar,
    escribir,
    salirIframe
} from '../../../../../Funciones/HelpersHappgiPW.js';

const FECHA_INICIAL = '2026-01-01';
const CONTRATO = '1';
const DOCUMENTO = '123456';
const CANTIDAD = '1';
const VALOR = '5000';
const SISTEMA = '1';
const OPCION_GENERAL = 'GENERAL';
const HORAS_W = '5';
const ACU = '1';
const OBSERVACION = 'PRUEBA NOVEDAD';
const ID_EMPLEADO = '1000099598';
const CONCEPTO_EMPLEADO = 'Hora extra nocturna';
const CONCEPTO_GENERAL = 'Salario Básico';

const filtroEmpleadoGrid = page => page.locator('#gridNovedades .dx-texteditor-input').nth(2);

async function limpiarYEscribir(page, selector, valor) {
    await localizar(page, selector).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(localizar(page, selector), valor, {
        reemplazar: false
    });
}

async function seleccionarLookup(page, hostSelector, texto) {
    await page.locator(`${hostSelector} .dx-lookup-field`).first().click();
    await filtrarPor(page, texto);
    await seleccionarOpcion(page, texto);
}

async function llenarFormularioNovedad(page, config) {
    await page.locator('#gridNovedades .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(2000);
    await seleccionarLookup(page, '#TxtNovedades_Concepto', CONCEPTO_EMPLEADO);
    await limpiarYEscribir(page, '#txtNovedades_FechaInicial .dx-texteditor-input', FECHA_INICIAL);
    await limpiarYEscribir(page, '#txtNovedades_Contrato .dx-texteditor-input', CONTRATO);
    await limpiarYEscribir(page, '#txtNovedades_Documento .dx-texteditor-input', DOCUMENTO);
    await limpiarYEscribir(page, '#txtNovedades_Cantidad .dx-texteditor-input', CANTIDAD);
    await limpiarYEscribir(page, '#txtNovedades_Valor .dx-texteditor-input', VALOR);
    await limpiarYEscribir(page, '#txtNovedades_Sistema .dx-texteditor-input', SISTEMA);

    await seleccionarLookup(page, '#txtNovedades_Sucursal', OPCION_GENERAL);
    await seleccionarLookup(page, '#txtNovedades_CCosto', OPCION_GENERAL);
    await seleccionarLookup(page, '#txtNovedades_SubCCosto', OPCION_GENERAL);

    await limpiarYEscribir(page, '#txtNovedades_HorasW .dx-texteditor-input', HORAS_W);
    await limpiarYEscribir(page, '#txtNovedades_Acu .dx-texteditor-input', ACU);
    await limpiarYEscribir(page, '#txtNovedades_Observaciones .dx-texteditor-input', OBSERVACION);

    await page
        .locator('#BtnGuardarNovedad span')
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
        .first()
        .click();

    await page.locator('#gridNovedades .dx-icon.dx-icon-refresh').first().click();
}

async function eliminarNovedadSeleccionada(page, config) {
    await filtroEmpleadoGrid(page).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(filtroEmpleadoGrid(page), DOCUMENTO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);
    await page.locator('#gridNovedades .dx-checkbox-icon').nth(1).click();

    await page
        .locator('#btnEliminarSeleccionadosNovedades span')
        .filter({
            hasText: 'Eliminar seleccionados'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'Sí'
        })
        .first()
        .click();
}

async function probarNovedadesEmpleadoXPeriodo(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'NOVEDADES POR EMPLEADO');

    await seleccionarLookup(page, '#TxtNovedades_Empleados', ID_EMPLEADO);
    await llenarFormularioNovedad(page, config);
    await eliminarNovedadSeleccionada(page, config);

    await salirIframe(page);
    await cerrarSesion(page);
}

async function probarNovedadesEmpleadoGeneral(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'NOVEDADES POR EMPLEADO');
    await page
        .locator('#RBNovedadesTipo div')
        .filter({
            hasText: 'General'
        })
        .nth(2)
        .click();
    await seleccionarLookup(page, '#TxtNovedades_Empleados', ID_EMPLEADO);
    await llenarFormularioNovedad(page, config);
    await eliminarNovedadSeleccionada(page, config);

    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Movimientos Novedades Happgi Nomina - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('MiHappgi - Prueba Novedades Empleado x Periodo', async ({ page }) => {
        await probarNovedadesEmpleadoXPeriodo(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });

    test('MiHappgi - Prueba Novedades Empleado General', async ({ page }) => {
        await probarNovedadesEmpleadoGeneral(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Movimientos Novedades Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('TestHappgiLite - Prueba Novedades Empleado x Periodo', async ({ page }) => {
        await probarNovedadesEmpleadoXPeriodo(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });

    test('TestHappgiLite - Prueba Novedades Empleado General', async ({ page }) => {
        await probarNovedadesEmpleadoGeneral(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
