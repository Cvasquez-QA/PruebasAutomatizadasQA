import { test, expect } from '@playwright/test';
import { llenarCampos } from '../../../../../../../../Funciones/HelpersMaestros360PW.js';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    buscarEnGrid360,
    filaGrid360,
    nuevoRegistroGrid360,
    existe
} from '../../../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../../../../../../../Funciones/MenuMaestros360PW.js';
import { testContable8901Config } from '../../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Inserción de duplicados - PLAN DE CUENTAS (test.hgi360.com, AutContable).
// Igual que en ContableHgi360Legacy: intenta crear la cuenta 0, que ya existe en el plan, y valida que la
// aplicación lo rechace. No se crea ni se borra ninguna cuenta. Ids tomados en el navegador el 03-nov-2026.
const GRID = 'gridPlanContable';
const CODIGO = '0';
const DESCRIPCION = 'miplandecuenta';

const toastCreado = page => page.locator('.erp-toast[data-type="success"]').filter({ visible: true }).filter({ hasText: /almacenad|guardad|cread/i });
const rechazo = page => page.locator('.erp-toast, .swal2-popup, div, span, p').filter({ visible: true }).filter({ hasText: /ya existe|existe un registro/i });

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirMaestroConfig360(page, config, 'Plan de Cuentas');
    await buscarEnGrid360(page, GRID, CODIGO);
    await expect(filaGrid360(page, GRID, CODIGO).first(), `La cuenta ${CODIGO} no existe en el plan de cuentas: no se puede probar el duplicado`).toBeAttached({ timeout: 15000 });

    await nuevoRegistroGrid360(page, GRID);
    await llenarCampos(page, [
        { id: 'TxtPlanContable_Codigo', valor: CODIGO },
        { id: 'TxtPlanContable_Descripcion', valor: DESCRIPCION }
    ]);
    await page.locator('#BtnGuardarPlanContable_btn').filter({ visible: true }).first().click();
    await expect(toastCreado(page), `La aplicación dejó crear la cuenta duplicada ${CODIGO}`).toHaveCount(0, { timeout: 3000 });
    await expect(rechazo(page).first(), `No se mostró el mensaje de registro existente para la cuenta ${CODIGO}`).toBeAttached({ timeout: 15000 });
    if (await existe(page.locator('button.swal2-confirm').filter({ visible: true }))) {
        await page.locator('button.swal2-confirm').filter({ visible: true }).first().click();
    }
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('OtrasAplicaciones - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Inserción Duplicados - OTRAS APLICACIONES - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testContable8901Config);
    });
});
