import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import { testNominaConfig, testHappgiNominaConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** INC081 - El maestro de Empleados (Nómina) muestra los campos de información personal, laboral y de nómina. */

const EMPLEADO = '1000099598';
const CAMPOS = {
    General: ['panelEmpleadoFotoPreview', 'txtEmpleado_CiudadNac', 'txtEmpleado_FechaNac', 'txtEmpleado_CiudadResidencia',
        'txtEmpleado_Telefono', 'txtEmpleado_Celular', 'txtEmpleado_EstadoCivil', 'txtEmpleado_Conyuge',
        'txtEmpleado_Escolaridad', 'txtEmpleado_NumHijos', 'txtEmpleado_TipoSangre', 'txtEmpleado_Vivienda',
        'txtEmpleado_Vehiculo', 'txtEmpleado_TipoIdAnt', 'txtEmpleado_IdentificacionAnt'],
    Laboral: ['txtEmpleado_Cargo', 'txtEmpleado_Regimen', 'txtEmpleado_Sucursal', 'txtEmpleado_CCosto',
        'txtEmpleado_SubCCosto', 'txtEmpleado_Puesto', 'txtEmpleado_UpcAdicional', 'txtEmpleado_ValorHora',
        'txtEmpleado_BeneficiarioPacto', 'txtEmpleado_CondicionEspecial', 'txtEmpleado_Marcado',
        'txtEmpleado_Pignoracion', 'txtEmpleado_ExtranjeroNoPension', 'txtEmpleado_ColombianoExterior'],
    Nomina: ['txtEmpleado_CiudadBanco', 'txtEmpleado_CodigoBanco', 'txtEmpleado_FondoPension',
        'txtEmpleado_FondoCesantias', 'txtEmpleado_EPS', 'txtEmpleado_CCF', 'txtEmpleado_TarifaArl',
        'txtEmpleado_SubActividad', 'txtEmpleado_ReteProcedimiento', 'txtEmpleado_ReteDevengado',
        'txtEmpleado_ReteApSalud', 'txtEmpleado_ReteApPension', 'txtEmpleado_ReteApVolPension',
        'txtEmpleado_ReteApAfc', 'txtEmpleado_ReteMPre', 'txtEmpleado_ReteEdViv', 'txtEmpleado_ReteConRentaEx',
        'txtEmpleado_RetePorcentaje', 'txtEmpleado_ReteAudita', 'txtEmpleado_RetePersCargo',
        'txtEmpleado_ReteDeclRenta', 'Panel_EmpleadosSalarios']
};

async function camposNoVisibles(page, ids) {
    return page.evaluate(lista => lista.filter(id => {
        const nodo = document.getElementById(id);
        return !nodo || !nodo.getClientRects().length;
    }), ids);
}

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await abrirMaestros360(page, 'Empleados');
    await buscarEnGrid360(page, 'gridEmpleados', EMPLEADO);
    await page.waitForTimeout(2000);
    await accionFilaGrid360(page, 'gridEmpleados', EMPLEADO, 'Editar');
    await expect(page.locator('[id^="txtEmpleado_"]').filter({ visible: true }).first(),
        `No abrió la edición del empleado ${EMPLEADO}`).toBeAttached({ timeout: 15000 });

    const faltantes = [];
    for (const [pestana, ids] of Object.entries(CAMPOS)) {
        const tab = page.locator(`#tabs_Empleado_${pestana}`).filter({ visible: true });
        if (await tab.count()) {
            await tab.click();
            await page.waitForTimeout(1500);
        }
        faltantes.push(...(await camposNoVisibles(page, ids)).map(id => `${pestana}: ${id}`));
    }
    const cancelar = page.locator('[id^="BtnCancelarEmpleado"]').filter({ visible: true });
    if (await cancelar.count()) {
        await cancelar.first().click();
    }
    await cerrarPestana360(page);
    expect(faltantes.join(', '), `No se encontraron los campos: ${faltantes.join(', ')}`).toBe('');
    await cerrarSesion360(page);
}

test.describe('INC081 Campos Maestro Empleados Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('INC081 Campos Maestro Empleados Nomina - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testNominaConfig);
    });
});

test.describe.skip('INC081 Campos Maestro Empleados Nomina Happgi', () => {
    test('INC081 Campos Maestro Empleados Nomina Happgi', async ({ page }) => {
        await page.goto(testHappgiNominaConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});