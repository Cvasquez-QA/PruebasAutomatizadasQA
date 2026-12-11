import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    abrirMaestros360,
    aceptarValidacionesSiExisten,
    confirmarProceso,
    cerrarSesion360,
    cerrarPestana360,
    nuevoRegistroGrid360,
    buscarEnGrid360,
    filaGrid360,
    accionFilaGrid360,
    eliminarFilaSiExiste360,
    escribirFecha360,
    textoExacto,
    esVisible,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// mi.hgi360.com (React):
//  - grid [data-testid="gridCalendario"] (columnas Año | Periodo | Fecha inicial | Fecha fin | Festivos)
//  - el antiguo #txtIdCalendario ahora es #txtCalendario_Periodo (el Año viene con el año actual)
//  - las fechas se escriben en formato yyyy-MM-dd
const GRID = 'gridCalendario';
const PERIODO = '81';
const FECHA_INICIAL = '2026-02-03';
const FECHA_FINAL = '2026-02-03';

const campoPeriodo = page => page.locator('#txtCalendario_Periodo .dx-texteditor-input, #txtIdCalendario').filter({ visible: true });
const btnGuardar = page => page.locator('#BtnGuardarCalendario_btn, #BtnGuardarCalendario').filter({ visible: true }).nth(0);
const avisoGuardado = page => page.locator('.swal2-container.swal2-center.swal2-backdrop-show div').filter({ hasText: 'Registro guardado' });
const diaCalendario = page => page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-calendar-cell').filter({ hasText: textoExacto('4') });

async function guardar(page) {
    await btnGuardar(page).first().click();
    // El aviso "Registro guardado" lo responde la prueba (Sí + festivo). El resto de confirmaciones se aceptan aquí.
    if (await esVisible(avisoGuardado(page), 8000)) {
        return;
    }
    await confirmarProceso(page);
    await aceptarValidacionesSiExisten(page);
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros360(page, 'Calendario');
    await eliminarFilaSiExiste360(page, GRID, PERIODO);

    // Crear
    await nuevoRegistroGrid360(page, GRID);
    await escribir(campoPeriodo(page), PERIODO);
    await escribirFecha360(page, '#txtCalendario_FechaInicial', FECHA_INICIAL);
    await escribirFecha360(page, '#txtCalendario_FechaFinal', FECHA_FINAL);
    await guardar(page);
    if (await esVisible(avisoGuardado(page))) {
        // Sí: page.locator('button').filter({ hasText: 'Sí' }) / .swal2-confirm.erp-swal-btn-primary
        // No: page.locator('button').filter({ hasText: 'No' }) / .swal2-cancel.erp-swal-btn-cancel
        await page.locator('button').filter({ hasText: 'Sí' }).first().click();
        await page.locator('#gridFestivos .dx-icon.dx-icon-edit-button-addrow').first().click();
        await page.locator('.dx-dropdowneditor-icon').nth(5).click();
        await diaCalendario(page).first().click();
        await page.locator('.erp-form-btn-save').first().click();
        await page.locator('#BtnCancelarCalendario_btn span').filter({ hasText: 'Cerrar' }).first().click();
    }
    await buscarEnGrid360(page, GRID, PERIODO);
    await expect(filaGrid360(page, GRID, PERIODO).first(), `No se encontró el periodo ${PERIODO} creado en el calendario`).toBeAttached({ timeout: 15000 });

    // Editar (festivos)
    await accionFilaGrid360(page, GRID, PERIODO, 'Editar');
    await page.locator('#BtnCancelarCalendario_btn span').filter({ hasText: 'Cerrar' }).first().click();

    // Eliminar
    await eliminarFilaSiExiste360(page, GRID, PERIODO);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Calendario - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Calendario Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});
/*
test.describe('Prueba Calendario - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Calendario Hgi360 CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
*/
