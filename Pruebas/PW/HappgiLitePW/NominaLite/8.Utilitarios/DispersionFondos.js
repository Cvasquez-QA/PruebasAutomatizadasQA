import { miHappgiNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirUtilitarios,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../Funciones/HelpersHappgiPW.js';

const BANCO = '07 - AHORROS BANCOLOMBIA';
const ENTIDAD = '07 - BANCOLOMBIA';
const OPCION_GENERAL = '0 - GENERAL';

const probarDispersionFondos = async (page, config, ingresar) => {
    await ingresar(page, config);
    await abrirUtilitarios(page, 'DISPERSIÓN DE FONDOS');
    await page.locator('#txt_lista_DispersionFondo_Banco .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: BANCO
        })
        .nth(9)
        .click();

    await page
        .locator('#txt_lista_DispersionFondo_Entidad div')
        .filter({
            hasText: 'Todos'
        })
        .nth(1)
        .click();

    await page
        .locator('div')
        .filter({
            hasText: ENTIDAD
        })
        .nth(9)
        .click();

    await page
        .locator('#txt_lista_DispersionFondo_Empleado div')
        .filter({
            hasText: 'Todos'
        })
        .nth(1)
        .click();

    await page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input').first().click();

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        config.idEmpleado,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: `${config.idEmpleado} - ${config.nombreEmpleado}`
        })
        .nth(9)
        .click();

    await page
        .locator('#txt_lista_DispersionFondo_Sucursal div')
        .filter({
            hasText: 'Todos'
        })
        .nth(1)
        .click();

    await page
        .locator('div')
        .filter({
            hasText: OPCION_GENERAL
        })
        .nth(29)
        .click();

    await page
        .locator('#txt_lista_DispersionFondo_cCosto div')
        .filter({
            hasText: 'Todos'
        })
        .nth(1)
        .click();

    await page
        .locator('div')
        .filter({
            hasText: OPCION_GENERAL
        })
        .nth(39)
        .click();

    await page
        .locator('#txt_lista_DispersionFondo_subcCosto div')
        .filter({
            hasText: 'Todos'
        })
        .nth(1)
        .click();

    await page
        .locator('div')
        .filter({
            hasText: OPCION_GENERAL
        })
        .nth(49)
        .click();

    await page.locator('#dispersionFondo_General .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnConsultarDispersionFondos span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await expect(
        page
            .locator('#dispersionFondo_GridConsignacionElectronica td')
            .filter({
                hasText: config.idEmpleado
            })
            .first(),
        'No se encontró el registro en el grid'
    ).toBeAttached();

    await page.locator('#dispersionFondo_MatricularCuentas .dx-checkbox-icon').first().click();

    await page
        .locator('#DispersionFondo_BtnGenerarPlano span')
        .filter({
            hasText: 'Generar plano'
        })
        .first()
        .click();

    await page.waitForTimeout(5000);
    await cerrarSesion(page);
};

test.describe('Prueba Dispersion Fondos Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Dispersion Fondos - Nomina', async ({ page }) => {
        await probarDispersionFondos(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Dispersion Fondos Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Dispersion Fondos - Nomina', async ({ page }) => {
        await probarDispersionFondos(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
