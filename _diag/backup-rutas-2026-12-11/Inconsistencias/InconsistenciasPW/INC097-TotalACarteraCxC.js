import { test, expect } from '@playwright/test';
import {
    cerrarPestana360,
    cerrarSesion360,
    desmarcarCheckboxSiEsta,
    editarTransaccion360,
    filasReporte360,
    guardarMaestro360,
    ingresarAplicacion,
    marcarCheckboxSiNoEsta,
    parseTextoNumerico
} from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    asegurarDependenciaDocumento360,
    eliminarDocumentoSiExiste360,
    elegirTerceroDocumento,
    guardarDocumento360,
    leerTotalesDocumento,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const TX = ['0101Doc', /^\s*0101Doc -/i];

test.describe('INC097 Total a cartera CxC Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC097 Total a cartera CxC Admin - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await editarTransaccion360(page, TX[0], 'Cartera');
        await marcarCheckboxSiNoEsta(page, '#TxtTransaccion_Cartera_CuentaCobrar');
        await marcarCheckboxSiNoEsta(page, '#TxtTransaccion_Cartera_IntManCuotas');
        await desmarcarCheckboxSiEsta(page, '#TxtTransaccion_Cartera_CuentaPagar');
        await guardarMaestro360(page, 'Transaccion');
        await cerrarPestana360(page);

        await nuevoDocumento360(page, TX[0], TX[1]);
        await elegirTerceroDocumento(page, '811021438');
        await asegurarDependenciaDocumento360(page);
        const numero = await guardarDocumento360(page);
        let filas = [];
        let totales = null;
        try {
            await agregarLineaDocumento(page, '01', { cantidad: 1 });
            await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
            await page.waitForTimeout(3000);
            totales = await leerTotalesDocumento(page);
            await cerrarPestana360(page);
            filas = await filasReporte360(page, 'Cartera', 'Cartera X Edades', numero);
            await cerrarPestana360(page);
        } finally {
            await nuevoDocumento360(page, TX[0], TX[1]);
            await eliminarDocumentoSiExiste360(page, TX[0], TX[1], numero);
        }
        expect(filas.length, `El documento ${numero} no aparece en Cartera X Edades`).toBeGreaterThan(0);
        const valores = filas[0].map(parseTextoNumerico);
        const descripcion = `fila del reporte: ${filas[0].join(' | ')}; total ${totales.total}, neto ${totales.neto}`;
        expect(valores.includes(Math.trunc(totales.total)),
            `El reporte no muestra el total del documento (${descripcion})`).toBeTruthy();
        await cerrarSesion360(page);
    });
});