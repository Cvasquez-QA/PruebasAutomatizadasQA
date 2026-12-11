import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirUtilitarios360,
    elegirEnLookup360
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Utilitarios > Biométrico (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy.
// Conectar y Crear Empleados aún no están implementados en la aplicación: se valida el aviso.
const DISPOSITIVO = '1 - Lector1';
const PERFILES = ['UsuarioAdministrador', 'UsuarioEnrolador', 'UsuarioNormal', 'UsuarioSupervisor'];
const NO_IMPLEMENTADO = /no est[aá] implementado/i;

const aviso = (page, texto) => page.locator('.erp-toast, .swal2-popup').filter({ visible: true }).filter({ hasText: texto });
const filasGrid = page => page.locator('#GridNomBiometrico_Empleados tr.dx-data-row');

test.describe('Prueba Biometrico Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Biometrico - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await abrirUtilitarios360(page, 'Biométrico');
        await expect(page.locator('#TxtNomBiometrico_Dispositivo').filter({ visible: true }).first(), 'No se abrió Utilitarios > Biométrico').toBeAttached({ timeout: 20000 });

        await elegirEnLookup360(page, '#TxtNomBiometrico_Dispositivo', DISPOSITIVO);
        await page.locator('#TxtNomBiometrico_Perfil').locator('.dx-dropdowneditor-icon, .dx-lookup-field').nth(0).click();
        await page.waitForTimeout(1500);
        for (const perfil of PERFILES) {
            await expect(page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').filter({ hasText: perfil }).first(), `No está el perfil ${perfil}`).toBeAttached();
        }
        await page.keyboard.press('Escape');
        await page.locator('#BtnNomBiometrico_CargarEmpleados').filter({ visible: true }).first().click();
        await expect(filasGrid(page).first(), 'La grilla no trae información de empleados').toBeAttached({ timeout: 20000 });

        await page.locator('#BtnNomBiometrico_Conectar').filter({ visible: true }).first().click();
        await expect(aviso(page, NO_IMPLEMENTADO).first(), 'No se mostró el mensaje de Conectar no implementado').toBeAttached({ timeout: 10000 });
        await expect(aviso(page, NO_IMPLEMENTADO), 'El aviso de Conectar no se cerró').toHaveCount(0, { timeout: 20000 });
        await page.locator('#BtnNomBiometrico_CrearEmpleados').filter({ visible: true }).first().click();
        await expect(aviso(page, NO_IMPLEMENTADO).first(), 'No se mostró el mensaje de Crear Empleados no implementado').toBeAttached({ timeout: 10000 });

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
