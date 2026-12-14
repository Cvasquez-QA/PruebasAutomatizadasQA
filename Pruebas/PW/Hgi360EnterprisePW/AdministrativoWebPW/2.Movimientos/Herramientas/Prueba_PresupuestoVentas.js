import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    campoPopup360,
    cerrarPestana360,
    cerrarPopup360,
    cerrarSesion360,
    escribirCampoPopup360,
    existe,
    guardarPopup360,
    ingresarAplicacion,
    popupEdicion360
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Movimientos > Herramientas > Presupuesto Ventas - pestaña Configuración (test.hgi360.com, empresa 8902)
 * Portada el 14-dic-2026 desde la versión TestCafe (AdministrativoWeb/2.Movimientos/Herramientas/Prueba_PresupuestoVentas.js).
 *  1. Agrega una fila desde el popup del grid con cantidad 7 y un valor propio que no coincide con datos reales.
 *  2. La edita: cambia la cantidad a 9 y verifica que quedó guardada.
 *  3. La elimina. Si algo falla a mitad de camino, la limpieza borra la fila creada.
 * No usa Importar/Exportar ni toca filas que no creó.
 */

const OPCION_MENU = 'Presupuesto Ventas';
const RESUMEN_ERRORES = '#summary_AdPresupuestoVentas';
const CANTIDAD_INICIAL = 7;
const CANTIDAD_EDITADA = 9;

const tabConfiguracion = page => page.locator('#tab_AdPresupuestoVentas_Configuracion').filter({ visible: true });
const gridPresupuesto = page => page.locator('#gridAdPresupuestoVentas').filter({ visible: true });
const btnNuevo = page => gridPresupuesto(page).locator('.dx-toolbar [aria-label="Nuevo"]');
const btnConfirmarDialogo = page => page.locator('button.swal2-confirm').filter({ visible: true });

/** Valor con separadores de miles opcionales: el grid lo muestra como 9.712.345,00. */
const regexValor = valor => {
    const digitos = String(valor).split('');
    const partes = digitos.map((d, i) => {
        const restantes = digitos.length - i - 1;
        return restantes > 0 && restantes % 3 === 0 ? `${d}[.,\\s]?` : d;
    });
    return new RegExp(partes.join(''));
};

/** Fila del presupuesto que muestra el valor de la prueba. */
const filaPresupuesto = (page, valor) => gridPresupuesto(page).locator('tr.dx-data-row').filter({ hasText: regexValor(valor) });

async function abrirPresupuestoVentas(page) {
    await abrirMovimientos360(page, OPCION_MENU);
    await expect(tabConfiguracion(page).first(), 'No se abrió la pestaña Configuración de Presupuesto Ventas').toBeAttached({ timeout: 60000 });
    await expect(btnNuevo(page).first(), 'No apareció el botón Nuevo del grid de presupuesto').toBeAttached({ timeout: 60000 });
}

async function accionFila(page, valor, accion) {
    const boton = filaPresupuesto(page, valor).locator(`[aria-label="${accion}"]`);
    await expect(boton.first(), `No apareció "${accion}" en la fila con valor ${valor}`).toBeAttached({ timeout: 15000 });
    await boton.first().click();
    await page.waitForTimeout(500);
}

async function abrirNuevaFila(page) {
    await btnNuevo(page).first().click();
    await expect(popupEdicion360(page).first(), 'No se abrió el popup de Configuración').toBeAttached({ timeout: 20000 });
    // El popup aplica estilos y teclado al mostrarse: se espera a que se asiente antes de escribir
    await page.waitForTimeout(500);
}

async function editarFila(page, valor) {
    await accionFila(page, valor, 'Editar');
    await expect(popupEdicion360(page).first(), `No se abrió la edición de la fila con valor ${valor}`).toBeAttached({ timeout: 20000 });
}

async function eliminarFila(page, valor) {
    await accionFila(page, valor, 'Eliminar');
    await expect(btnConfirmarDialogo(page).first()).toBeVisible({ timeout: 10000 });
    await btnConfirmarDialogo(page).first().click();
    await expect(filaPresupuesto(page, valor), `La fila con valor ${valor} sigue en el grid después de eliminarla`).toHaveCount(0, { timeout: 20000 });
}

/** Limpieza: cierra el popup si quedó abierto y borra la fila de la prueba si existe. */
async function eliminarFilaSiExiste(page, valor) {
    if (await existe(popupEdicion360(page))) {
        await cerrarPopup360(page);
    }
    if (await existe(filaPresupuesto(page, valor), 6000)) {
        await eliminarFila(page, valor);
    }
}

async function ejecutarPruebaPresupuestoVentas(page, config) {
    // Valor poco probable en datos reales: identifica la fila de la prueba
    const valor = Number(`97${Date.now().toString().slice(-5)}`);

    await ingresarAplicacion(page, config);
    await abrirPresupuestoVentas(page);
    await expect(filaPresupuesto(page, valor), `Ya existe una fila con valor ${valor} antes de la prueba`).toHaveCount(0);

    try {
        // Agregar
        await abrirNuevaFila(page);
        await escribirCampoPopup360(page, 'IntCantidad', CANTIDAD_INICIAL);
        await escribirCampoPopup360(page, 'IntValor', valor);
        await guardarPopup360(page, RESUMEN_ERRORES);
        await expect(filaPresupuesto(page, valor), `No apareció la fila con valor ${valor} en el grid`).toHaveCount(1, { timeout: 20000 });

        // Editar: cambia la cantidad
        await editarFila(page, valor);
        await escribirCampoPopup360(page, 'IntCantidad', CANTIDAD_EDITADA);
        await guardarPopup360(page, RESUMEN_ERRORES);
        await editarFila(page, valor);
        await expect(campoPopup360(page, 'IntCantidad').first(), `La cantidad no quedó en ${CANTIDAD_EDITADA} después de editar`)
            .toHaveValue(new RegExp(`^${CANTIDAD_EDITADA}([.,]0+)?$`));
        await cerrarPopup360(page);

        // Eliminar
        await eliminarFila(page, valor);
    } finally {
        // Un error en la limpieza no debe tapar el fallo original de la prueba
        await eliminarFilaSiExiste(page, valor).catch(() => undefined);
    }

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Presupuesto Ventas - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Presupuesto Ventas - agregar, editar y eliminar fila - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaPresupuestoVentas(page, testAdminConfig);
    });
});
