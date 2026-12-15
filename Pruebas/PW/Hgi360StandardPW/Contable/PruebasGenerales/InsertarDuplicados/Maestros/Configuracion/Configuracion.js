import { test, expect } from '@playwright/test';
import { llenarCampos } from '../../../../../../../../Funciones/HelpersMaestros360PW.js';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    nuevoRegistroGrid360,
    buscarEnGrid360,
    filaGrid360,
    escribirFecha360,
    existe
} from '../../../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../../../../../../../Funciones/MenuMaestros360PW.js';
import { testContable8901Config } from '../../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Inserción de duplicados - CONFIGURACIÓN (test.hgi360.com, AutContable), basada en ContableHgi360Legacy:
// intenta crear otra vez el periodo 1 del calendario (ya existe) y valida el rechazo; no crea registros.
// Ids del formulario tomados en el navegador el 03-nov-2026 con AutContable.
// No incluido: Transacciones (no está en el menú Maestros del módulo Contable).
const GRID = 'gridCalendario';
const ANYO = String(new Date().getFullYear());
const PERIODO = '1';
const FECHA_INICIAL = `${ANYO}-01-01`;
const FECHA_FINAL = `${ANYO}-01-31`;

// El rechazo se muestra como aviso dentro del formulario, no como toast
const rechazo = page => page.locator('.erp-toast, .swal2-popup, div, span, p').filter({ visible: true }).filter({ hasText: /ya existe|existe un registro/i });
const creado = page => page.locator('.erp-toast').filter({ visible: true }).filter({ hasText: /almacenad|guardad|cread/i });

test.describe('Prueba Duplicados Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Inserción Duplicados - CONFIGURACIÓN - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        await abrirMaestroConfig360(page, testContable8901Config, 'Calendario');
        await buscarEnGrid360(page, GRID, FECHA_INICIAL);
        await expect(filaGrid360(page, GRID, FECHA_INICIAL).first(), `No existe el periodo ${PERIODO} de ${ANYO} en el calendario contable; no se puede probar el duplicado`).toBeAttached({ timeout: 15000 });

        await nuevoRegistroGrid360(page, GRID);
        await llenarCampos(page, [
            { id: 'txtCalendario_Periodo', valor: PERIODO },
            { id: 'txtCalendario_Anyo', valor: ANYO }
        ]);
        await escribirFecha360(page, '#txtCalendario_FechaInicial', FECHA_INICIAL);
        await escribirFecha360(page, '#txtCalendario_FechaFinal', FECHA_FINAL);
        await page.locator('#BtnGuardarCalendario_btn').filter({ visible: true }).first().click();
        await expect(rechazo(page).first(), `Calendario: no se mostró el mensaje de registro existente para el periodo ${PERIODO} de ${ANYO}`).toBeAttached({ timeout: 15000 });
        await expect(creado(page), `Calendario: la aplicación dejó crear el periodo duplicado ${PERIODO} de ${ANYO}`).toHaveCount(0);
        if (await existe(page.locator('button.swal2-confirm').filter({ visible: true }))) {
            await page.locator('button.swal2-confirm').filter({ visible: true }).first().click();
        }

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
