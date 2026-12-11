import { test, expect } from '@playwright/test';
import { guardarYConfirmar } from '../../../../../Funciones/HelpersMaestros360PW.js';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirUtilitarios360,
    buscarEnGrid360,
    accionFilaGrid360,
    guardarPopup360,
    existe
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../../../../Funciones/MenuMaestros360PW.js';
import { aviso360, elegirRegistro360, escribirEnPopup360, cerrarToasts360 } from '../../../../../Funciones/HelpersNomina360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Utilitarios > Cambio Salarios (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy: incrementa el
// salario del empleado por porcentaje, por valor y por rango de salario, y valida cada cambio en el contrato.
// A diferencia de la legacy, al final restaura el salario original editando el contrato (aunque la prueba falle).
const ID_EMPLEADO = '1000099598';
const INCREMENTO_PORCENTAJE = 10;
const INCREMENTO_VALOR = 1000000;
const GRID = 'gridEmpleados';
const GRID_CONTRATOS = 'gridEmpleadosContratos';

const filaContrato = page => page.locator(`#${GRID_CONTRATOS} tr.dx-data-row`).filter({ visible: true }).nth(0);
const btnCerrarEmpleado = page => page.locator('#BtnCancelarEmpleado').filter({ visible: true });
const btnConfirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });
const resultado = page => aviso360(page, /Empleados actualizados:\s*1\b/i);

const aNumero = texto => parseFloat(String(texto).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'));

async function abrirContratoEmpleado(page) {
    await abrirMaestroConfig360(page, testNominaConfig, 'Empleados');
    await buscarEnGrid360(page, GRID, ID_EMPLEADO);
    await accionFilaGrid360(page, GRID, ID_EMPLEADO, 'Editar');
    await page.locator('#tabs_Empleado_Laboral').filter({ visible: true }).first().click();
    await expect(filaContrato(page).first(), `El empleado ${ID_EMPLEADO} no tiene contratos`).toBeAttached({ timeout: 15000 });
}

async function cerrarEmpleado(page) {
    const grid = page.locator(`#${GRID}`).filter({ visible: true });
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
    await cerrarPestana360(page);
}

/** Salario del primer contrato del empleado (columna "Salario" del grid de contratos). */
async function leerSalario(page) {
    await abrirContratoEmpleado(page);
    const cabeceras = page.locator(`#${GRID_CONTRATOS} .dx-header-row td`).filter({ visible: true });
    let columna = -1;
    for (let i = 0; i < await cabeceras.count(); i++) {
        if ((await cabeceras.nth(i).innerText()).trim() === 'Salario') {
            columna = i;
        }
    }
    expect(columna, 'No se encontró la columna Salario en los contratos').toBeGreaterThanOrEqual(0);
    const salario = Math.round(aNumero(await filaContrato(page).locator('td').nth(columna).innerText()));
    await cerrarEmpleado(page);
    return salario;
}

/** Abre Cambio Salarios, elige el empleado, aplica el incremento y espera "Empleados actualizados: 1". */
async function aplicarIncremento(page, { porcentaje = null, valor = null, desde = null, hasta = null }) {
    await abrirUtilitarios360(page, 'Cambio Salarios');
    await expect(page.locator('#cambioSalarios_BtnGenerar').filter({ visible: true }).first(), 'No se abrió Utilitarios > Cambio Salarios').toBeAttached({ timeout: 20000 });
    await elegirRegistro360(page, '#txt_lista_CambioSalarios_Empleado', ID_EMPLEADO);
    // Pegado: al escribir carácter por carácter el NumberBox con formato corta los valores grandes (3200000 queda 3.200)
    const escribir = async (id, texto) => {
        await page.locator(`#${id} .dx-texteditor-input`).first().fill(String(texto));
        await page.keyboard.press('Tab');
    };
    if (porcentaje !== null) {
        await escribir('txt_CambioSalarios_Porcentaje', porcentaje);
    } else {
        await page.locator('#rg_CambioSalarios_TipoIncremento .dx-radiobutton').filter({ hasText: 'Valor' }).first().click();
        await escribir('txt_CambioSalarios_Valor', valor);
    }
    if (desde !== null) {
        await escribir('txt_CambioSalarios_SalarioInicial', desde);
        await escribir('txt_CambioSalarios_SalarioFinal', hasta);
    }
    await page.locator('#cambioSalarios_BtnGenerar').filter({ visible: true }).first().click();

    // Antes del resultado puede pedir confirmación
    const pregunta = page.locator('.swal2-popup, .dx-dialog').filter({ visible: true })
        .filter({ hasNotText: /Empleados actualizados/i });
    const confirmarPregunta = pregunta.locator('button.swal2-confirm, .dx-button').filter({ hasText: /^\s*(S[ií]|Aceptar|Confirmar|OK)\b/i });
    const inicio = Date.now();
    while (!await existe(resultado(page)) && Date.now() - inicio < 30000) {
        if (await existe(confirmarPregunta)) {
            await confirmarPregunta.nth(0).click();
        }
        await page.waitForTimeout(500);
    }
    await expect(resultado(page).first(), 'Cambio Salarios no confirmó "Empleados actualizados: 1"').toBeAttached();
    const aceptar = resultado(page).locator('button.swal2-confirm');
    if (await existe(aceptar)) {
        await aceptar.first().click();
    }
    await page.waitForTimeout(1500);
    await cerrarPestana360(page);
}

/** Deja el salario del contrato en el valor indicado (Editar contrato > IntSalarioActual > Guardar). */
async function restaurarSalario(page, salario) {
    await abrirContratoEmpleado(page);
    await filaContrato(page).locator('[aria-label="Editar"]').nth(0).click();
    await escribirEnPopup360(page, 'IntSalarioActual', salario);
    await guardarPopup360(page);
    await guardarYConfirmar(page, 'BtnGuardarEmpleado', /almacenad|guardad|actualizad/i, `Restaurar salario de ${ID_EMPLEADO}`);
    await cerrarEmpleado(page);
}

test.describe('Prueba Cambio Salarios Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Cambio Salarios - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        const salarioInicial = await leerSalario(page);
        expect(salarioInicial, `No se pudo leer el salario de ${ID_EMPLEADO}`).toBeGreaterThan(0);

        try {
            await aplicarIncremento(page, { porcentaje: INCREMENTO_PORCENTAJE });
            const despuesPorcentaje = await leerSalario(page);
            expect(despuesPorcentaje, `El salario no refleja el incremento del ${INCREMENTO_PORCENTAJE}%`).toEqual(Math.round(salarioInicial * (1 + INCREMENTO_PORCENTAJE / 100)));

            await aplicarIncremento(page, { valor: INCREMENTO_VALOR });
            const despuesValor = await leerSalario(page);
            expect(despuesValor, `El salario no refleja el incremento de ${INCREMENTO_VALOR}`).toEqual(despuesPorcentaje + INCREMENTO_VALOR);

            await aplicarIncremento(page, { valor: INCREMENTO_VALOR, desde: despuesValor, hasta: despuesValor + 1 });
            const despuesRango = await leerSalario(page);
            expect(despuesRango, `El salario no refleja el incremento de ${INCREMENTO_VALOR} por rango de salario`).toEqual(despuesValor + INCREMENTO_VALOR);
        } finally {
            await restaurarSalario(page, salarioInicial);
        }

        expect(await leerSalario(page), `No se restauró el salario original de ${ID_EMPLEADO}`).toEqual(salarioInicial);
        await cerrarSesion360(page);
    });
});
