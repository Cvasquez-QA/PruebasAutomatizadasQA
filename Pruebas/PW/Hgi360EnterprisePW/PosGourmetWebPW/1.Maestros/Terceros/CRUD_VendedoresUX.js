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
    popupEdicion360,
    existe
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Vendedores - test.hgi360.com (Maestros > terceros).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360PW.js.
const MAESTRO = {
    maestro: 'Vendedores',
    grupo: 'terceros',
    grid: 'gridVendedores',
    guardar: 'BtnGuardarVendedor_btn',
    campoCodigo: 'txtVendedor_Codigo',
    codigo: 'QAVEN1',
    crear: [
        { id: 'txtVendedores_Nombre', valor: 'VENDEDORCITO' },
        { id: 'txtVendedores_ReporteA', tipo: 'lookup', filtro: 'General', opcion: '0 - GENERAL' },
        { id: 'txtVendedores_Sucursal', tipo: 'lookup', filtro: 'General', opcion: '0 - GENERAL' },
        { id: 'txtVendedores_Activo', tipo: 'check' },
        { id: 'txtVendedores_Cargo', tipo: 'lookup', opcion: '0 - GENERAL' },
        { id: 'txtVendedores_ListaPr', valor: '1' },
        { id: 'txtVendedores_Referencia', tipo: 'lookup', opcion: '1 - HGI Administrativo' },
        { id: 'txtVendedores_Dato', valor: 'DatoQA' }
    ],
    editar: [
        { id: 'txtVendedores_Nombre', valor: 'Vendedor Pérez' }
    ],
    validarEditado: 'Vendedor Pérez',
    antesDeEliminar: crudComisionesVendedor
};

// Pestañas Comisión General y Comisión F.Pago (popup "Edit form"). Validado en el navegador el 17-nov-2026.
// Los porcentajes usan coma decimal: se usan valores enteros para no depender del separador.
const COMISION_GENERAL = {
    pestana: 'tabs_vendedores_ComisionGeneral',
    grid: 'gridVendedoresComisionGeneral',
    tipo: '0 - GENERAL',
    valorVenta: '1000',
    valorVentaEnGrid: '1000,00',
    comision: '2',
    // El grid separa el % con un espacio no separable (U+00A0): se busca con \s
    comisionEnGrid: /2,000\s%/,
    comisionEdit: '3',
    comisionEditEnGrid: /3,000\s%/
};
const COMISION_FPAGO = {
    pestana: 'tabs_vendedores_ComisionFPago',
    grid: 'gridVendedoresComisionFPago',
    formaPago: '2 - Transferencia',
    formaPagoEnGrid: 'Transferencia',
    comision: '2',
    comisionEnGrid: /2,000\s%/,
    comisionEdit: '3',
    comisionEditEnGrid: /3,000\s%/
};

const lookupPopup = (page, campo) => popupEdicion360(page).locator(`.dx-lookup-field[id$="_${campo}"]`);
// eslint-disable-next-line no-unused-vars
const toastVisible = page => page.locator('.erp-toast').filter({ visible: true });
/*
// El aviso de "Registro ... con éxito" puede tapar el botón Guardar del popup: se espera a que se vaya.
const esperarSinAvisos = async page => {
    await expect(toastVisible(page), 'El aviso de la aplicación no desapareció').toHaveCount(0, { timeout: 15000 });
};
*/
const abrirPopupNuevo = async (page, grid) => {
    await page.locator(`[data-testid="${grid}"] [aria-label="Agregar una fila"]`).filter({ visible: true }).first().click();
    await expect(popupEdicion360(page).first(), `No se abrió el popup de ${grid}`).toBeAttached({ timeout: 10000 });
};

/** Borra los registros de prueba que hayan quedado de una corrida anterior que falló. */
const limpiarFilasPrevias = async (page, grid, texto) => {
    for (let i = 0; i < 10 && await existe(filaGrid360(page, grid, texto), 3000); i++) {
        await accionFilaGrid360(page, grid, texto, 'Eliminar');
        await page.locator('button.swal2-confirm').filter({ visible: true }).first().click({ timeout: 10000 });
        await page.waitForTimeout(2000);
    }
};

/** Crea, edita y elimina un registro en Comisión General y otro en Comisión F.Pago del vendedor de prueba. */
async function crudComisionesVendedor(page, m) {
    await buscarEnGrid360(page, m.grid, m.codigo);
    await accionFilaGrid360(page, m.grid, m.codigo, 'Editar');

    // Comisión General
    const cg = COMISION_GENERAL;
    await llenarCampos(page, [{ id: cg.pestana, tipo: 'pestana' }]);
    await limpiarFilasPrevias(page, cg.grid, cg.valorVentaEnGrid);
    await abrirPopupNuevo(page, cg.grid);
    await lookupPopup(page, 'StrTipo').first().click();
    await elegirOpcion(page, cg.tipo);
    await escribirCampoPopup360(page, 'IntValorVenta', cg.valorVenta);
    await escribirCampoPopup360(page, 'IntComVenta', cg.comision);
    //await esperarSinAvisos(page);
    await guardarPopup360(page);
    await expect(filaGrid360(page, cg.grid, cg.valorVentaEnGrid).filter({ hasText: cg.comisionEnGrid }).first(),
        'No apareció el registro en Comisión General').toBeAttached({ timeout: 15000 });

    await accionFilaGrid360(page, cg.grid, cg.valorVentaEnGrid, 'Editar');
    await expect(popupEdicion360(page).first(), 'No se abrió el popup para editar Comisión General').toBeAttached({ timeout: 10000 });
    await escribirCampoPopup360(page, 'IntComVenta', cg.comisionEdit);
   // await esperarSinAvisos(page);
    await guardarPopup360(page);
    await expect(filaGrid360(page, cg.grid, cg.valorVentaEnGrid).filter({ hasText: cg.comisionEditEnGrid }).first(),
        'No se ve la comisión editada en Comisión General').toBeAttached({ timeout: 15000 });

    //await esperarSinAvisos(page);
    await eliminarFilaGrid360(page, cg.grid, cg.valorVentaEnGrid);

    // Comisión F.Pago (Tipo queda en "Factura" por defecto)
    const cf = COMISION_FPAGO;
    await llenarCampos(page, [{ id: cf.pestana, tipo: 'pestana' }]);
    await limpiarFilasPrevias(page, cf.grid, cf.formaPagoEnGrid);
    await abrirPopupNuevo(page, cf.grid);
    await lookupPopup(page, 'IntFormaPago').first().click();
    await elegirOpcion(page, cf.formaPago);
    await escribirCampoPopup360(page, 'IntComision', cf.comision);
    //await esperarSinAvisos(page);
    await guardarPopup360(page);
    await expect(filaGrid360(page, cf.grid, cf.formaPagoEnGrid).filter({ hasText: cf.comisionEnGrid }).first(),
        'No apareció el registro en Comisión F.Pago').toBeAttached({ timeout: 15000 });

    await accionFilaGrid360(page, cf.grid, cf.formaPagoEnGrid, 'Editar');
    await expect(popupEdicion360(page).first(), 'No se abrió el popup para editar Comisión F.Pago').toBeAttached({ timeout: 10000 });
    await escribirCampoPopup360(page, 'IntComision', cf.comisionEdit);
    //await esperarSinAvisos(page);
    await guardarPopup360(page);
    await expect(filaGrid360(page, cf.grid, cf.formaPagoEnGrid).filter({ hasText: cf.comisionEditEnGrid }).first(),
        'No se ve la comisión editada en Comisión F.Pago').toBeAttached({ timeout: 15000 });

    //await esperarSinAvisos(page);
    await eliminarFilaGrid360(page, cf.grid, cf.formaPagoEnGrid);

    // Se cierra el vendedor sin guardar para seguir con su eliminación
    await page.locator('#BtnCancelarVendedor_btn').filter({ visible: true }).first().click();
    await expect(page.locator('#BtnGuardarVendedor_btn').filter({ visible: true }), 'No se cerró el formulario del vendedor')
        .toHaveCount(0, { timeout: 10000 });
}

test.describe('Prueba Vendedores - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba CRUD Vendedor Test Hgi360 - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
