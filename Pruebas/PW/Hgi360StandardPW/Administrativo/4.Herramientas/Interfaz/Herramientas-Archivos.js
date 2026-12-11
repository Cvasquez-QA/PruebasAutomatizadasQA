import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    seleccionarOpcion,
    rutaArchivo,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TABLA_TERCEROS = 'Terceros';
const TABLA_PRODUCTOS = 'Productos';
const ARCHIVO_TERCEROS = '..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\PruebaEstructuraTerceros.xls';
const ARCHIVO_TERCEROS_ACTUALIZADO = '..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\PruebaEstructuraTercerosActualizado.xls';
const TERCERO_CODIGO_1 = '112233';
const TERCERO_CODIGO_2 = '123123';
const ARCHIVO_PRODUCTOS = '..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\PruebaEstructuraArchivoPlanoProductos.xls';
const ARCHIVO_PRODUCTOS_ACTUALIZADO = '..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\PruebaEstructuraArchivoPlanoProductosActualizado.xls';
const PRODUCTO_CODIGO = '131211';
const MENSAJE_IMPORTACION = 'El archivo que se descargó contiene el resultado de la importación.';

const filtroTerceros = page => page.locator('#gridTerceros .dx-texteditor-input').nth(1);
const btnAceptar = page => page.locator('button').filter({ hasText: 'Aceptar' });
const iconoExito = page => page.locator('[class^="swal2-icon swal2-success swal2-animate-success-ico"]');

async function importarArchivo(page, tabla, archivo, actualizar = false) {
    await abrirHerramientas360(page, 'Archivos');
    await page.locator('#txtTabla .dx-texteditor-input').first().click();
    await seleccionarOpcion(page, tabla);

    if (actualizar) {
        await page.locator('#TxtArchivos_Actualizar .dx-checkbox-icon').first().click();
    }

    await page.locator('#BtnRuta1 span').filter({ hasText: 'Elija archivo excel' }).first().click();
    await page.locator('#BtnRuta1 .dx-fileuploader-input').first().setInputFiles(rutaArchivo(archivo));
    await page.locator('#BtnArchivos_Generar span').filter({ hasText: 'Generar' }).first().click();
    await expect(iconoExito(page).first(), actualizar
            ? 'Ocurrió un error en el procesamiento del archivo plano para la actualizacion'
            : 'Ocurrió un error en el procesamiento del archivo plano').toBeAttached();
    await btnAceptar(page).first().click();
    await expect(page.locator('#swal2-content').first(), actualizar
                ? 'Ocurrió un error en la descarga del reporte de la actualizacion'
                : 'Ocurrió un error en la descarga del reporte').toHaveText(MENSAJE_IMPORTACION);
    await btnAceptar(page).first().click();
}

async function filtrarYValidarTercero(page, codigo) {
    await filtroTerceros(page).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(filtroTerceros(page), codigo, { reemplazar: false });
    await page.waitForTimeout(3000);
    await expect(page.locator('#gridTerceros td').filter({ hasText: codigo }).first(), `No se encuentra el registro importado ${codigo}`).toBeAttached();
}

async function ejecutarPruebaTerceros(page, config, ingresar) {
    await ingresar(page, config);

    await importarArchivo(page, TABLA_TERCEROS, ARCHIVO_TERCEROS);
    await cerrarPestana360(page);

    await abrirMaestros360(page, 'Terceros');
    await filtrarYValidarTercero(page, TERCERO_CODIGO_1);
    await filtrarYValidarTercero(page, TERCERO_CODIGO_2);
    await cerrarPestana360(page);

    await importarArchivo(page, TABLA_TERCEROS, ARCHIVO_TERCEROS_ACTUALIZADO, true);
    await cerrarPestana360(page);

    await abrirMaestros360(page, 'Terceros');
    await filtrarYValidarTercero(page, TERCERO_CODIGO_1);
    await eliminarRegistroDesdeGrid(page, '#gridTerceros');
    await page.waitForTimeout(3000);
    await filtrarYValidarTercero(page, TERCERO_CODIGO_2);
    await eliminarRegistroDesdeGrid(page, '#gridTerceros');
    await page.waitForTimeout(2000);

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

async function ejecutarPruebaProductos(page, config, ingresar) {
    await ingresar(page, config);

    await importarArchivo(page, TABLA_PRODUCTOS, ARCHIVO_PRODUCTOS);
    await cerrarPestana360(page);

    await abrirMaestros360(page, 'Productos');
    await escribir(page.locator('#gridProductos .dx-texteditor-input'), PRODUCTO_CODIGO, { reemplazar: false });
    await page.waitForTimeout(3000);
    await expect(page.locator('#gridProductos td').filter({ hasText: PRODUCTO_CODIGO }).first(), 'No se encuentra el registro importado').toBeAttached();
    await cerrarPestana360(page);

    await importarArchivo(page, TABLA_PRODUCTOS, ARCHIVO_PRODUCTOS_ACTUALIZADO, true);
    await cerrarPestana360(page);

    await abrirMaestros360(page, 'Productos');
    await escribir(page.locator('#gridProductos .dx-texteditor-input'), PRODUCTO_CODIGO, { reemplazar: false });
    await page.waitForTimeout(3000);
    await expect(page.locator('#gridProductos td').filter({ hasText: PRODUCTO_CODIGO }).first(), 'No se encuentra el registro importado').toBeAttached();

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Archivos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Archivos Terceros - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPruebaTerceros(page, testAdmin8901Config, ingresarAplicacion);
    });

    test('Prueba Archivos Productos - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPruebaProductos(page, testAdmin8901Config, ingresarAplicacion);
    });
});

// Producción (hgi360.com) deshabilitada en HGI360 Standard, igual que en la versión TestCafe:
// test.describe('Prueba Archivos - Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//
//     test('Prueba Archivos Terceros - Hgi360 Admin', async ({ page }) => {
//         await ejecutarPruebaTerceros(page, hgiAdminConfig, ingresarAplicacion);
//     });
//
//     test('Prueba Archivos Productos - Hgi360 Admin', async ({ page }) => {
//         await ejecutarPruebaProductos(page, hgiAdminConfig, ingresarAplicacion);
//     });
// });
