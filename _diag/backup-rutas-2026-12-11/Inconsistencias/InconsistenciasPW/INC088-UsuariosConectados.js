import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion, textoExacto, escribir, existe } from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    cargarDocumento360,
    eliminarDocumentoSiExiste360,
    elegirTransaccionDocumento,
    esperarTotalDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC088 - Igual que INC087 pero escribiendo el número del pedido en el campo Pedido de la factura antes de
 * descargarlo: sin gestión avisa "El Pedido aún no ha sido gestionado"; gestionado, la factura queda con total.
 */
const PEDIDO = ['087P', /^\s*(INC)?087P -/i];
const FACTURA = ['087F', /^\s*(INC)?087F -/i];

const confirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });

async function descargarPedido(page, numero) {
    const campoPedido = page.locator('#Documento_Pedido .dx-texteditor-input');
    if (await campoPedido.count() > 0 && !(await campoPedido.isDisabled())) {
        await escribir(campoPedido, String(numero));
        await page.keyboard.press('Enter');
        await page.waitForTimeout(1500);
    }

    const fila = page.locator('[data-testid="gridPedidos_documentos"] tr.dx-data-row')
        .filter({ has: page.locator('td').filter({ hasText: textoExacto(String(numero)) }) });
    const buscar = page.locator('.dx-overlay-content').filter({ visible: true })
        .locator('input[placeholder="Buscar..."], .dx-datagrid-search-panel input.dx-texteditor-input');

    await page.locator('#Documento_Descargar_Pedido').click();
    await page.locator('.dx-overlay-content .dx-list-item').filter({ visible: true })
        .filter({ hasText: 'Cargar un solo Pedido' }).click();

    if (await buscar.count() > 0) {
        await escribir(buscar.first(), String(numero));
        await page.waitForTimeout(2000);
    }

    await expect(fila.first(), `No aparece el pedido ${numero} para descargar`).toBeAttached({ timeout: 15000 });
    await fila.first().locator('.dx-checkbox, .dx-select-checkbox').first().click();
    await page.locator('#btnCargarPedidos_documentos_btn').click();
    await page.waitForTimeout(2000);

    const aviso = page.locator('.swal2-popup, .erp-toast').filter({ visible: true });
    let texto = '';
    if (await existe(aviso.first(), 8000)) {
        texto = (await aviso.first().innerText()).replace(/\s+/g, ' ').trim();
    }
    if (await confirmar(page).count() > 0) {
        await confirmar(page).first().click();
    }
    return texto;
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, PEDIDO[0], PEDIDO[1]);
    const pedido = await guardarDocumento360(page);
    let factura = null;
    try {
        await agregarLineaDocumento(page, '010203', { cantidad: 1, valor: 100 });

        await nuevoDocumento360(page, FACTURA[0], FACTURA[1], { abrir: false });
        factura = await guardarDocumento360(page);
        const sinGestion = await descargarPedido(page, pedido);
        expect(sinGestion,
            `Sin gestionar, la descarga del pedido no avisó "El Pedido aún no ha sido gestionado" (aviso: "${sinGestion}")`)
            .toMatch(/El Pedido a[uú]n no ha sido gestionado/i);

        await elegirTransaccionDocumento(page, PEDIDO[0], PEDIDO[1]);
        await cargarDocumento360(page, pedido);
        await page.locator('#BtnGestionPedidoDocumento_btn, #BtnGestionPedidoDocumento').filter({ visible: true }).first().click();
        await expect(
            page.locator('.erp-toast, .swal2-popup').filter({ visible: true }).filter({ hasText: /El pedido ha sido gestionado/i }).first(),
            'No salió "El pedido ha sido gestionado."'
        ).toBeAttached({ timeout: 15000 });
        if (await confirmar(page).count() > 0) {
            await confirmar(page).first().click();
        }

        await elegirTransaccionDocumento(page, FACTURA[0], FACTURA[1]);
        await cargarDocumento360(page, factura);
        const conGestion = await descargarPedido(page, pedido);
        await esperarTotalDocumento(page, total => total !== 0,
            `Después de gestionar, el pedido no se descargó en la factura (aviso: "${conGestion}")`);
    } finally {
        if (await confirmar(page).count() > 0) {
            await confirmar(page).first().click();
        }
        if (factura) {
            await eliminarDocumentoSiExiste360(page, FACTURA[0], FACTURA[1], factura);
        }
        await eliminarDocumentoSiExiste360(page, PEDIDO[0], PEDIDO[1], pedido);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Gestion Pedidos INC088 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Gestion Pedidos INC088 Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});