import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    seleccionarOpcion,
    rutaArchivo,
    esVisible,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TABLA = 'Actividad Eco';
const ARCHIVO_IMPORTAR = '..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\TblActividadEco_ArchivoInterfaz_PRUEBA.xlsx';
const ARCHIVO_ACTUALIZAR = '..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\TblActividadEco_ArchivoInterfaz_UPDATE_PRUEBA.xlsx';
const GRID = '#PnlGridActividadesEconomicas';
const CODIGO_1 = '102030';
const CODIGO_2 = '112233';
const CODIGO_3 = '112033';
const DESC_1 = 'Prueba0Nuevo';
const DESC_2 = 'Prueba1Nuevo';
const DESC_3 = 'Prueba2Nuevo';
const MENSAJE_DESCARGA = 'El archivo que se descargó contiene el resultado d';

const buscador = page => page.locator(`${GRID} .dx-texteditor-input`);
const btnEliminarFila = page => page.locator('[data-tooltip="Eliminar"] .erp-grid-action-glyph');
const btnConfirmarEliminar = page => page.locator('button').filter({ hasText: 'Eliminar' });
const tabActividadesEco = page => page.locator('.erp-tab-title span').filter({ hasText: 'Actividades Eco' });

async function seleccionarTablaActividadEco(page) {
    await page.locator('#txtTabla .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TABLA);
}

async function importarActividadEco(page, archivo, actualizar = false) {
    await abrirHerramientas360(page, 'Archivos');
    await seleccionarTablaActividadEco(page);

    if (actualizar) {
        await page.locator('#TxtArchivos_Actualizar .dx-checkbox-icon').first().click();
    } else {
        await page.locator('#BtnDescargar_Estructura .dx-icon.dx-icon-download').first().click();
    }

    await page.locator('#LinkExaminarArchivos').first().click();
    await page.locator('#InputImportarRuta').first().setInputFiles(rutaArchivo(archivo));
    await page.locator('#BtnArchivos_Generar span, #BtnArchivos_Generar div').filter({ hasText: 'Generar' }).first().click();

    if (!actualizar) {
        await expect(page.locator('span').filter({ hasText: 'Resultado de la importación' }).first()).toBeVisible();
        await page.locator('#BtnDescargarLogArchivos span').filter({ hasText: 'Descargar archivo' }).first().click();
        await expect(page.locator('[class^="swal2-popup swal2-modal erp-swal-hgi360 erp-swal-h"] div').filter({ hasText: MENSAJE_DESCARGA }).first()).toBeVisible();
        await page.locator('button').filter({ hasText: 'Confirmar' }).first().click();
    }

    await page.locator('#BtnAceptarPopupArchivos span, #BtnAceptarPopupArchivos div').filter({ hasText: 'Aceptar' }).first().click();
}

async function buscarYValidar(page, texto) {
    const limpiar = page.locator(`${GRID} .dx-icon.dx-icon-clear`);
    if (await esVisible(limpiar)) {
        await limpiar.first().click();
    }
    await escribir(buscador(page), texto);
    await expect(page.locator('td').filter({ hasText: texto }).first(), `No se encontró ${texto} en Actividades Eco`).toBeVisible();
}

async function eliminarRegistroVisible(page) {
    await btnEliminarFila(page).first().click();
    await btnConfirmarEliminar(page).first().click();
    await page.waitForTimeout(3000);
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);

    await importarActividadEco(page, ARCHIVO_IMPORTAR);
    await cerrarPestana360(page);

    await abrirMaestros360(page, 'Actividades Eco', 'terceros');
    await buscarYValidar(page, CODIGO_1);
    await buscarYValidar(page, CODIGO_2);
    await buscarYValidar(page, CODIGO_3);

    await importarActividadEco(page, ARCHIVO_ACTUALIZAR, true);
    await tabActividadesEco(page).first().click();
    await page.locator('#BtnRefreshActividadesEconomicas .dx-icon.dx-icon-refresh').first().click();

    await buscarYValidar(page, CODIGO_1);
    await expect(page.locator('td').filter({ hasText: DESC_1 }).first(), `No se actualizó ${CODIGO_1} a ${DESC_1}`).toBeVisible();
    await eliminarRegistroVisible(page);

    await buscarYValidar(page, CODIGO_2);
    await expect(page.locator('td').filter({ hasText: DESC_2 }).first(), `No se actualizó ${CODIGO_2} a ${DESC_2}`).toBeVisible();
    await eliminarRegistroVisible(page);

    await buscarYValidar(page, CODIGO_3);
    await expect(page.locator('td').filter({ hasText: DESC_3 }).first(), `No se actualizó ${CODIGO_3} a ${DESC_3}`).toBeVisible();
    await eliminarRegistroVisible(page);

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Archivos Actividades Eco - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Archivos Actividades Eco - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testAdmin8901Config, ingresarAplicacion);
    });
});

// Producción (hgi360.com) deshabilitada en HGI360 Standard, igual que en la versión TestCafe:
// test.describe('Prueba Archivos Actividades Eco - Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//
//     test('Prueba Archivos Actividades Eco - Hgi360 Admin', async ({ page }) => {
//         await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
//     });
// });
