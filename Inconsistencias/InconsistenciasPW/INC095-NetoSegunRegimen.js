import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    guardarMaestro360,
    ingresarAplicacion,
    marcarCheckboxSiNoEsta
} from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    eliminarDocumentoActual360,
    elegirTerceroDocumento,
    guardarDocumento360,
    leerTotalesDocumento,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const TERCEROS = [
    { codigo: '811021438', regimen: 'Impuesto sobre las ventas - IVA' },
    { codigo: '71794230', regimen: 'No responsable de IVA' }
];

async function configurarTercero(page, { codigo, regimen }) {
    await abrirMaestros360(page, 'Terceros', 'terceros');
    await buscarEnGrid360(page, 'gridTerceros', codigo);
    await page.waitForTimeout(3000);
    await accionFilaGrid360(page, 'gridTerceros', codigo, 'Editar');
    await page.locator('#tabs_tercero_Tributaria').click({ timeout: 15000 });
    await page.waitForTimeout(1000);
    await elegirEnLookup360(page, '#txtTercero_Regimen_Ventas', regimen);
    for (const resp of ['Resp05', 'Resp07', 'Resp35']) {
        await expect(page.locator(`#txtTercero_${resp}`), `No está la responsabilidad ${resp} del tercero`).toBeAttached();
        await marcarCheckboxSiNoEsta(page, `#txtTercero_${resp}`);
    }
    await guardarMaestro360(page, 'Tercero');
    await cerrarPestana360(page);
}

async function netoDelPedido(page, tercero) {
    await nuevoDocumento360(page, '07', /^\s*07 -/);
    await elegirTerceroDocumento(page, tercero);
    await guardarDocumento360(page);
    try {
        await agregarLineaDocumento(page, '01', { cantidad: 1 });
        await page.waitForTimeout(3000);
        return (await leerTotalesDocumento(page)).neto;
    } finally {
        await eliminarDocumentoActual360(page);
        await cerrarPestana360(page);
    }
}

test.describe('INC095 Neto segun regimen Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC095 Neto segun regimen Admin - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        const netos = {};
        for (const tercero of TERCEROS) {
            await configurarTercero(page, tercero);
        }
        for (const { codigo } of TERCEROS) {
            netos[codigo] = await netoDelPedido(page, codigo);
        }
        for (const { codigo, regimen } of TERCEROS) {
            expect(netos[codigo], `El neto del pedido con el tercero ${codigo} (${regimen}) quedó en 0`).not.toEqual(0);
        }
        await cerrarSesion360(page);
    });
});