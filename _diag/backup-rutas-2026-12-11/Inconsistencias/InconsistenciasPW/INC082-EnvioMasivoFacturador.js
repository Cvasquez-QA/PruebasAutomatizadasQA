import { test, expect } from '@playwright/test';
import {
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion,
    textoExacto,
    escribir
} from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    eliminarDocumentoSiExiste360,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC082 - Facturación Electrónica > Facturador: el envío masivo de una factura 01FE sin finalizar no debe
 * hacerse; debe avisar "No se puede realizar el envío". Solo se marca la factura que crea la prueba, que se elimina.
 */
const TX = '01FE - PRUEBA FACTURA DE VENTA ELECTRONICA QA';

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, '01FE', /^\s*01FE -/);
    const numero = await guardarDocumento360(page);
    let mensaje = '';
    try {
        await agregarLineaDocumento(page, '01', { cantidad: 1, valor: 1000 });
        await cerrarPestana360(page);

        await page.locator('#ErpSidebarModulos span').filter({ hasText: 'Facturación Electrónica' }).click();
        await page.locator('#ErpMenuCardGrid .erp-menu-child-text')
            .filter({ hasText: textoExacto('Facturador') })
            .filter({ visible: true })
            .first()
            .click();

        await elegirEnLookup360(page, '#Documentos_Electronicos_Transaccion', TX, '01FE');
        const consultar = page.locator('#BtnConsultarDocumentosElectronicos_btn, #BtnConsultarDocumentosElectronicos').filter({ visible: true });
        if (await consultar.count() > 0) {
            await consultar.first().click();
        }

        const filtroDocumento = page.locator('tr.dx-datagrid-filter-row').filter({ visible: true }).first()
            .locator('.dx-texteditor-input').first();
        await expect(filtroDocumento, 'No está el filtro de Documento en el Facturador').toBeAttached({ timeout: 20000 });
        await escribir(filtroDocumento, String(numero));
        await page.waitForTimeout(2500);

        const fila = page.locator('tr.dx-data-row').filter({ visible: true }).filter({ hasText: String(numero) });
        const enviar = page.locator('#BtnEnvioDian_btn, #BtnEnvioDian, .dx-button')
            .filter({ visible: true })
            .filter({ hasText: /^\s*Enviar\s*$/ });

        await expect(fila.first(), `La factura ${numero} no aparece en el Facturador`).toBeAttached({ timeout: 20000 });
        await fila.first().locator('.dx-checkbox, .dx-select-checkbox').first().click();
        await enviar.first().click();
        await page.waitForTimeout(4000);

        const aviso = page.locator('.erp-toast, .swal2-popup').filter({ visible: true });
        if (await aviso.count() > 0) {
            await expect(aviso.first()).toBeAttached({ timeout: 10000 });
            mensaje = (await aviso.first().innerText()).replace(/\s+/g, ' ').trim();
        }
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await confirmar.count() > 0) {
            await confirmar.first().click();
        }
        await cerrarPestana360(page);
    } finally {
        await nuevoDocumento360(page, '01FE', /^\s*01FE -/);
        await eliminarDocumentoSiExiste360(page, '01FE', /^\s*01FE -/, numero);
        await cerrarPestana360(page);
    }
    expect(mensaje, `No salió el aviso "No se puede realizar el envío". Mensaje: "${mensaje}"`)
        .toMatch(/No se puede realizar el env[ií]o/i);
    await cerrarSesion360(page);
}

test.describe.skip('INC082 Envio Masivo Facturador Happgi Admin', () => {
    test('INC082 Envio Masivo Facturador Happgi Admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

test.describe('INC082 Envio Masivo Facturador Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC082 Envio Masivo Facturador Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});