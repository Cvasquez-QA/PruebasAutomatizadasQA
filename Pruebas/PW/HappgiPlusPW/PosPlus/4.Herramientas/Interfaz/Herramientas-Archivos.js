import {
    test,
    expect,
    abrirHerramientas,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    rutaArchivo,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TABLA_TERCEROS = 'Terceros';
const TABLA_PRODUCTOS = 'Productos';
const ARCHIVO_TERCEROS = '_uploads_\\PruebaEstructuraTerceros.xls';
const ARCHIVO_TERCEROS_ACTUALIZADO = '_uploads_\\PruebaEstructuraTercerosActualizado.xls';
const TERCERO_CODIGO_1 = '112233';
const TERCERO_CODIGO_2 = '123123';
const ARCHIVO_PRODUCTOS = '_uploads_\\PruebaEstructuraArchivoPlanoProductos.xls';
const ARCHIVO_PRODUCTOS_ACTUALIZADO = '_uploads_\\PruebaEstructuraArchivoPlanoProductosActualizado.xls';
const PRODUCTO_CODIGO = '131211';
const MENSAJE_IMPORTACION = 'El archivo que se descargó contiene el resultado de la importación.';

const filtroTerceros = page => page.locator('#gridTerceros .dx-texteditor-input').nth(1);
const btnAceptar = page =>
    page.locator('button').filter({
        hasText: 'Aceptar'
    });
const iconoExito = page => page.locator('[class^="swal2-icon swal2-success swal2-animate-success-ico"]');

async function importarArchivo(page, tabla, archivo, actualizar = false) {
    await abrirHerramientas(page, 'ARCHIVOS');
    await page.locator('#txtTabla .dx-texteditor-input').first().click();
    await seleccionarOpcion(page, tabla);

    if (actualizar) {
        await page.locator('#TxtArchivos_Actualizar .dx-checkbox-icon').first().click();
    }

    await page
        .locator('#BtnRuta1 span')
        .filter({
            hasText: 'Elija archivo excel'
        })
        .first()
        .click();

    await page
        .locator('#BtnRuta1 .dx-fileuploader-input')
        .first()
        .setInputFiles([rutaArchivo(archivo)]);

    await page
        .locator('#BtnArchivos_Generar span')
        .filter({
            hasText: 'Generar'
        })
        .first()
        .click();

    await expect(
        iconoExito(page).first(),
        actualizar
            ? 'Ocurrió un error en el procesamiento del archivo plano para la actualizacion'
            : 'Ocurrió un error en el procesamiento del archivo plano'
    ).toBeAttached();

    await btnAceptar(page).first().click();

    await expect(
        page.locator('#swal2-content').first(),
        actualizar
            ? 'Ocurrió un error en la descarga del reporte de la actualizacion'
            : 'Ocurrió un error en la descarga del reporte'
    ).toHaveText(MENSAJE_IMPORTACION);

    await btnAceptar(page).first().click();
}

async function filtrarYValidarTercero(page, codigo) {
    await filtroTerceros(page).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(filtroTerceros(page), codigo, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridTerceros td')
            .filter({
                hasText: codigo
            })
            .first(),
        `No se encuentra el registro importado ${codigo}`
    ).toBeAttached();
}

async function ejecutarPruebaTerceros(page, config, ingresar) {
    await ingresar(page, config);

    await importarArchivo(page, TABLA_TERCEROS, ARCHIVO_TERCEROS);
    await cerrarPestana(page);

    await abrirMaestros(page, 'TERCEROS');
    await filtrarYValidarTercero(page, TERCERO_CODIGO_1);
    await filtrarYValidarTercero(page, TERCERO_CODIGO_2);
    await cerrarPestana(page);

    await importarArchivo(page, TABLA_TERCEROS, ARCHIVO_TERCEROS_ACTUALIZADO, true);
    await cerrarPestana(page);

    await abrirMaestros(page, 'TERCEROS');
    await filtrarYValidarTercero(page, TERCERO_CODIGO_1);
    await eliminarRegistroDesdeGrid(page, '#gridTerceros');
    await page.waitForTimeout(3000);
    await filtrarYValidarTercero(page, TERCERO_CODIGO_2);
    await eliminarRegistroDesdeGrid(page, '#gridTerceros');
    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await cerrarSesion(page);
}

async function ejecutarPruebaProductos(page, config, ingresar) {
    await ingresar(page, config);

    await importarArchivo(page, TABLA_PRODUCTOS, ARCHIVO_PRODUCTOS);
    await cerrarPestana(page);

    await abrirMaestros(page, 'PRODUCTOS');

    await escribir(page.locator('#gridProductos .dx-texteditor-input'), PRODUCTO_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridProductos td')
            .filter({
                hasText: PRODUCTO_CODIGO
            })
            .first(),
        'No se encuentra el registro importado'
    ).toBeAttached();

    await cerrarPestana(page);

    await importarArchivo(page, TABLA_PRODUCTOS, ARCHIVO_PRODUCTOS_ACTUALIZADO, true);
    await cerrarPestana(page);

    await abrirMaestros(page, 'PRODUCTOS');

    await escribir(page.locator('#gridProductos .dx-texteditor-input'), PRODUCTO_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridProductos td')
            .filter({
                hasText: PRODUCTO_CODIGO
            })
            .first(),
        'No se encuentra el registro importado'
    ).toBeAttached();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Archivos - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Archivos Terceros - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTerceros(page, testHappgiPosConfig, ingresarAplicacion);
    });

    test('Prueba Archivos Productos - Test Happgi', async ({ page }) => {
        await ejecutarPruebaProductos(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Archivos - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Archivos Terceros - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTerceros(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });

    test('Prueba Archivos Productos - MiHappgi', async ({ page }) => {
        await ejecutarPruebaProductos(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
