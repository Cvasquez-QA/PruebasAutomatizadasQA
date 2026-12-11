import { test, expect } from '@playwright/test';
import { llenarCampos } from '../../../../../Funciones/HelpersMaestros360PW.js';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirProcesos360,
    elegirEnLookup360
} from '../../../../../Funciones/HelpersHgi360PW.js';
import {
    abrirYCerrarLista360,
    escribirFechaNomina360,
    leerFechaNomina360,
    leerNumeroNomina360,
    sumarDiasNomina360,
    validarAviso360
} from '../../../../../Funciones/HelpersNomina360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Procesos > Vacaciones Masivas (test.hgi360.com, AutNomina), basada en NominaHgi360Legacy: valida el
// cálculo de días y fechas y carga los empleados del centro de costo. En legacy Grabar y Anular mostraban
// "disponible próximamente"; en Web ya están implementados y el grid trae empleados desde que se abre la
// pantalla, así que pulsarlos grabaría o anularía vacaciones reales: no se pulsan.
const FECHA_ACUMULADO_HASTA = '2026-06-23';
const FECHA_INICIO = '2026-06-20';
const MESES = '1';
const DIAS_VACACIONES = 5;
const CCOSTO = '07 - Q.A';
const radio = (page, texto) => page.locator('#RgVacMas_TipoLiquidacion .dx-radiobutton').filter({ hasText: texto });

test.describe('Prueba Vacaciones Masivas Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Vacaciones Masivas - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await abrirProcesos360(page, 'Vacaciones Masivas');
        await expect(page.locator('#TxtVacMas_Sucursal').filter({ visible: true }).first(), 'No se abrió Procesos > Vacaciones Masivas').toBeAttached({ timeout: 20000 });

        for (const lista of ['#TxtVacMas_Sucursal', '#TxtVacMas_CCosto', '#TxtVacMas_SubCCosto', '#TxtVacMas_Empleado']) {
            await abrirYCerrarLista360(page, lista);
        }
        await escribirFechaNomina360(page, '#TxtVacMas_FechaAcumuladoHasta', FECHA_ACUMULADO_HASTA);
        await llenarCampos(page, [{ id: 'NumVacMas_Meses', valor: MESES }]);
        await radio(page, 'Básico').first().click();
        await radio(page, 'Promedio').first().click();
        await escribirFechaNomina360(page, '#TxtVacMas_FechaInicio', FECHA_INICIO);
        await llenarCampos(page, [{ id: 'NumVacMas_DiasVac', valor: String(DIAS_VACACIONES) }]);
        await page.waitForTimeout(1500);

        const diasConPrima = DIAS_VACACIONES + 1;
        expect(await leerNumeroNomina360(page, '#NumVacMas_DiasDis'), 'Días disfrutados no coincide con los días de vacaciones').toEqual(DIAS_VACACIONES);
        expect(await leerNumeroNomina360(page, '#NumVacMas_DiasCom'), 'Días compensados debería ser 0').toEqual(0);
        expect(await leerNumeroNomina360(page, '#NumVacMas_DiasPVac'), 'Días pagados de vacaciones no es el esperado').toEqual(diasConPrima);
        expect(await leerNumeroNomina360(page, '#NumVacMas_DiasPDis'), 'Días pagados disfrutados no es el esperado').toEqual(diasConPrima);
        expect(await leerNumeroNomina360(page, '#NumVacMas_DiasPCom'), 'Días pagados compensados debería ser 0').toEqual(0);

        const fechaFinal = sumarDiasNomina360(FECHA_INICIO, DIAS_VACACIONES);
        expect(await leerFechaNomina360(page, '#TxtVacMas_FechaFinal'), `La fecha final no es ${DIAS_VACACIONES} días después del inicio`).toEqual(fechaFinal);
        expect(await leerFechaNomina360(page, '#TxtVacMas_FechaRegreso'), 'La fecha de regreso no es un día después de la fecha final').toEqual(sumarDiasNomina360(fechaFinal, 1));

        await elegirEnLookup360(page, '#TxtVacMas_CCosto', CCOSTO);
        await page.locator('#BtnVacMas_CargarEmpleados').filter({ visible: true }).first().click();
        await validarAviso360(page, /proceso realizado/i, 'No se mostró el mensaje de proceso realizado al cargar empleados');
        await expect(page.locator('#gridVacacionesMasivas tr.dx-data-row').first(), 'La grilla no trae información de empleados').toBeAttached();

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
