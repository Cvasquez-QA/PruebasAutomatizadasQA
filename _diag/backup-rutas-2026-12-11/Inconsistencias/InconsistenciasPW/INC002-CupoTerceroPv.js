import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import {
    accionFilaGrid360,
    buscarEnGrid360,
    castearValorEntero,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    eliminarFilaSiExiste360,
    escribir,
    existe,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../Funciones/MenuMaestros360PW.js';
import { abrirPuntoDeVenta360, elegirTransaccionPV, salirPuntoDeVenta360 } from '../../Funciones/HelpersPos360PW.js';

/**
 * INC02 - Cupo del tercero creado desde el Punto de Venta (test.hgi360.com, POS).
 * Crea el tercero 10101010 con el "+" del lookup de terceros del POS y valida en el maestro
 * de Terceros que quedó con cupo 0. Borra el tercero antes (si quedó de otra corrida) y al final.
 */

const GRID = 'gridTerceros';
const IDENTIFICACION = '10101010';

async function abrirMaestroTerceros(page) {
    await abrirMaestroConfig360(page, testPosWebConfig, 'Terceros', 'terceros');
}

async function crearTerceroDesdePV(page) {
    await abrirPuntoDeVenta360(page);
    await elegirTransaccionPV(page);
    await page.locator('#PuntoDeVenta_Tercero .dx-lookup-field').click();
    await page.locator('#PuntoDeVenta_Tercero_BtnCrear').filter({ visible: true }).click();
    await expect(page.locator('#PuntoDeVenta_CrearTercero_Identificacion'),
        'No abrió la creación de terceros del Punto de Venta').toBeVisible({ timeout: 10000 });
    await escribir(page.locator('#PuntoDeVenta_CrearTercero_Identificacion .dx-texteditor-input'), IDENTIFICACION);
    await page.keyboard.press('Enter');
    const avisoYaExiste = page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: /ya existe un tercero/i });
    await expect(avisoYaExiste, `El tercero ${IDENTIFICACION} ya existe: no se borró antes de la prueba`).toHaveCount(0, { timeout: 3000 });
    await escribir(page.locator('#PuntoDeVenta_CrearTercero_PrimerApellido .dx-texteditor-input'), 'Vasquez');
    await escribir(page.locator('#PuntoDeVenta_CrearTercero_SegundoApellido .dx-texteditor-input'), 'Suarez');
    await escribir(page.locator('#PuntoDeVenta_CrearTercero_PrimerNombre .dx-texteditor-input'), 'CAMILO');
    await escribir(page.locator('#PuntoDeVenta_CrearTercero_SegundoNombre .dx-texteditor-input'), 'PRUEBA');
    await page.locator('#PuntoDeVenta_CrearTercero_DatosExtras .crear-tercero-pos-datos-extras__titulo').click();
    await elegirEnLookup360(page, '#PuntoDeVenta_CrearTercero_TipoPersona', '1 - Natural');
    await page.locator('#PuntoDeVenta_ModalCrearTerceros_BtnAceptar').filter({ visible: true }).click();
    await expect(page.locator('#PuntoDeVenta_ModalCrearTerceros_BtnAceptar').filter({ visible: true }),
        'No se cerró la creación del tercero').toHaveCount(0, { timeout: 15000 });
    await salirPuntoDeVenta360(page);
}

async function cerrarPuntoDeVentaAbierto(page) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar, 1000)) {
        await confirmar.click();
        await page.waitForTimeout(1000);
    }
    const cancelarCreacion = page.locator('#PuntoDeVenta_ModalCrearTerceros_BtnCancelar').filter({ visible: true });
    if (await existe(cancelarCreacion, 1000)) {
        await cancelarCreacion.click();
        await page.waitForTimeout(1000);
    }
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    if (await existe(page.locator('#PuntoDeVenta_BtnSalir').filter({ visible: true }), 1000)) {
        await salirPuntoDeVenta360(page);
    }
}

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC02-CupoTerceroPv', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await abrirMaestroTerceros(page);
        await eliminarFilaSiExiste360(page, GRID, IDENTIFICACION);
        await cerrarPestana360(page);

        try {
            await crearTerceroDesdePV(page);
            await abrirMaestroTerceros(page);
            await buscarEnGrid360(page, GRID, IDENTIFICACION);
            await accionFilaGrid360(page, GRID, IDENTIFICACION, 'Editar');
            await page.locator('#BtnTercero_DatosAdicionales_btn').filter({ visible: true }).click({ timeout: 15000 });
            const cupo = page.locator('#txtHistoriaTercero_CupoTotal');
            await expect(cupo, 'No se ve el cupo del tercero en Datos Adicionales').toBeAttached({ timeout: 15000 });
            const campoCupo = cupo.locator('.dx-texteditor-input');
            const valorCupo = (await existe(campoCupo, 1000))
                ? await campoCupo.inputValue()
                : await cupo.innerText();
            expect(castearValorEntero(valorCupo), `El tercero tiene un cupo distinto de 0,00 (${valorCupo})`).toBe(0);
            await page.keyboard.press('Escape');
            await page.waitForTimeout(800);
            const cerrarTercero = page.locator('#BtnCancelarTercero_btn').filter({ visible: true });
            if (await existe(cerrarTercero, 1000)) {
                await cerrarTercero.click();
            }
        } finally {
            await cerrarPuntoDeVentaAbierto(page).catch(() => undefined);
            await abrirMaestroTerceros(page).catch(() => undefined);
            await eliminarFilaSiExiste360(page, GRID, IDENTIFICACION).catch(() => undefined);
        }

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});