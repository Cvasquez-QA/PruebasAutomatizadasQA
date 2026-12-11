import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion, escribir } from '../../Funciones/HelpersHgi360PW.js';
import { elegirTerceroDocumento, nuevoDocumento360 } from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC085 - TX 085No: al elegir el tercero y escribir el plazo, la fecha de vencimiento del documento debe ser
 * la fecha del documento más el plazo en días. No se guarda nada.
 */
const PLAZO = 30;

const valor = (page, id) => page.locator(`#txtDocumento_${id} .dx-texteditor-input`);

/** '2026-10-26', '26/10/2026' o '10/26/2026' -> Date (día/mes según el formato con 4 dígitos al final). */
const aFecha = texto => {
    const limpio = String(texto || '').trim();
    let m = limpio.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) {
        return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    }
    m = limpio.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (m) {
        return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    }
    return null;
};

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, '085No', /^\s*(INC)?085No\w* -/i);
    await elegirTerceroDocumento(page, '811021438');

    const plazo = valor(page, 'Plazo');
    await expect(plazo, 'La transacción 085No no muestra el campo Plazo').toBeAttached();
    await plazo.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(plazo, String(PLAZO));
    await page.keyboard.press('Tab');
    await page.waitForTimeout(1500);

    const textoFecha = await valor(page, 'Fecha').inputValue();
    const textoVence = await valor(page, 'Fecha_Vence').inputValue();
    const fecha = aFecha(textoFecha);
    const vence = aFecha(textoVence);
    expect(fecha, `No se pudo leer la fecha del documento (${textoFecha})`).toBeTruthy();
    expect(vence, `No se pudo leer la fecha de vencimiento (${textoVence})`).toBeTruthy();

    const dias = Math.round((vence - fecha) / 86400000);
    expect(dias,
        `Con plazo ${PLAZO} la fecha de vencimiento quedó ${textoVence} (fecha ${textoFecha}, ${dias} días)`)
        .toEqual(PLAZO);

    await cerrarSesion360(page);
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await confirmar.count() > 0) {
        await confirmar.first().click({ timeout: 3000 });
    }
}

test.describe('Prueba Plazo Documentos Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Plazo Documentos Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});