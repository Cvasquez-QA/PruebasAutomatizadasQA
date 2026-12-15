import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirProcesos360
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { abrirYCerrarLista360, escribirFechaNomina360, validarAviso360 } from '../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Procesos > Liquidación Definitiva Masiva (test.hgi360.com, AutNomina), basada en NominaHgi360Legacy.
// En legacy Calcular, Grabar, Anular y Cargar en Nómina mostraban "aún no está implementado"; en Web ya
// están implementados y con empleados cargados liquidarían (retirarían) empleados reales, por eso solo se
// pulsa Grabar sin datos y se valida su mensaje. Sucursal, CCosto, SubCCosto y Empleado son dropdownbox.
const FECHA_LIQUIDACION = '2026-06-25';
const SIN_FECHA_RETIRO = /fecha de retiro no debe estar en blanco/i;

const radio = (page, texto) => page.locator('#RgLiqDefMas_TipoLiquidacion .dx-radiobutton').filter({ hasText: texto });

test.describe('Prueba Liquidacion Definitiva Masiva Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Liquidacion Definitiva Masiva - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirProcesos360(page, 'Liquidación Definitiva Masiva');
        await expect(page.locator('#TxtLiqDefMas_Sucursal').filter({ visible: true }).first(), 'No se abrió Procesos > Liquidación Definitiva Masiva').toBeAttached({ timeout: 20000 });

        await page.locator('#BtnLiqDefMas_Grabar').filter({ visible: true }).first().click();
        await validarAviso360(page, SIN_FECHA_RETIRO, 'Grabar sin datos no pidió la fecha de retiro');

        for (const lista of ['#TxtLiqDefMas_Sucursal', '#TxtLiqDefMas_CCosto', '#TxtLiqDefMas_SubCCosto', '#TxtLiqDefMas_Empleado']) {
            await abrirYCerrarLista360(page, lista);
        }
        for (const fecha of ['#TxtLiqDefMas_FechaRetiro', '#TxtLiqDefMas_FechaAcumulados', '#TxtLiqDefMas_FechaUltimoAno']) {
            await escribirFechaNomina360(page, fecha, FECHA_LIQUIDACION);
        }
        await radio(page, 'Promedio').first().click();
        await radio(page, 'Básico').first().click();
        await page.locator('#ChkLiqDefMas_Prima .dx-checkbox-icon').first().click();
        await page.locator('#ChkLiqDefMas_Indemnizacion .dx-checkbox-icon').first().click();
        await page.locator('#ChkLiqDefMas_CesantiasAnt .dx-checkbox-icon').first().click();
        await page.locator('#ChkLiqDefMas_IntCesantiasAnt .dx-checkbox-icon').first().click();

        await page.locator('#BtnLiqDefMas_CargarEmpleados').filter({ visible: true }).first().click();
        await expect(page.locator('tr.dx-data-row').filter({ visible: true }).first(), 'La grilla no trae información de empleados').toBeAttached({ timeout: 30000 });

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
