import { test, expect } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametrosPos360PW.js';
import {
    validarPestanaParametros360,
    abrirPestanaParametros360,
    editarParametros360,
    validarColumnasGrid360,
    agregarFilaGrid360,
    editarFilaGrid360,
    escribirCampoPopupParametros,
    guardarPopupParametros,
    cerrarPopupParametros,
    popupEdicionParametros,
    eliminarFilaGridParametros360,
    eliminarFilaSiExisteParametros360,
    filaGridParametros
} from '../../../../../../../Funciones/HelpersParametros360PW.js';
import { GRIDS_PARAMETROS } from '../../../../../../../Funciones/InventarioParametros360PW.js';

// Herramientas > Parámetros > Pos (prueba nueva, 29-oct-2026). test.hgi360.com, AutPos, 8902.
// 1) Nombres de los 9 parámetros (Punto de Venta y Puerto Serial), solo lectura sin Editar y clic en cada uno.
// 2) Grid "Pendientes" (documentos temporales del POS, números negativos; ~330 registros en 22 páginas, el
//    primero es el menor): crea el pendiente DOCUMENTO, lo consulta con Editar y lo elimina. Si quedó de una
//    corrida anterior, lo borra antes. El 29-oct-2026 quedó creado el -9901 al revisar la pantalla.

const GRID = GRIDS_PARAMETROS.PosPendientes;
const DOCUMENTO = '-9901';

test.describe('Parámetros - Pos - Pos Web - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros Pos - nombres y parámetros clickeables - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Pos');
        });
    });

    test('Parámetros Pos > Pendientes - CRUD del grid - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await editarParametros360(page);
            await abrirPestanaParametros360(page, GRID.pestana);
            await validarColumnasGrid360(page, GRID.grid, GRID.columnas);

            await eliminarFilaSiExisteParametros360(page, GRID.grid, DOCUMENTO);
            const nuevo = DOCUMENTO;

            // Crear
            await agregarFilaGrid360(page, GRID.grid);
            await escribirCampoPopupParametros(page, 'IntDocumento', nuevo);
            await guardarPopupParametros(page);
            await expect(filaGridParametros(page, GRID.grid, nuevo).first(), `No aparece el documento pendiente ${nuevo}`).toBeAttached({ timeout: 15000 });

            // Consultar (el número del pendiente no se modifica)
            await editarFilaGrid360(page, GRID.grid, nuevo);
            await expect(popupEdicionParametros(page).locator('input[id$="_IntDocumento"]').first(), 'El formulario de edición no muestra el documento pendiente').toHaveValue(String(nuevo));
            await cerrarPopupParametros(page);

            // Eliminar
            await eliminarFilaGridParametros360(page, GRID.grid, nuevo);
            await expect(page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: /no se puede/i }), 'El ERP no permitió eliminar el pendiente').toHaveCount(0);
        });
    });
});
