import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { abrirOpcionNomina360, sinErrorNomina360, validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Movimientos > Movimientos de Caja y Punto de Venta (táctil). Revisado en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
 * Prueba de humo: Movimientos de Caja abre y muestra caja, usuario y los botones Abrir, Retiro parcial y Cerrar (no los pulsa).
 * Punto de Venta abre la ventana "Ingreso al punto de venta táctil" con establecimiento y usuario y se sale con Cancelar
 * (Cancelar cierra la pestaña); no entra al punto de venta ni crea documentos.
 */
const MOVIMIENTOS_CAJA = {
    "modulo": "Movimientos",
    "opcion": "Movimientos de Caja",
    "titulo": "Consulte el estado de la caja",
    "elementos": [
        "#txtMovimientosCaja_StrIdCaja",
        "#txtMovimientosCaja_Usuario",
        "#BtnAbrirCajaMov",
        "#BtnRetiroParcialMov",
        "#BtnCerrarCajaMov"
    ]
};

const ELEMENTOS_PV = ['#modal_IngresoPVTactil', '#PVTactil_Establecimiento', '#PVTactil_Usuario', '#PVTactil_BtnIngresar', '#PVTactil_BtnCancelar'];

fixture `Prueba Pantallas Caja y Punto de Venta Gourmet - Test Hgi360`
    .page(testGourmetConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Pantallas Caja y Punto de Venta Gourmet - Test Hgi360', async t => {
    await ingresarAplicacion(t, testGourmetConfig);
    await validarPantallaNomina360(t, MOVIMIENTOS_CAJA);

    await abrirOpcionNomina360(t, 'Movimientos', 'Punto de Venta', 'Movimientos');
    for (const selector of ELEMENTOS_PV) {
        await t.expect(Selector(selector).filterVisible().with({ timeout: 30000 }).exists).ok(`Punto de Venta: no apareció ${selector}`);
    }
    await t.expect(Selector('#modal_IngresoPVTactil').innerText).contains('Ingreso al punto de venta');
    await sinErrorNomina360(t, 'Punto de Venta');
    await t.click(Selector('#PVTactil_BtnCancelar').filterVisible());
    await t.expect(Selector('#PVTactil_BtnIngresar').filterVisible().with({ timeout: 15000 }).exists).notOk('Punto de Venta: Cancelar no cerró la ventana');

    await cerrarSesion360(t);
});
