import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    accionFilaGrid360,
    buscarEnGrid360,
    cancelarMaestro360,
    cerrarPestana360,
    cerrarSesion360,
    desmarcarCheckboxSiEsta,
    guardarMaestro360,
    ingresarAplicacion,
    marcarCheckboxSiNoEsta,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC111 - Vigencia del producto: 10PPE1 no permite quitar la vigencia ("El producto debe estar vigente");
 * 10PPAL sí la permite y se vuelve a marcar al final.
 */

const PRODUCTO_VIGENTE_OBLIGATORIO = '10PPE1';
const PRODUCTO_VIGENCIA_EDITABLE = '10PPAL';
const CHECK_VIGENTE = '#txtMaestroProductos_Vigente';
const MSG_VIGENTE_OBLIGATORIO = /El producto debe estar vigente/;

async function editarProducto(page, codigo) {
    await abrirMaestros360(page, 'Productos', 'productos');
    await buscarEnGrid360(page, 'gridProductos', codigo);
    await page.waitForTimeout(1500);
    await accionFilaGrid360(page, 'gridProductos', codigo, 'Editar');
    await expect(page.locator(CHECK_VIGENTE), `No abrió la edición del producto ${codigo}`).toBeAttached({ timeout: 15000 });
}

async function validarProductoNoPermiteQuitarVigencia(page) {
    await editarProducto(page, PRODUCTO_VIGENTE_OBLIGATORIO);
    await desmarcarCheckboxSiEsta(page, CHECK_VIGENTE);
    await page.locator('#BtnGuardarProducto_btn, #BtnGuardarProducto').filter({ visible: true }).first().click();
    const aviso = page.locator('.swal2-popup, .erp-toast, .erp-form-error__text').filter({ visible: true }).filter({ hasText: MSG_VIGENTE_OBLIGATORIO });
    const avisado = await existe(aviso.first(), 10000);
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar.first())) {
        await confirmar.first().click();
    }
    if (!avisado) {
        await editarProducto(page, PRODUCTO_VIGENTE_OBLIGATORIO);
        await marcarCheckboxSiNoEsta(page, CHECK_VIGENTE);
        await guardarMaestro360(page, 'Producto');
        await cerrarPestana360(page);
    } else {
        await cancelarMaestro360(page, 'Producto');
    }
    expect(avisado, `El producto ${PRODUCTO_VIGENTE_OBLIGATORIO} permitió quitar la vigencia (se esperaba "El producto debe estar vigente")`).toBeTruthy();
}

async function validarProductoPermiteEditarVigencia(page) {
    await editarProducto(page, PRODUCTO_VIGENCIA_EDITABLE);
    await desmarcarCheckboxSiEsta(page, CHECK_VIGENTE);
    await guardarMaestro360(page, 'Producto');
    await cerrarPestana360(page);
    await editarProducto(page, PRODUCTO_VIGENCIA_EDITABLE);
    await marcarCheckboxSiNoEsta(page, CHECK_VIGENTE);
    await guardarMaestro360(page, 'Producto');
    await cerrarPestana360(page);
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await validarProductoNoPermiteQuitarVigencia(page);
    await validarProductoPermiteEditarVigencia(page);
    await cerrarSesion360(page);
}

test.describe('INC111 Vigencia producto - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC111 Vigencia producto - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC111 Vigencia producto - Hgi360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC111 Vigencia producto - Hgi360 Admin', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });