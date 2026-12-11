import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    abrirMaestros360,
    cerrarSesion360,
    cerrarPestana360,
    nuevoRegistroGrid360,
    filaGrid360,
    accionFilaGrid360,
    eliminarFilaSiExiste360,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// mi.hgi360.com (React):
//  - grid [data-testid="gridTransacciones"], botón Nuevo #BtnNuevoTransacciones
//  - el código ahora es #TxtTransaccion_Codigo y admite máximo 5 caracteres
//    (el antiguo 'mitransaccion123' quedaba truncado y la validación del grid fallaba)
const GRID = 'gridTransacciones';
const CODIGO = 'QAT01';
const DESCRIPCION = 'midesctransaccion';
const DESCRIPCION_EDIT = 'minuevadesc';

const campoCodigo = page => page.locator('#TxtTransaccion_Codigo .dx-texteditor-input, #txtIntIdTransaccion').filter({ visible: true });
const campoDescripcion = page => page.locator('#TxtTransaccion_Descripcion .dx-texteditor-input');
const btnGuardar = page => page.locator('#BtnGuardarTransaccion').filter({ visible: true });

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros360(page, 'Transacciones');
    await eliminarFilaSiExiste360(page, GRID, CODIGO);

    // Crear
    await nuevoRegistroGrid360(page, GRID);
    await escribir(campoCodigo(page), CODIGO);
    await escribir(campoDescripcion(page), DESCRIPCION);
    await btnGuardar(page).first().click();
    await expect(filaGrid360(page, GRID, CODIGO).first(), 'No se encontró la transacción creada').toBeAttached({ timeout: 15000 });

    // Editar
    await accionFilaGrid360(page, GRID, CODIGO, 'Editar');
    await escribir(campoDescripcion(page), DESCRIPCION_EDIT);
    await btnGuardar(page).first().click();
    await expect(filaGrid360(page, GRID, DESCRIPCION_EDIT).first(), 'No se encontró la transacción actualizada').toBeAttached({ timeout: 15000 });

    // Eliminar
    await eliminarFilaSiExiste360(page, GRID, CODIGO);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba CRUD Transaccion - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD Transaccion Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba CRUD Transaccion - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD Transaccion - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
