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

const CONCEPTO_PERIODO = 'Hora extra nocturna';
const CONCEPTO_GENERAL = 'Salario Básico';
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

const filtroEmpleadoGrid = page => page.locator('#gridNovedadesConceptos .dx-texteditor-input');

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
    await page.locator('#gridNovedadesConceptos .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#TxtNovedadesConceptos_Empleado .dx-lookup-field').first().click();
    await filtrarPor(page, ID_EMPLEADO);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, ID_EMPLEADO);
    await limpiarYEscribir(page, '#txtNovedades_Conceptos_FechaInicial .dx-texteditor-input', FECHA_INICIAL);
    await limpiarYEscribir(page, '#txtNovedades_Conceptos_Contrato .dx-texteditor-input', CONTRATO);
    await limpiarYEscribir(page, '#txtNovedades_Conceptos_Documento .dx-texteditor-input', DOCUMENTO);
    await limpiarYEscribir(page, '#txtNovedades_Conceptos_Cantidad .dx-texteditor-input', CANTIDAD);
    await limpiarYEscribir(page, '#txtNovedades_Conceptos_Valor .dx-texteditor-input', VALOR);
    await limpiarYEscribir(page, '#txtNovedades_Conceptos_Sistema .dx-texteditor-input', SISTEMA);

    await seleccionarLookup(page, '#txtNovedades_Conceptos_Sucursal', OPCION_GENERAL);
    await seleccionarLookup(page, '#txtNovedades_Conceptos_CCosto', OPCION_GENERAL);
    await seleccionarLookup(page, '#txtNovedades_Conceptos_SubCCosto', OPCION_GENERAL);

    await limpiarYEscribir(page, '#txtNovedades_Conceptos_HorasW .dx-texteditor-input', HORAS_W);
    await limpiarYEscribir(page, '#txtNovedades_Conceptos_Acu .dx-texteditor-input', ACU);
    await limpiarYEscribir(page, '#txtNovedades_Conceptos_Observaciones .dx-texteditor-input', OBSERVACION);

    await page
        .locator('#BtnGuardarNovedadConcepto span')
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

    await page.locator('#gridNovedadesConceptos .dx-icon.dx-icon-refresh').first().click();
}

async function eliminarNovedadSeleccionada(page, config) {
    await filtroEmpleadoGrid(page).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(filtroEmpleadoGrid(page), ID_EMPLEADO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);
    await page.locator('#gridNovedadesConceptos .dx-checkbox-icon').nth(1).click();

    await page
        .locator('#btnEliminarSeleccionadosNovedadesConceptos span')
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

async function probarNovedadesConceptoXPeriodo(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'NOVEDADES POR CONCEPTO');

    await seleccionarLookup(page, '#TxtNovedadesC_Conceptos', CONCEPTO_PERIODO);
    await llenarFormularioNovedad(page, config);
    await eliminarNovedadSeleccionada(page, config);

    await salirIframe(page);
    await cerrarSesion(page);
}

async function probarNovedadesConceptoGeneral(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'NOVEDADES POR CONCEPTO');

    await page
        .locator('#RBNovedadesConceptosTipo div')
        .filter({
            hasText: 'General'
        })
        .first()
        .click();
    await seleccionarLookup(page, '#TxtNovedadesC_Conceptos', CONCEPTO_GENERAL);
    await llenarFormularioNovedad(page, config);
    await eliminarNovedadSeleccionada(page, config);

    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Movimientos Novedades Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Novedades Concepto x Periodo', async ({ page }) => {
        await probarNovedadesConceptoXPeriodo(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });

    test('Mi Happgi - Prueba Novedades x Concepto General', async ({ page }) => {
        await probarNovedadesConceptoGeneral(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Movimientos Novedades Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Novedades Concepto x Periodo', async ({ page }) => {
        await probarNovedadesConceptoXPeriodo(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });

    test('Test HappgiLite - Prueba Novedades x Concepto General', async ({ page }) => {
        await probarNovedadesConceptoGeneral(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
