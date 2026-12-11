import { test, expect } from '@playwright/test';
import {
    cerrarPestana360,
    cerrarSesion360,
    desmarcarCheckboxSiEsta,
    editarTransaccion360,
    filasReporte360,
    guardarFormaCartera360,
    guardarMaestro360,
    ingresarAplicacion,
    leerFormaCartera360,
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
// import { hgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const TX = ['INC094', /^\s*INC094 -/i];
const ESCENARIOS = [];
for (const tipo of ['CxC', 'CxP']) {
    for (const valor of ['Neto', 'Total']) {
        for (const forma of ['General', 'Cuotas']) {
            ESCENARIOS.push({ tipo, forma, valor });
        }
    }
}

async function configurarTransaccion(page, { tipo, forma, valor }) {
    await editarTransaccion360(page, TX[0], 'Cartera');
    if (tipo === 'CxC') {
        await marcarCheckboxSiNoEsta(page, '#TxtTransaccion_Cartera_CuentaCobrar');
        await desmarcarCheckboxSiEsta(page, '#TxtTransaccion_Cartera_CuentaPagar');
    } else {
        await desmarcarCheckboxSiEsta(page, '#TxtTransaccion_Cartera_CuentaCobrar');
        await marcarCheckboxSiNoEsta(page, '#TxtTransaccion_Cartera_CuentaPagar');
    }
    if (forma === 'Cuotas') {
        await marcarCheckboxSiNoEsta(page, '#TxtTransaccion_Cartera_IntManCuotas');
    } else {
        await desmarcarCheckboxSiEsta(page, '#TxtTransaccion_Cartera_IntManCuotas');
    }
    await page.locator('#TxtTransaccion_Cartera_TotalNeto .dx-radiobutton').filter({ hasText: valor }).click({ timeout: 10000 });
    await guardarMaestro360(page, 'Transaccion');
    await cerrarPestana360(page);
}

async function ejecutarEscenario(page, config, escenario) {
    await ingresarAplicacion(page, config);
    const formaOriginal = await leerFormaCartera360(page);
    expect(formaOriginal.includes(-1), `No se pudo leer la forma de cartera de Parámetros (${formaOriginal})`).toBeFalsy();

    const indice = escenario.forma === 'Cuotas' ? 1 : 0;
    let numero = null;
    let totales = null;
    let filas = [];
    try {
        await guardarFormaCartera360(page, [indice, indice]);
        await configurarTransaccion(page, escenario);

        await nuevoDocumento360(page, TX[0], TX[1]);
        await elegirTerceroDocumento(page, '811021438');
        await asegurarDependenciaDocumento360(page);
        numero = await guardarDocumento360(page);
        await agregarLineaDocumento(page, '01', { cantidad: 1 });
        await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
        await page.waitForTimeout(3000);
        totales = await leerTotalesDocumento(page);
        await cerrarPestana360(page);
        filas = await filasReporte360(page, 'Cartera', 'Cartera X Edades', numero);
        await cerrarPestana360(page);
    } finally {
        if (numero) {
            await nuevoDocumento360(page, TX[0], TX[1]);
            await eliminarDocumentoSiExiste360(page, TX[0], TX[1], numero);
        }
        await guardarFormaCartera360(page, formaOriginal);
    }

    const esperado = Math.trunc(escenario.valor === 'Neto' ? totales.neto : totales.total);
    const otro = Math.trunc(escenario.valor === 'Neto' ? totales.total : totales.neto);
    expect(filas.length, `El documento ${numero} no aparece en Cartera X Edades`).toBeGreaterThan(0);
    const valores = filas[0].map(parseTextoNumerico);
    const detalle = `fila: ${filas[0].join(' | ')}; neto ${totales.neto}, total ${totales.total}`;
    if (valores.includes(otro)) {
        expect(valores.includes(esperado),
            `El reporte muestra el ${escenario.valor === 'Neto' ? 'total' : 'neto'} y se esperaba el ${escenario.valor.toLowerCase()} (${detalle})`)
            .toBeTruthy();
    } else {
        expect(valores.includes(esperado),
            `El reporte no muestra el ${escenario.valor.toLowerCase()} del documento (${detalle})`)
            .toBeTruthy();
    }
    await cerrarSesion360(page);
}

test.describe('INC094 Reporte cartera vs documento - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    for (const e of ESCENARIOS) {
        test(`INC094 Reporte cartera ${e.tipo} ${e.forma} vs documento ${e.valor} - Test Hgi360 Admin`, async ({ page }) => {
            await ejecutarEscenario(page, testAdminConfig, e);
        });
    }
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('INC094 Reporte cartera vs documento - Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     for (const e of ESCENARIOS) {
//         test(`INC094 Reporte cartera ${e.tipo} ${e.forma} vs documento ${e.valor} - Hgi360 Admin`, async ({ page }) => {
//             await ejecutarEscenario(page, hgiAdminConfig, e);
//         });
//     }
// });