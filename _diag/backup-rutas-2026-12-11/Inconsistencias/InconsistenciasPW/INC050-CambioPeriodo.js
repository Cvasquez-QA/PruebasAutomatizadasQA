import { test, expect } from '@playwright/test';
import {
    abrirCambioPeriodo360,
    cerrarSesion360,
    guardarPeriodo360,
    ingresarAplicacion,
    leerPeriodoEncabezado360
} from '../../Funciones/HelpersHgi360PW.js';
import {
    testAdminConfig,
    testContableConfig,
    testGourmetConfig,
    testNominaConfig,
    testHappgiAdminConfig,
    testHappgiContableConfig,
    testHappgiNominaConfig,
    testHappgiPosConfig,
    testPosWebConfig
} from '../../ParametrosPruebas/ParametrosPruebas.js';

const PERIODO = '8';
const PERIODO_NOM = '15';
const ANIO = '2026';

/**
 * Hgi360 (ERP web): cambia al periodo indicado, valida que el encabezado lo muestre y deja el periodo original.
 */
async function ejecutarPrueba360(page, config, periodo) {
    await ingresarAplicacion(page, config);
    const original = await leerPeriodoEncabezado360(page);
    await abrirCambioPeriodo360(page);
    await guardarPeriodo360(page, periodo, ANIO);
    try {
        await page.waitForTimeout(3000);
        const actual = await leerPeriodoEncabezado360(page);
        expect(actual.anio, `No quedó el año ${ANIO} (quedó ${actual.anio})`).toBe(ANIO);
        expect(actual.periodo, `No quedó el periodo ${periodo} (quedó ${actual.periodo})`).toBe(String(periodo));
    } finally {
        await abrirCambioPeriodo360(page);
        await guardarPeriodo360(page, original.periodo, original.anio);
    }
    await cerrarSesion360(page);
}

const casos360 = [
    { id: 'Test Hgi360 Admin', config: testAdminConfig },
  // [02-nov-2026] solo test: { id: 'Hgi360 Admin', config: hgiAdminConfig },
    { id: 'Test Hgi360 Pos', config: testPosWebConfig },
  // [02-nov-2026] solo test: { id: 'Hgi360 Pos', config: hgiPosConfig },
    { id: 'Test Hgi360 Nomina', config: testNominaConfig, periodo: PERIODO_NOM },
  // [02-nov-2026] solo test: { id: 'Mi Erp Hgi360 Nomina', config: miNominaConfig, periodo: PERIODO_NOM },
    { id: 'Test Hgi360 Contable', config: testContableConfig },
  // [02-nov-2026] solo test: { id: 'Mi Erp Hgi360 Contable', config: miContableConfig },
    { id: 'Test Hgi360 Gourmet', config: testGourmetConfig }
];

for (const { id, config, periodo = PERIODO } of casos360) {
    const etiqueta = `${periodo}${ANIO ? ` / ${ANIO}` : ''}`;

    test.describe(`INC050 Cambio Periodo - ${id}`, () => {
        test.beforeEach(async ({ page }) => {
            await page.goto(config.pagina);
        });

        test(`INC050 Cambio Periodo a ${etiqueta} - ${id}`, async ({ page }) => {
            await ejecutarPrueba360(page, config, periodo);
        });
    });
}

const casosHappgiSkip = [
    { id: 'Test Happgi Admin', config: testHappgiAdminConfig },
  // [02-nov-2026] solo test: { id: 'Mi Happgi Admin', config: miHappgiAdminConfig },
    { id: 'Test Happgi Pos', config: testHappgiPosConfig },
  // [02-nov-2026] solo test: { id: 'Mi Happgi Pos', config: miHappgiPosConfig },
    { id: 'Test Happgi Nomina', config: testHappgiNominaConfig, periodo: PERIODO_NOM },
  // [02-nov-2026] solo test: { id: 'Mi Happgi Nomina', config: miHappgiNominaConfig, periodo: PERIODO_NOM },
    { id: 'Test Happgi Contable', config: testHappgiContableConfig }
  // [02-nov-2026] solo test: { id: 'Mi Happgi Contable', config: miHappgiContableConfig },
];

for (const { id, config, periodo = PERIODO } of casosHappgiSkip) {
    const etiqueta = `${periodo}${ANIO ? ` / ${ANIO}` : ''}`;

    test.describe.skip(`INC050 Cambio Periodo - ${id}`, () => {
        test(`INC050 Cambio Periodo a ${etiqueta} - ${id}`, async ({ page }) => {
            await page.goto(config.pagina);
            // Pendiente: migrar cambiarPeriodoA / HelpersHappgi con HelpersHappgiPW cuando exista.
        });
    });
}