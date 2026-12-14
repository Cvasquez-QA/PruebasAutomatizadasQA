import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parametros Año (Administrativo 360). Grabado en vivo el 14-dic-2026 (8902, AutAdmin).
 * El formulario cambió: Nuevo es #BtnNuevoParametrosAno, el año es #txtParametrosAno_Ano (antes _Año), Cargar es
 * #BtnCargarParametrosAno_btn, Guardar #BtnGuardarParametrosAno_btn y la lista #PnlGridParametrosAno (ya no #gridParametrosAno).
 * 2023 no existe en 8902 (hay 2010-2022 y 2024-2026), así que se crea, se edita y se elimina.
 * Mensajes: "Registro almacenado con éxito", "Registro actualizado con éxito", "Registro eliminado con éxito".
 * Cargar 2023 trae por defecto Adm=12, Con=13, SalaMini=1.160.000, AuxTransporte=140.606, ValorUVT=42.412,
 * Pension 16%, Sena 2%, Salud 12,5%, Esap 0%, Ccf 4%, MinEdu 0%, Ibcf 3%, PensionE 4%, SaludE 4%.
 */
const ANO = '2023';
const MAYORES_QUE_CERO = ['Adm', 'Con', 'SalaMini', 'AuxTransporte', 'ValorUVT', 'Pension', 'Sena', 'Salud', 'Ccf', 'Ibcf', 'PensionE', 'SaludE'];
const EN_CERO = ['Esap', 'MinEdu'];

const numero = texto => Number(String(texto).replace(/[%\s]/g, '').replace(/\./g, '').replace(',', '.'));

async function validarValoresPorDefecto(page) {
    await page.locator('#BtnCargarParametrosAno_btn').filter({ visible: true }).first().click();
    const adm = page.locator('#txtParametrosAno_Adm .dx-texteditor-input').first();
    await expect.poll(async () => numero(await adm.inputValue()), { message: 'Cargar no trajo los valores del año', timeout: 15000 }).toBeGreaterThan(0);
    for (const campo of MAYORES_QUE_CERO) {
        const valor = numero(await page.locator(`#txtParametrosAno_${campo} .dx-texteditor-input`).first().inputValue());
        expect(valor, `${campo} debería ser mayor que 0`).toBeGreaterThan(0);
    }
    for (const campo of EN_CERO) {
        const valor = numero(await page.locator(`#txtParametrosAno_${campo} .dx-texteditor-input`).first().inputValue());
        expect(valor, `${campo} debería estar en 0`).toBe(0);
    }
}

const MAESTRO = {
    modulo: 'Herramientas',
    opcion: 'Parametros Año',
    grid: '#PnlGridParametrosAno',
    btnNuevo: '#BtnNuevoParametrosAno',
    formulario: '#PnlGestionParametrosAno',
    btnGuardar: '#BtnGuardarParametrosAno_btn',
    codigo: ANO,
    crear: [{ id: 'txtParametrosAno_Ano', valor: ANO }],
    antesDeGuardar: validarValoresPorDefecto,
    editar: [{ id: 'txtParametrosAno_ValorUVT', valor: '42413' }],
    textoCreado: ANO,
    textoEditado: ANO
};

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await ejecutarCrudMaestroContable360(page, MAESTRO);
    await cerrarSesion360(page);
}

test.describe('Prueba ParametrosAño - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD y valores por defecto ParametrosAño - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba ParametrosAño - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD y valores por defecto ParametrosAño - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig);
    });
});
