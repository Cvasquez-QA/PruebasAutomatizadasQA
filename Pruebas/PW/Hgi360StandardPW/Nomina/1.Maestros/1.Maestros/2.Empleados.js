import { test, expect } from '@playwright/test';
import { llenarCampos, guardarYConfirmar } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    buscarEnGrid360,
    filaGrid360,
    accionFilaGrid360,
    eliminarFilaGrid360,
    escribirCampoPopup360,
    guardarPopup360,
    existe, textoExacto
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../../../../../Funciones/MenuMaestros360PW.js';
import { elegirEnPopup360, elegirEnSelectBox360, elegirRegistro360, cerrarToasts360, escribirEnPopup360, existeConEspera360 } from '../../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Maestros > Empleados (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy: crea el empleado,
// le agrega el contrato 1A, borra el contrato y borra el empleado.
// Se usa un código propio y no testNomina8901Config.idEmpleado, que lo usan Liquidación y NominaE.
const GRID = 'gridEmpleados';
const GRID_CONTRATOS = 'gridEmpleadosContratos';
const EMPLEADO = {
    id: '111111199',
    nombre: testNomina8901Config.nombEmpleado,
    apellido1: testNomina8901Config.apellido1Empleado,
    apellido2: testNomina8901Config.apellido2Empleado
};
const GUARDADO = /almacenad|guardad|cread|actualizad/i;

const GENERAL = [
    { id: 'txtEmpleado_Id', valor: EMPLEADO.id },
    { id: 'txtEmpleado_TipoId', tipo: 'lookup', opcion: 'Cedula de Ciudadania' },
    { id: 'txtEmpleado_PNombre', valor: EMPLEADO.nombre },
    { id: 'txtEmpleado_PApellido', valor: EMPLEADO.apellido1 },
    { id: 'txtEmpleado_SApellido', valor: EMPLEADO.apellido2 },
    { id: 'txtEmpleado_Direccion', valor: 'cra48 77c-06' },
    { id: 'txtEmpleados_Mail', valor: 'correoprueba@hotmail.com' }
];
const LABORAL = [
    { id: 'txtEmpleado_Turno', tipo: 'lookup', opcion: /GENERAL/ },
    { id: 'txtEmpleado_Ciudad', tipo: 'lookup', filtro: '05001', opcion: /05001/ },
    { id: 'txtEmpleado_Horas_Diaras', valor: '5' },
    { id: 'txtEmpleado_TipoSalario', tipo: 'lookup', opcion: /^\s*F\b/ },
    { id: 'txtEmpleado_SubTipoCotizante', tipo: 'lookup', opcion: /Independiente pensionado por vejez activo/ },
    { id: 'txtEmpleado_SalarioIntegral', tipo: 'check' },
    { id: 'txtEmpleado_SubsidioTransporte', tipo: 'check' },
    { id: 'txtEmpleado_RiesgoAFP', tipo: 'check' }
];
const NOMINA = [
    { id: 'txtEmpleado_FormaPago', tipo: 'lookup', opcion: /Transferencia/ },
    { id: 'txtEmpleado_Cuenta', valor: '2400000001' }
];
const TIPO_CUENTA = /Ahorros/i;
const ENTIDAD_FINANCIERA = 'BANCOLOMBIA';
const CONTRATO = {
    codigo: '1',
    tipo: 'Fijo',
    cotizante: 'Independiente',
    vinculacion: 'Contrato Laboral',
    salario: '2000000',
    ingreso: '2026-01-01',
    vence: '2026-12-12',
    retiro: '2026-12-13',
    motivo: 'PruebaQA'
};

const pestana = (page, nombre) => page.locator(`#tabs_Empleado_${nombre}`).filter({ visible: true });
const btnCerrarEmpleado = page => page.locator('#BtnCancelarEmpleado').filter({ visible: true });
const btnConfirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });
const filaContrato = (page, codigo) => page.locator(`#${GRID_CONTRATOS} tr.dx-data-row`).filter({ visible: true })
    .locator('td').filter({ hasText: textoExacto(codigo) }).locator('xpath=ancestor::tr[1]');

/** Cierra el formulario y espera a volver al grid (después de guardar, Cerrar queda deshabilitado unos segundos). */
async function cerrarEmpleado(page) {
    const grid = page.locator(`[data-testid="${GRID}"], #${GRID}`).filter({ visible: true });
    await cerrarToasts360(page);
    const inicio = Date.now();
    while (!await existe(grid) && Date.now() - inicio < 30000) {
        if (await existe(btnConfirmar(page))) {
            await btnConfirmar(page).first().click();
        } else if (await existe(btnCerrarEmpleado(page)) && !(await btnCerrarEmpleado(page).first().evaluate((el, c) => el.classList.contains(c), 'dx-state-disabled'))) {
            await btnCerrarEmpleado(page).first().click();
        }
        await page.waitForTimeout(1000);
    }
    await expect(grid.first(), 'El formulario de Empleados no se cerró').toBeAttached();
}

async function eliminarContrato(page, codigo) {
    const fila = filaContrato(page, codigo);
    await fila.locator('[aria-label="Eliminar"]').nth(0).click();
    await btnConfirmar(page).first().click();
    await expect(fila, `El contrato ${codigo} sigue en el empleado después de eliminarlo`).toHaveCount(0, { timeout: 15000 });
}

/** Borra el empleado de una ejecución anterior (primero sus contratos, si los tiene). */
async function eliminarEmpleadoSiExiste(page) {
    await buscarEnGrid360(page, GRID, EMPLEADO.id);
    if (!await existeConEspera360(page, filaGrid360(page, GRID, EMPLEADO.id), 8000)) {
        return;
    }
    await accionFilaGrid360(page, GRID, EMPLEADO.id, 'Editar');
    await pestana(page, 'Laboral').first().click();
    await existeConEspera360(page, page.locator(`#${GRID_CONTRATOS} tr.dx-data-row`).filter({ visible: true }), 5000);
    for (let i = 0; i < 5 && await existe(page.locator(`#${GRID_CONTRATOS} tr.dx-data-row`).filter({ visible: true })); i++) {
        const codigo = await page.locator(`#${GRID_CONTRATOS} tr.dx-data-row`).filter({ visible: true }).nth(0).locator('td').nth(1).innerText();
        await eliminarContrato(page, codigo.trim());
    }
    await cerrarEmpleado(page);
    await buscarEnGrid360(page, GRID, EMPLEADO.id);
    await eliminarFilaGrid360(page, GRID, EMPLEADO.id);
}

test.describe('Prueba Empleados CRUD Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Empleados CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirMaestroConfig360(page, testNomina8901Config, 'Empleados');
        await eliminarEmpleadoSiExiste(page);

        // Crear
        await page.locator('[aria-label="Nuevo"]').filter({ visible: true }).nth(0).click();
        await expect(page.locator('#txtEmpleado_Id').filter({ visible: true }).first(), 'No se abrió el formulario de Empleados').toBeAttached({ timeout: 15000 });
        await llenarCampos(page, GENERAL);
        await page.locator('#txtEmpleado_Sexo .dx-radiobutton').nth(0).click();
        await pestana(page, 'Laboral').first().click();
        await llenarCampos(page, LABORAL);
        await pestana(page, 'Nomina').first().click();
        await llenarCampos(page, NOMINA);
        await elegirEnSelectBox360(page, '#txtEmpleado_TipoCuenta', TIPO_CUENTA);
        await elegirRegistro360(page, '#txtEmpleado_EntidadFinanciera', ENTIDAD_FINANCIERA);
        await guardarYConfirmar(page, 'BtnGuardarEmpleado', GUARDADO, `Crear empleado ${EMPLEADO.id}`);
        await cerrarEmpleado(page);
        await buscarEnGrid360(page, GRID, EMPLEADO.id);
        await expect(filaGrid360(page, GRID, EMPLEADO.id).first(), `No se creó el empleado ${EMPLEADO.id}`).toBeAttached({ timeout: 15000 });

        // Contrato
        await accionFilaGrid360(page, GRID, EMPLEADO.id, 'Editar');
        await pestana(page, 'Laboral').first().click();
        await page.locator(`#${GRID_CONTRATOS} [aria-label="Agregar una fila"]`).filter({ visible: true }).first().click();
        await page.waitForTimeout(2000);
        await escribirCampoPopup360(page, 'IntContrato', CONTRATO.codigo);
        await elegirEnPopup360(page, 'IntTipoContrato', CONTRATO.tipo);
        await elegirEnPopup360(page, 'StrTipoCotizante', CONTRATO.cotizante);
        await elegirEnPopup360(page, 'StrTipoVinculacion', CONTRATO.vinculacion);
        await escribirEnPopup360(page, 'IntSalarioActual', CONTRATO.salario);
        await escribirCampoPopup360(page, 'datFecIngreso', CONTRATO.ingreso);
        await escribirCampoPopup360(page, 'DatVenceContrato', CONTRATO.vence);
        await escribirCampoPopup360(page, 'DatFecRetiro', CONTRATO.retiro);
        await escribirCampoPopup360(page, 'StrMotivoRetiro', CONTRATO.motivo);
        await guardarPopup360(page);
        await expect(filaContrato(page, CONTRATO.codigo).first(), `No se creó el contrato ${CONTRATO.codigo}`).toBeAttached({ timeout: 15000 });

        await eliminarContrato(page, CONTRATO.codigo);
        await cerrarEmpleado(page);

        // Eliminar
        await buscarEnGrid360(page, GRID, EMPLEADO.id);
        await eliminarFilaGrid360(page, GRID, EMPLEADO.id);
        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
