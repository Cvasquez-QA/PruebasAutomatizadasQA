import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    abrirHerramientas360,
    buscarEnGrid360,
    filaGrid360,
    eliminarFilaGrid360,
    eliminarFilaSiExiste360,
    elegirEnLookup360,
    existe,
    rutaArchivo
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../../../../../Funciones/MenuMaestros360PW.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Herramientas > Archivos (test.hgi360.com, AutContable): carga y actualización de Terceros y Plan de Cuentas
// con los mismos archivos de ContableHgi360Legacy. La tabla Productos no existe en el módulo Contable.
const RUTA_UPLOADS = '..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\';

const TERCEROS = {
    tabla: 'Terceros',
    archivo: `${RUTA_UPLOADS}PruebaEstructuraTerceros.xls`,
    archivoActualizado: `${RUTA_UPLOADS}PruebaEstructuraTercerosActualizado.xls`,
    grid: 'gridTerceros',
    codigos: ['112233', '123123']
};

const PLAN = {
    tabla: 'PlanContable',
    grid: 'gridPlanContable',
    cuenta: '1106',
    PCGA: {
        archivo: `${RUTA_UPLOADS}PruebaEstructuraPlandeCuentasPCGA.xls`,
        archivoActualizado: `${RUTA_UPLOADS}PruebaEstructuraPlandeCuentasPCGAActualizado.xls`,
        descripcion: 'PruebaPlanCuentasPCGANuevo'
    },
    NIIF: {
        archivo: `${RUTA_UPLOADS}PruebaEstructuraPlandeCuentasNIIF.xls`,
        archivoActualizado: `${RUTA_UPLOADS}PruebaEstructuraPlandeCuentasNIIFActualizado.xls`,
        descripcion: 'PruebaPlanCuentaNIIFActualizado'
    }
};

const popupResultado = page => page.locator('.popup-Archivos-Resumen .adm-movimiento-resumen').filter({ visible: true });
const btnAceptarResultado = page => page.locator('#BtnAceptarPopupArchivos').filter({ visible: true });
const btnCerrarPestanas = page => page.locator('#TabsMenu .dx-icon.dx-icon-close.erp-tab-close').filter({ visible: true });
// Equivale al ClientFunction(() => window.location.reload()) de TestCafe
const recargarPagina = page => page.reload();

async function cerrarPestanas(page) {
    for (let i = 0; i < 5 && await existe(btnCerrarPestanas(page), 1500); i++) {
        await btnCerrarPestanas(page).nth(0).click();
        await page.waitForTimeout(1000);
    }
}

async function leerContador(page, titulo) {
    const tarjeta = popupResultado(page).locator('.adm-movimiento-resumen__card').filter({ hasText: new RegExp(titulo, 'i') });
    if (!await existe(tarjeta)) {
        return 0;
    }
    return parseInt(await tarjeta.locator('.adm-movimiento-resumen__card-valor').first().innerText(), 10) || 0;
}

async function importarArchivo(page, tabla, archivo, actualizar = false) {
    await abrirHerramientas360(page, 'Archivos');
    await elegirEnLookup360(page, '#txtTabla', tabla);
    if (actualizar) {
        await page.locator('#TxtArchivos_Actualizar .dx-checkbox-icon').first().click();
    }
    await page.locator('#LinkExaminarArchivos').first().click();
    await page.locator('#InputImportarRuta').first().setInputFiles(rutaArchivo(archivo));
    await page.locator('#BtnArchivos_Generar').filter({ visible: true }).first().click();

    const etapa = actualizar ? 'actualización' : 'carga';
    await expect(popupResultado(page).first(), `[${tabla}] No apareció el resultado de la ${etapa} de ${archivo}`).toBeAttached({ timeout: 60000 });
    const resumen = (await popupResultado(page).first().innerText()).replace(/\s+/g, ' ').trim();
    const procesados = actualizar ? await leerContador(page, 'Actualizados') : await leerContador(page, 'Ingresados');
    expect(procesados > 0, `[${tabla}] La ${etapa} no ${actualizar ? 'actualizó' : 'ingresó'} registros. Resultado: ${resumen}`).toBeTruthy();
    await btnAceptarResultado(page).first().click();
    await cerrarPestanas(page);
}

async function validarEnMaestro(page, maestro, grid, texto, esperado = texto) {
    await abrirMaestroConfig360(page, testContable8901Config, maestro);
    // El grid conserva los datos de la apertura anterior hasta que se actualiza
    const actualizar = page.locator(`#${grid}`).locator('[aria-label="Actualizar"]').filter({ visible: true });
    if (await existe(actualizar, 10000)) {
        await actualizar.nth(0).click();
        await page.waitForTimeout(2500);
    }
    await buscarEnGrid360(page, grid, texto);
    if (!await esperarFila(page, grid, esperado, 10000)) {
        // El grid puede seguir mostrando los datos guardados en el navegador; al recargar la página se consultan de nuevo
        await cerrarPestanas(page);
        await recargarPagina(page);
        await expect(page.locator('#ErpSidebarModulos').filter({ visible: true }).first(), 'La aplicación no volvió a cargar después de recargar la página').toBeAttached({ timeout: 30000 });
        await abrirMaestroConfig360(page, testContable8901Config, maestro);
        await buscarEnGrid360(page, grid, texto);
    }
    await expect(filaGrid360(page, grid, esperado).first(), `No se encontró "${esperado}" en ${maestro} después de importar el archivo`).toBeAttached({ timeout: 15000 });
}

async function esperarFila(page, grid, texto, ms) {
    const inicio = Date.now();
    while (!await existe(filaGrid360(page, grid, texto)) && Date.now() - inicio < ms) {
        await page.waitForTimeout(500);
    }
    return existe(filaGrid360(page, grid, texto));
}

async function limpiarTerceros(page) {
    await abrirMaestroConfig360(page, testContable8901Config, 'Terceros');
    for (const codigo of TERCEROS.codigos) {
        await eliminarFilaSiExiste360(page, TERCEROS.grid, codigo);
    }
    await cerrarPestanas(page);
}

async function leerModoContable(page) {
    const encabezado = page.locator('span, div').filter({ visible: true }).filter({ hasText: /^\s*Modo:\s*\w+/ });
    await expect(encabezado.first(), 'No se ve el modo contable en el encabezado').toBeAttached({ timeout: 20000 });
    return /Modo:\s*(\w+)/.exec(await encabezado.last().innerText())[1].toUpperCase();
}

test.describe('Herramientas-Archivos Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Archivos - Terceros - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        await limpiarTerceros(page);

        await importarArchivo(page, TERCEROS.tabla, TERCEROS.archivo);
        for (const codigo of TERCEROS.codigos) {
            await validarEnMaestro(page, 'Terceros', TERCEROS.grid, codigo);
            await cerrarPestanas(page);
        }

        await importarArchivo(page, TERCEROS.tabla, TERCEROS.archivoActualizado, true);
        await abrirMaestroConfig360(page, testContable8901Config, 'Terceros');
        for (const codigo of TERCEROS.codigos) {
            await buscarEnGrid360(page, TERCEROS.grid, codigo);
            await eliminarFilaGrid360(page, TERCEROS.grid, codigo);
        }
        await cerrarPestanas(page);
        await cerrarSesion360(page);
    });

    test('Prueba Archivos - PlanContable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        const modo = await leerModoContable(page);
        const datos = modo === 'NIIF' ? PLAN.NIIF : PLAN.PCGA;

        // La cuenta solo se borra si es la de una ejecución anterior; si es una cuenta real la prueba no la toca
        await abrirMaestroConfig360(page, testContable8901Config, 'Plan de Cuentas');
        await buscarEnGrid360(page, PLAN.grid, PLAN.cuenta);
        if (await existe(filaGrid360(page, PLAN.grid, PLAN.cuenta), 8000)) {
            await expect(filaGrid360(page, PLAN.grid, PLAN.cuenta).filter({ hasText: /PruebaPlanCuenta/ }).first(), `La cuenta ${PLAN.cuenta} ya existe en el plan de cuentas y no es de una ejecución anterior`).toBeAttached();
            await eliminarFilaGrid360(page, PLAN.grid, PLAN.cuenta);
        }
        await cerrarPestanas(page);

        await importarArchivo(page, PLAN.tabla, datos.archivo);
        await validarEnMaestro(page, 'Plan de Cuentas', PLAN.grid, PLAN.cuenta);
        await cerrarPestanas(page);

        await importarArchivo(page, PLAN.tabla, datos.archivoActualizado, true);
        await validarEnMaestro(page, 'Plan de Cuentas', PLAN.grid, PLAN.cuenta, datos.descripcion);
        await eliminarFilaGrid360(page, PLAN.grid, PLAN.cuenta);
        await cerrarPestanas(page);
        await cerrarSesion360(page);
    });
});
