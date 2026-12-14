import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion,
    abrirProcesos,
    salirIframe
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Procesos. Revisado en vivo el 14-dic-2026 (empresa 8901, AutContable).
 * Actualiza Movimiento se ejecuta al hacer clic en el menú (no abre pestaña ni pide confirmación) y responde
 * "Proceso realizado con éxito.". Cierre Anual abre una pantalla: solo se validan sus controles, no se genera el cierre.
 * Reemplaza TodosProcesos.js, que ejecutaba procesos de Administrativo (Cartera, Pedidos, Inventario) que Contable no tiene.
 */

test.describe('Procesos Contable - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Procesos Actualiza Movimiento - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await abrirProcesos(page, 'Actualiza Movimiento');
        await salirIframe(page);
        const aviso = page.locator('.swal2-popup').filter({ visible: true }).first();
        await expect(aviso, 'Actualiza Movimiento no mostró el aviso de resultado').toBeVisible({ timeout: 60000 });
        await expect(aviso, 'Actualiza Movimiento no terminó con éxito').toContainText(/realizado con [eé]xito/i);
        await aviso.locator('button.swal2-confirm').click();
        await cerrarSesion(page);
    });

    test('Procesos Cierre Anual - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await validarPantallaHappgi(page, { modulo: 'Procesos', opcion: 'Cierre Anual', elementos: ['#gridCierreAnual', '#txt_lista_CierreAnualGrupo', '#txt_lista_CierreAnualComprobante', '#txtCierreAnual_Documento', '#txtCierreAnual_Fecha', '#txt_lista_CierreAnualTercero', '#BtnGenerarCierreAnual'] });
        await cerrarSesion(page);
    });
});
