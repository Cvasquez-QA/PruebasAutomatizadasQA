import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    buscarEnGrid360,
    filaGrid360,
    accionFilaGrid360,
    elegirEnLookup360,
    existe, escaparRegex
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { guardarYConfirmar } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { abrirMaestroConfig360 } from '../../../../../../Funciones/MenuMaestros360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Empresas - test.hgi360.com (Nómina > Maestros > Configuración). Igual que en NominaHgi360Legacy:
// no crea empresas; cambia la ciudad de la empresa 1, valida el cambio y deja la ciudad que tenía.
// Ids del formulario tomados en el navegador el 03-nov-2026.
const GRID = 'gridEmpresas';
const GUARDAR = 'BtnGuardarEmpresa_btn';
const CODIGO_EMPRESA = '1';
const campoCiudad = page => page.locator('#txtEmpresa_Ciudad .dx-lookup-field');

async function abrirEmpresa(page) {
    await buscarEnGrid360(page, GRID, CODIGO_EMPRESA);
    await accionFilaGrid360(page, GRID, CODIGO_EMPRESA, 'Editar');
    await expect(campoCiudad(page).filter({ visible: true }).first(), `No se abrió el formulario de la empresa ${CODIGO_EMPRESA}`).toBeAttached({ timeout: 15000 });
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirMaestroConfig360(page, config, 'Empresas');
    await buscarEnGrid360(page, GRID, CODIGO_EMPRESA);
    await expect(filaGrid360(page, GRID, CODIGO_EMPRESA).first(), `No se encuentra registrada la empresa ${CODIGO_EMPRESA}`).toBeAttached({ timeout: 15000 });

    await abrirEmpresa(page);
    const ciudadOriginal = (await campoCiudad(page).first().innerText()).replace(/\s+/g, ' ').trim();
    expect(ciudadOriginal, 'La empresa no tiene ciudad para restaurar al final').not.toEqual('');
    const codigoOriginal = ciudadOriginal.split(' - ')[0].trim();

    try {
        // La legacy usaba AGUADAS, que no existe en la empresa 8902: se elige la primera ciudad distinta a la actual
        await campoCiudad(page).first().click();
        const otraCiudad = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
            // Opciones cuyo texto (sin espacios repetidos) es distinto a la ciudad actual
            .filter({ hasNotText: new RegExp(`^\\s*${ciudadOriginal.split(' ').map(escaparRegex).join('\\s+')}\\s*$`) });
        await expect(otraCiudad.first(), 'No hay otra ciudad para asignar a la empresa').toBeAttached({ timeout: 10000 });
        const ciudadEditada = (await otraCiudad.nth(0).innerText()).replace(/\s+/g, ' ').trim();
        await otraCiudad.nth(0).click();
        await guardarYConfirmar(page, GUARDAR, /actualizad|almacenad|guardad/i, `Editar ciudad de la empresa ${CODIGO_EMPRESA}`);

        await abrirEmpresa(page);
        await expect(campoCiudad(page).first(), 'La ciudad editada no quedó guardada').toContainText(ciudadEditada);
    } finally {
        if (!(await existe(campoCiudad(page).filter({ visible: true })))) {
            await abrirEmpresa(page);
        }
        await elegirEnLookup360(page, '#txtEmpresa_Ciudad', ciudadOriginal, codigoOriginal);
        await guardarYConfirmar(page, GUARDAR, /actualizad|almacenad|guardad/i, `Restaurar ciudad de la empresa ${CODIGO_EMPRESA}`);
    }

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba 3.Empresas Hgi360 Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba Empresas (editar ciudad y restaurar)', async ({ page }) => {
        await ejecutarPrueba(page, testNomina8901Config);
    });
});
