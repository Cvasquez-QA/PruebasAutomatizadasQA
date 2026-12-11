import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    nuevoRegistroGrid360,
    escribir,
    textoExacto,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC121 - Mensaje al crear tercero o producto con un código que ya existe (20-nov-2026).
 * En Maestros > Terceros y Maestros > Productos, al digitar en Nuevo un código ya registrado y salir del
 * campo, el ERP muestra el error debajo del campo (.erp-form-error__text). No se guarda nada.
 */

const CODIGO_TERCERO = '1000099598';
const MSG_TERCERO = 'Ya existe un tercero con la identificación 1000099598 (Vasquez Suarez Camilo).';
const CODIGO_PRODUCTO = '01';
const MSG_PRODUCTO = 'Ya existe un producto con el código 01 (INSUMOS EQUIPOS DE COMPUTO).';

const errorFormulario = (page, texto) => page.locator('.erp-form-error__text').filter({ visible: true }).filter({ hasText: textoExacto(texto) });

async function cancelarYCerrar(page, maestro) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar.first())) {
        await confirmar.first().click();
    }
    const btn = page.locator(`[id^="BtnCancelar${maestro}"]`).filter({ visible: true });
    if (await existe(btn.first())) {
        await btn.first().click();
    }
    await cerrarPestana360(page);
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);

    await abrirMaestros360(page, 'Terceros', 'terceros');
    await nuevoRegistroGrid360(page, 'gridTerceros');
    const idTercero = page.locator('#txtTercero_Id .dx-texteditor-input');
    await escribir(idTercero, CODIGO_TERCERO);
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await expect(errorFormulario(page, MSG_TERCERO).first(),
        `No apareció el mensaje de tercero existente: "${MSG_TERCERO}"`).toBeAttached({ timeout: 10000 });
    await cancelarYCerrar(page, 'Tercero');

    await abrirMaestros360(page, 'Productos', 'productos');
    await nuevoRegistroGrid360(page, 'gridProductos');
    const idProducto = page.locator('#txtIdProducto .dx-texteditor-input').filter({ visible: true });
    await expect(idProducto.first(), 'No se encontró el campo Código del producto').toBeAttached({ timeout: 15000 });
    await escribir(idProducto.first(), CODIGO_PRODUCTO);
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await expect(errorFormulario(page, MSG_PRODUCTO).first(),
        `No apareció el mensaje de producto existente: "${MSG_PRODUCTO}"`).toBeAttached({ timeout: 10000 });
    await cancelarYCerrar(page, 'Producto');

    await cerrarSesion360(page);
}

test.describe('INC121 Mensaje codigo existente tercero y producto - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC121 Mensaje codigo existente tercero y producto - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});