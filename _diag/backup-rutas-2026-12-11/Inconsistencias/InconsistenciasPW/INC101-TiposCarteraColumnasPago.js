import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    guardarFormaCartera360,
    ingresarAplicacion,
    leerFormaCartera360,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC101 - Según la forma de cartera de Parámetros (General, Cuotas, Grupos, Tipo) la grid de cartera del pago
 * (01 - RECIBO DE CAJA) muestra las columnas correspondientes. Al final se restaura la forma de cartera original.
 * No se guarda ningún pago.
 */

const COLUMNAS_COMUNES = ['Transacción', 'Doc', 'DocRef', 'Fecha', 'Edad', 'Valor'];
const TIPOS_CARTERA = [
    { nombre: 'General', indice: 0, columnas: [] },
    { nombre: 'Cuotas', indice: 1, columnas: ['Cuota'] },
    { nombre: 'Grupos', indice: 2, columnas: ['Tipo', 'Grupo'] },
    { nombre: 'Tipo', indice: 3, columnas: ['Tipo'] }
];

async function encabezadosCartera(page) {
    return page.evaluate(() => {
        const grid = document.querySelector('#gridCartera, [data-testid="gridCartera"]');
        return grid ? Array.from(grid.querySelectorAll('[role="columnheader"]')).map(c => c.innerText.trim()).filter(Boolean) : [];
    });
}

async function columnasDelPago(page) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    await abrirMovimientos360(page, 'Pagos');
    await page.locator('[id^="BtnNuevoDocumentosPago"]').filter({ visible: true }).first()
        .click({ timeout: 20000 });
    await elegirEnLookup360(page, '#TxtDocumentosPago_Transaccion', 'RECIBO DE CAJA', 'RECIBO');
    await page.waitForTimeout(2000);
    const columnas = await encabezadosCartera(page);
    await cerrarPestana360(page);
    if (await existe(confirmar, 2000)) {
        await confirmar.click();
    }
    return columnas;
}

test.describe('INC101 Tipos Cartera Columnas Pago Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC101 Tipos Cartera Columnas Pago', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        const original = await leerFormaCartera360(page);
        expect(original.includes(-1), `No se pudo leer la forma de cartera de Parámetros (${original})`).toBe(false);

        const errores = [];
        try {
            for (const tipo of TIPOS_CARTERA) {
                await guardarFormaCartera360(page, [tipo.indice, tipo.indice]);
                const columnas = await columnasDelPago(page);
                const faltantes = [...COLUMNAS_COMUNES, ...tipo.columnas].filter(c => !columnas.includes(c));
                if (faltantes.length) {
                    errores.push(`${tipo.nombre}: faltan ${faltantes.join(', ')} (columnas: ${columnas.join(', ') || 'ninguna'})`);
                }
            }
        } finally {
            await guardarFormaCartera360(page, original);
        }
        expect(errores.join(' | '), `Columnas de cartera en el pago: ${errores.join(' | ')}`).toBe('');
        await cerrarSesion360(page);
    });
});