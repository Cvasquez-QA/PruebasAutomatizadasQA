import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    cerrarPestana,
    eliminarRegistroSiExiste,
    escribir,
    existe,
    seleccionarOpcion
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Comprobantes. Revisado en vivo el 14-dic-2026 (empresa 8901, AutContable).
 * Crea el comprobante 98 (código, descripción y transacción 0 - SALDO INICIAL), lo edita y lo elimina.
 * Hallazgo del 14-dic-2026 en Plus 8902 (no se probó guardar en Lite): al guardar, api/Comprobantes/Insertar responde 500 "Método no encontrado:
 * 'Boolean HGICtrlGeneral.Configuracion.Ctrl_Transacciones.ActualizarComprobante(System.String, System.String)'"
 * (con o sin transacción) y el comprobante no se crea. La prueba falla mientras el ERP tenga ese error
 * (caso para desarrollo); no se ajustó para que pase.
 */
const GRID = '#ListagridComprobantes';
const CODIGO = '98';
const DESCRIPCION = 'ComprobanteQA';
const DESCRIPCION_EDIT = 'ComprobanteQAEditado';
// En Lite 8901 la lista de transacciones solo trae 0, 01, 01FE, 02, 03, 04 y p05 (no hay AJUSTE SALIDA DE INVENTARIO).
const TRANSACCION = '0 - SALDO INICIAL';

const fila = (page, texto) => page.locator(`${GRID} tr.dx-data-row`).filter({ hasText: texto });
const actualizarGrid = page => page.locator(`${GRID} .dx-toolbar .dx-button[aria-label="refresh"]`).first().click();
const avisoError = page => page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: /error|no encontrado/i });

async function guardar(page, momento) {
    await page.locator('#BtnGuardarComprobante').first().click();
    await page.waitForTimeout(2500);
    if (await existe(avisoError(page), 1000)) {
        const texto = (await avisoError(page).first().innerText()).replace(/\s+/g, ' ');
        expect(false, `${momento}: el ERP respondió "${texto}"`).toBeTruthy();
    }
}

test.describe('Prueba Comprobantes - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Comprobantes CRUD - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await abrirMaestros(page, 'Comprobantes');
        await expect(page.locator(GRID), 'No cargó el grid de Comprobantes').toBeVisible({ timeout: 20000 });
        await eliminarRegistroSiExiste(page, GRID, DESCRIPCION, 1);

        // Crear
        await page.locator(`${GRID} .dx-toolbar .dx-button[aria-label="add"]`).first().click();
        await escribir(page.locator('#txtMaestroComprobante_Codigo .dx-texteditor-input'), CODIGO);
        await escribir(page.locator('#txtMaestroComprobante_Descripcion .dx-texteditor-input'), DESCRIPCION);
        await page.locator('#txtMaestroComprobante_Transaccion .dx-lookup-field').first().click();
        await seleccionarOpcion(page, TRANSACCION);
        await guardar(page, 'Crear comprobante');
        await actualizarGrid(page);
        await expect(fila(page, DESCRIPCION).first(), 'El comprobante no quedó en el grid').toBeAttached({ timeout: 15000 });

        // Editar
        await fila(page, DESCRIPCION).first().locator('.dx-link-edit.dx-icon-edit').click();
        await escribir(page.locator('#txtMaestroComprobante_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT);
        await guardar(page, 'Editar comprobante');
        await actualizarGrid(page);
        await expect(fila(page, DESCRIPCION_EDIT).first(), 'No se guardó la descripción editada').toBeAttached({ timeout: 15000 });

        // Eliminar
        await eliminarRegistroSiExiste(page, GRID, DESCRIPCION_EDIT, 1);
        await actualizarGrid(page);
        await expect(fila(page, DESCRIPCION_EDIT), 'El comprobante no se eliminó').toHaveCount(0, { timeout: 15000 });
        await cerrarPestana(page);
        await cerrarSesion(page);
    });
});
