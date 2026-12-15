import { test, expect } from '@playwright/test';
import { llenarCampos } from '../../../../../Funciones/HelpersMaestros360PW.js';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirNominaE360,
    escribir, existe
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { elegirEnLista360 } from '../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// NominaE > Envio (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy: en ambiente de
// habilitación envía el documento del empleado de prueba y valida que aparezca en Consulta.
// La opción es "2 - Habilitación", pero el campo solo muestra "Habilitación".
const AMBIENTE_HABILITACION = /Habilitaci[oó]n/i;
// Empleado que liquida 4.Procesos/LiquidacionDePeriodo.js (el idEmpleado de la configuración no existe en 8902)
const ID_EMPLEADO = '1000099598';
const ID_SET_ENVIO = '1';

const btnCargar = page => page.locator('#BtnConsultarDocumentosNominaElectronica').filter({ visible: true });
const gridVisible = page => page.locator('[id^="ListagridDocumentosNominaElectronica"]').filter({ visible: true });

// En "Consulta" no hay IdSet ni botón de cargar: los enviados se cargan al elegir el ambiente
async function cargarDocumentos(page, idSet = null) {
    await elegirEnLista360(page, '#Documentos_Electronicos_Ambiente', AMBIENTE_HABILITACION);
    if (idSet !== null) {
        await llenarCampos(page, [{ id: 'Documentos_NominaElectronica_IdSetDian', valor: idSet }]);
        await btnCargar(page).first().click();
    }
    await expect(gridVisible(page).locator('tr.dx-data-row, .dx-datagrid-nodata').filter({ visible: true }).first(), 'El grid de documentos no terminó de cargar').toBeAttached({ timeout: 30000 });
}

async function buscarEmpleado(page, empleado) {
    const buscador = gridVisible(page).locator('.dx-datagrid-search-panel .dx-texteditor-input');
    if (await existe(buscador)) {
        await escribir(buscador, empleado);
        await page.waitForTimeout(2000);
    }
    return gridVisible(page).locator('tr.dx-data-row').filter({ hasText: empleado });
}

test.describe('Prueba Nomina E Envio - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Enviar NominaE - Test Hgi360 Standard', async ({ page }) => {
        const empleado = ID_EMPLEADO;
        await ingresarAplicacion(page, testNomina8901Config);

        await abrirNominaE360(page, 'Envio');
        await expect(page.locator('#Documentos_Electronicos_Ambiente').filter({ visible: true }).first(), 'No se abrió NominaE > Envio').toBeAttached({ timeout: 20000 });
        await cargarDocumentos(page, ID_SET_ENVIO);
        const filaEnvio = await buscarEmpleado(page, empleado);
        if (await existe(filaEnvio, 5000)) {
            await filaEnvio.locator('.dx-checkbox-icon').nth(0).click();
            await page.locator('#BtnEnvioDianEnvios').filter({ visible: true }).first().click();
            await page.waitForTimeout(5000);
            if (await existe(page.locator('button.swal2-confirm').filter({ visible: true }))) {
                await page.locator('button.swal2-confirm').filter({ visible: true }).first().click();
                await page.waitForTimeout(3000);
            }
        } else {
            console.log(`El empleado ${empleado} no tiene documentos pendientes de envío; se valida solo la consulta`);
        }
        await cerrarPestana360(page);

        await abrirNominaE360(page, 'Envio');
        await page.locator('#tabs_documento_Consulta').filter({ visible: true }).first().click({ timeout: 20000 });
        await page.waitForTimeout(2000);
        await cargarDocumentos(page);
        await expect((await buscarEmpleado(page, empleado)).first(), `El documento del empleado ${empleado} no aparece en la consulta de enviados`).toBeAttached({ timeout: 15000 });

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
