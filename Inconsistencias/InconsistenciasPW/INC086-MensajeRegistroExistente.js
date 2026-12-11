import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    nuevoRegistroGrid360,
    escribir,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC086 - Al crear un tercero o un producto con un código que ya existe, el ERP avisa al salir del campo:
 * "Ya existe un tercero con la identificación" / "Ya existe un producto con el código". No se guarda nada.
 */

// [03-nov-2026] Se amplía dónde se busca el aviso (toast de DevExtreme, mensaje de validación del campo o alerta).
const aviso = (page, texto) => page.locator(
    '.erp-toast, .swal2-popup, .erp-form-error__text, .dx-toast-message, .dx-invalid-message, .dx-overlay-content, [role="alert"]'
).filter({ visible: true }).filter({ hasText: texto });

async function cancelar(page, maestro) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await confirmar.count() > 0) {
        await confirmar.first().click();
    }
    const btn = page.locator(`[id^="BtnCancelar${maestro}"]`).filter({ visible: true });
    if (await btn.count() > 0) {
        await btn.first().click();
    }
    await cerrarPestana360(page);
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);

    await abrirMaestros360(page, 'Terceros', 'terceros');
    await nuevoRegistroGrid360(page, 'gridTerceros');
    const idTercero = page.locator('#txtTercero_Id .dx-texteditor-input');
    await escribir(idTercero, '0');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    const avisoTercero = await existe(aviso(page, /Ya existe un tercero con la identificaci[oó]n/i).first(), 10000);
    await cancelar(page, 'Tercero');

    await abrirMaestros360(page, 'Productos', 'productos');
    await nuevoRegistroGrid360(page, 'gridProductos');
    const idProducto = page.locator('#txtIdProducto .dx-texteditor-input, #txtStrIdProducto, #txtProducto_StrIdProducto .dx-texteditor-input')
        .filter({ visible: true });
    await expect(idProducto.first(), 'No se encontró el campo Código del producto').toBeAttached({ timeout: 15000 });
    await escribir(idProducto.first(), '01');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    const avisoProducto = await existe(aviso(page, /Ya existe un producto con el c[oó]digo/i).first(), 10000);
    await cancelar(page, 'Producto');

    const faltantes = [
        avisoTercero ? '' : '"Ya existe un tercero con la identificación" con el tercero 0',
        avisoProducto ? '' : '"Ya existe un producto con el código" con el producto 01'
    ].filter(Boolean);
    expect(faltantes.join('; '), `No salió: ${faltantes.join('; ')}`).toEqual('');
    await cerrarSesion360(page);
}

test.describe('Prueba Mensaje registro ya existe Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Mensaje registro ya existe Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});