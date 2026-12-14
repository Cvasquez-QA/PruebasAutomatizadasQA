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
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


/**
 * Contable > Herramientas > Archivos (test.happgi.com, empresa 8902, AutContable). Portada de AdministrativoPlus
 * el 14-dic-2026. En Contable la lista de tablas trae Terceros y PlanContable (no Productos), así que la prueba de
 * Productos se cambió por Plan de Cuentas (archivo NIIF, la empresa 8902 está en modo NIIF; cuenta 1106).
 * Hallazgos del 14-dic-2026: el grid de Terceros muestra "System.Web.Http.HttpError" y el de Plan de Cuentas
 * "Método no encontrado ...ConsultaInactivos()", así que la validación posterior a la importación falla
 * mientras el ERP tenga esos errores. El filtro del grid del plan (columna Cuenta) no se pudo revisar en vivo por ese error.
 */
const TABLA_TERCEROS = 'Terceros';
const TABLA_PLAN = 'PlanContable';
const ARCHIVO_TERCEROS = '_uploads_\\PruebaEstructuraTerceros.xls';
const ARCHIVO_TERCEROS_ACTUALIZADO = '_uploads_\\PruebaEstructuraTercerosActualizado.xls';
const TERCERO_CODIGO_1 = '112233';
const TERCERO_CODIGO_2 = '123123';
const ARCHIVO_PLAN = '_uploads_\\PruebaEstructuraPlandeCuentasNIIF.xls';
const ARCHIVO_PLAN_ACTUALIZADO = '_uploads_\\PruebaEstructuraPlandeCuentasNIIFActualizado.xls';
const CUENTA = '1106';
const CUENTA_DESCRIPCION_ACTUALIZADA = 'PruebaPlanCuentaNIIFActualizado';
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

async function validarCuenta(page, texto) {
    await abrirMaestros(page, 'Plan de Cuentas');
    await escribir(page.locator('#gridPlanContable .dx-texteditor-input').first(), CUENTA);
    await page.waitForTimeout(3000);
    await expect(
        page.locator('#gridPlanContable tr.dx-data-row').filter({ hasText: CUENTA }).filter({ hasText: texto }).first(),
        `No se encuentra la cuenta importada ${CUENTA} (${texto})`
    ).toBeAttached({ timeout: 15000 });
}

async function ejecutarPruebaPlanCuentas(page, config, ingresar) {
    await ingresar(page, config);

    await importarArchivo(page, TABLA_PLAN, ARCHIVO_PLAN);
    await cerrarPestana(page);
    await validarCuenta(page, CUENTA);
    await cerrarPestana(page);

    await importarArchivo(page, TABLA_PLAN, ARCHIVO_PLAN_ACTUALIZADO, true);
    await cerrarPestana(page);
    await validarCuenta(page, CUENTA_DESCRIPCION_ACTUALIZADA);
    await eliminarRegistroDesdeGrid(page, '#gridPlanContable');
    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Archivos - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
    });

    test('Prueba Archivos Terceros - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTerceros(page, testHappgiContableConfig, ingresarAplicacion);
    });

    test('Prueba Archivos Plan de Cuentas - Test Happgi', async ({ page }) => {
        await ejecutarPruebaPlanCuentas(page, testHappgiContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Archivos - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Archivos Terceros - MiHappgi', async t => {
    //     await ejecutarPruebaTerceros(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
