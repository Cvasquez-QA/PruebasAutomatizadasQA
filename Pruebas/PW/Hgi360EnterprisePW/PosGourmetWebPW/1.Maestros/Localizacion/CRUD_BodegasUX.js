import { test, expect } from '@playwright/test';
import {
    ejecutarCrudMaestro,
    llenarCampos,
    elegirOpcion
} from '../../../../../../Funciones/HelpersMaestros360PW.js';
import {
    accionFilaGrid360,
    buscarEnGrid360,
    eliminarFilaGrid360,
    escribirCampoPopup360,
    filaGrid360,
    guardarPopup360,
    popupEdicion360
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Bodegas - test.hgi360.com (Maestros > localizacion).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360PW.js.
const MAESTRO = {
    maestro: 'Bodegas',
    grupo: 'localizacion',
    grid: 'gridBodegas',
    guardar: 'BtnActualizarBodega_btn',
    campoCodigo: 'txtIdBodega',
    codigo: 'QABOD1',
    crear: [
        { id: 'txtBodega_Descripcion', valor: 'descripcionmibodega' },
        { id: 'txtBodega_Direccion', valor: 'direcciónmibidega123' },
        { id: 'txtBodega_Telefono', valor: '1623456' },
        { id: 'txtBodega_Responsable', valor: 'no sé' },
        { id: 'txtBodega_ListaPrecios', tipo: 'lookup', opcion: 'Precio 1' },
        { id: 'txtBodega_Ciudad', tipo: 'lookup', opcion: '01 - MEDELLIN' },
        { id: 'txtBodega_Tercero', tipo: 'lookup', filtro: '1000099598', opcion: /^1000099598 - / },
        { id: 'txtBodega_Ecommerce', tipo: 'check' }
    ],
    editar: [
        { id: 'txtBodega_Descripcion', valor: 'nueva descripcion bodega' },
        { id: 'txtBodega_Responsable', valor: 'nuevoresponsablebodega' },
        { id: 'txtBodega_ListaPrecios', tipo: 'lookup', opcion: 'Precio 2' },
        // La pestaña Precios solo muestra su grid cuando la bodega ya existe (en edición)
        { id: 'tabs_bodegas_Precios', tipo: 'pestana' }
    ],
    validarEditado: 'nueva descripcion bodega',
    antesDeEliminar: crudPreciosBodega
};

// Pestaña Precios (grid gridBodega_Precios, popup "Precio por bodega"). Validado en el navegador el 17-nov-2026.
// El filtro del lookup Producto no filtra la lista: se elige un producto que sale en la primera página.
const GRID_PRECIOS = 'gridBodega_Precios';
const PRODUCTO_PRECIO = '1 - PR BALANZA';
const LISTA_PRECIO = 'Precio 1';
const VALOR_PRECIO = '1500';
const VALOR_PRECIO_EDIT = '2500';
const VALOR_EN_GRID = '1500,00';
const VALOR_EN_GRID_EDIT = '2500,00';

const lookupPopup = (page, campo) => popupEdicion360(page).locator(`.dx-lookup-field[id$="_${campo}"]`);

/** Crea, edita y elimina un precio en la pestaña Precios de la bodega de prueba. */
async function crudPreciosBodega(page, m) {
    await buscarEnGrid360(page, m.grid, m.codigo);
    await accionFilaGrid360(page, m.grid, m.codigo, 'Editar');
    await llenarCampos(page, [{ id: 'tabs_bodegas_Precios', tipo: 'pestana' }]);

    // Crear
    await page.locator(`[data-testid="${GRID_PRECIOS}"] [aria-label="Agregar una fila"]`).filter({ visible: true }).first().click();
    await expect(popupEdicion360(page).first(), 'No se abrió el popup de Precio por bodega').toBeAttached({ timeout: 10000 });
    await lookupPopup(page, 'StrProducto').first().click();
    await elegirOpcion(page, PRODUCTO_PRECIO);
    await lookupPopup(page, 'IntListaPrecios').first().click();
    await elegirOpcion(page, LISTA_PRECIO);
    await escribirCampoPopup360(page, 'IntValorUnitario', VALOR_PRECIO);
    await guardarPopup360(page);
    await expect(filaGrid360(page, GRID_PRECIOS, VALOR_EN_GRID).first(), `No apareció el precio ${VALOR_EN_GRID} en la pestaña Precios`)
        .toBeAttached({ timeout: 15000 });

    // Editar
    await accionFilaGrid360(page, GRID_PRECIOS, VALOR_EN_GRID, 'Editar');
    await expect(popupEdicion360(page).first(), 'No se abrió el popup para editar el precio').toBeAttached({ timeout: 10000 });
    await escribirCampoPopup360(page, 'IntValorUnitario', VALOR_PRECIO_EDIT);
    await guardarPopup360(page);
    await expect(filaGrid360(page, GRID_PRECIOS, VALOR_EN_GRID_EDIT).first(), `No se ve el precio editado ${VALOR_EN_GRID_EDIT} en la pestaña Precios`)
        .toBeAttached({ timeout: 15000 });

    // Eliminar
    await eliminarFilaGrid360(page, GRID_PRECIOS, VALOR_EN_GRID_EDIT);

    // Se cierra la bodega sin guardar para seguir con su eliminación
    await page.locator('#BtnCancelarBodega_btn').filter({ visible: true }).first().click();
    await expect(page.locator('#BtnActualizarBodega_btn').filter({ visible: true }), 'No se cerró el formulario de la bodega')
        .toHaveCount(0, { timeout: 10000 });
}

test.describe('Prueba Bodegas - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Bodegas Test Hgi360 CRUD - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
