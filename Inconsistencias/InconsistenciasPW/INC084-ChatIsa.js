import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion, escribir, existe } from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testPosWebConfig, testNominaConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * [03-nov-2026] El formulario de registro del chat ya no tiene id="nit" / id="directorCedula": se busca el campo por
 * id, por name o por la etiqueta que tiene encima ("NIT de la Empresa", "Cédula ...").
 */
async function escribirCampoChat(page, id, etiqueta, valor) {
    let campo = page.locator(`#${id}, input[name="${id}"]`).filter({ visible: true });
    if (!await existe(campo.first(), 5000)) {
        campo = page.locator('label, span, p, div').filter({ hasText: etiqueta })
            .locator('..').locator('input').filter({ visible: true });
    }
    await expect(campo.first(), `No se encontró el campo "${etiqueta}" en el registro del chat Isa`)
        .toBeAttached({ timeout: 10000 });
    await escribir(campo.first(), valor);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);
    const verificar = page.locator('button').filter({ hasText: /^Verificar/i }).filter({ visible: true });
    if (await verificar.count() > 0) {
        await verificar.first().click();
        await page.waitForTimeout(2000);
    }
}

const validarChatIsa = async page => {
    await page.locator('#isa-widget-drag-surface').click();
    await escribirCampoChat(page, 'nit', /NIT de la Empresa/i, '811021438');
    await escribirCampoChat(page, 'directorCedula', /C[eé]dula/i, '39214891');

    await expect(page.locator('.registration-form-fields .success-message'), 'no está el texto visible').toBeVisible();
    for (const texto of ['HGI360 Contable', 'HGI360 Nómina', 'HGI360 POS', 'HGI360 Administrativo', 'HGI360 CRM']) {
        await expect(page.locator('#root span').filter({ hasText: texto }), 'no está el texto visible').toBeVisible();
    }
    await page.locator('#root span').filter({ hasText: 'HGI360 Contable' }).click();
    await page.waitForTimeout(2000);
    await page.locator('#root span').filter({ hasText: 'Chatear con un agente' }).click();
    await page.waitForTimeout(2000);
    await expect(
        page.locator('#root p').filter({
            hasText: 'Estás en cola: cuando un asesor tome tu conversación podrás enviar mensajes'
        }),
        'no está el texto visible'
    ).toBeVisible();
    await page.locator('#root button').filter({ hasText: '×' }).click();
    await cerrarSesion360(page);
};

test.describe('Prueba CHAT test HGI360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CHAT test HGI360 Admin', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await page.waitForTimeout(2000);
        await validarChatIsa(page);
    });
});

test.describe('Prueba CHAT test HGI360 Pos', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba CHAT test HGI360 Pos', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await page.waitForTimeout(2000);
        await validarChatIsa(page);
    });
});

test.describe('Prueba CHAT test HGI360 Nomina', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba CHAT test HGI360 Nomina', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await page.waitForTimeout(2000);
        await validarChatIsa(page);
    });
});