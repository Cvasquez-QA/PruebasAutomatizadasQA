import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** INC105 - Herramientas > Parámetros > Nómina > General muestra todos los parámetros de nómina. No se guarda nada. */

const CAMPOS = ['StrArp', 'StrNovedadProducto', 'StrProductoSeguridadSocial', 'StrProdutoPrestacionesSociales',
    'IntInTerValo', 'IntPeriodosNom', 'IntDecimalesNom', 'IntNaturalezaJuridica', 'StrCondicionEspecial',
    'IntFormulasLiqDef', 'IntFormatoDocumentoNom', 'IntFormatoPrima', 'IntFormatoCesantias', 'IntFormatoCesantiasAnt',
    'IntFormatoLiquidacionDef', 'IntFormatoCertificadoLab', 'IntFormatoSaldoContable', 'StrFormatoCantidadN',
    'StrFormatoValorN', 'IntCuentaDia31Vac', 'IntPagaDia31Vac', 'IntFestivosVacComp', 'IntVacAnticipadas',
    'IntFestivoVacaciones', 'IntVacOtroPeriodo', 'IntVacPromBasico', 'IntVacacionesNomina', 'IntDedVacacionesIBC',
    'IntCargaVac', 'IntPrimaAuxTte', 'IntCesantiasAuxTte', 'IntNovedadesPeriodo', 'IntLiqPorFecha',
    'IntRecargoNovedad', 'IntVlrFondoSolidaridad', 'IntDestajo', 'IntIdentificacionAlt', 'IntLey1429', 'IntLey1604',
    'DatFechaExoneracion', 'IntTipoAportante', 'IntAportesSLN', 'IntAjustaDias', 'IntIbcVacacionesMes',
    'IntVacacionesIBCParafiscales', 'IntRegimenEspPlanU', 'IntDeduccionRteFte'].map(c => `TxtPrm_Nomina_${c}`);

async function camposNoVisibles(page, ids) {
    return page.evaluate(lista => lista.filter(id => {
        const nodo = document.getElementById(id);
        return !nodo || !nodo.getClientRects().length;
    }), ids);
}

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await abrirHerramientas360(page, 'Parámetros');
    await page.locator('#tabs_parametros_Nomina').click({ timeout: 20000 });
    await page.waitForTimeout(1500);
    const general = page.locator('#tabs_parametrosNom_General').filter({ visible: true });
    if (await existe(general.first())) {
        await general.first().click();
        await page.waitForTimeout(1000);
    }
    await page.locator('#BtnEditar_btn, #BtnEditar').filter({ visible: true }).first().click();
    await page.waitForTimeout(2000);
    const faltantes = await camposNoVisibles(page, CAMPOS);
    const cancelar = page.locator('#BtnCancelar_btn, #BtnCancelar').filter({ visible: true });
    if (await existe(cancelar.first())) {
        await cancelar.first().click();
    }
    await cerrarPestana360(page);
    expect(faltantes.join(', '), `No son visibles los parámetros de nómina: ${faltantes.join(', ')}`).toBe('');
    await cerrarSesion360(page);
}

test.describe.skip('INC105 Parametros Nomina - Test Happgi', () => {
    test('INC105 Parametros Nomina - Test Happgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Happgi aún no tiene helper Playwright.
    });
});

test.describe('INC105 Parametros Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC105 Parametros Nomina - Test hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});