import { test, expect } from '@playwright/test';
import { llenarCampos, elegirOpcion, buscarConRefresco360 } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import {
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    eliminarFilaGrid360,
    eliminarFilaSiExiste360,
    escribirCampoPopup360,
    filaGrid360,
    guardarPopup360,
    ingresarAplicacion,
    minimizarMenu360,
    nuevoRegistroGrid360,
    popupEdicion360,
    escribir,
    textoExacto
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../../../../../Funciones/MenuMaestros360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Ensamble - test.hgi360.com (Maestros > Productos). Validado en el navegador el 25-nov-2026 (POS Gourmet).
// Flujo propio: Nuevo -> popup "Nuevo ensamble" (producto padre) -> Aceptar -> editor con el grid de componentes.
// Cada componente se guarda al cerrar su popup; un ensamble sin componentes desaparece de la consulta.
const ENSAMBLE = {
    maestro: 'Ensamble',
    grupo: 'productos',
    gridConsulta: 'gridEnsambleConsulta',
    gridComponentes: 'gridEnsamble',
    productoPadre: '06 - PRUEBA',
    componente: '07 - PRUEBA',
    codigoComponente: '07'
};

const popupVisible = page => page.locator('.dx-popup-wrapper .dx-overlay-content').filter({ visible: true });
const editorEnsamble = page => page.locator('#frmEnsamble').filter({ visible: true });

/** Campo del popup de componente por su etiqueta (Cantidad y Cst Sug no tienen id propio). */
const campoPorEtiqueta = (page, etiqueta) => popupEdicion360(page).locator('.dx-field-item')
    .filter({ has: page.locator('.dx-label').filter({ hasText: textoExacto(etiqueta) }) })
    // el item más interno (si hay grupos anidados, el contenedor también contiene la etiqueta)
    .last();

async function elegirEnPopup(page, sufijoId, opcion) {
    await popupEdicion360(page).locator(`[id$="_${sufijoId}"]`).first().click();
    await elegirOpcion(page, opcion);
}

async function escribirPorEtiqueta(page, etiqueta, valor) {
    await escribir(campoPorEtiqueta(page, etiqueta).locator('input.dx-texteditor-input'), String(valor));
    await page.keyboard.press('Tab');
}

async function abrirComponente(page, accion) {
    if (accion === 'Nuevo') {
        await editorEnsamble(page).locator('[aria-label="Agregar una fila"]').first().click();
    } else {
        await accionFilaGrid360(page, ENSAMBLE.gridComponentes, ENSAMBLE.codigoComponente, accion);
    }
    await expect(popupEdicion360(page).first(), `No se abrió el popup del componente (${accion})`).toBeAttached({ timeout: 15000 });
    await page.waitForTimeout(1000);
}

async function cerrarEditor(page) {
    await page.locator('#BtnCerrarEnsamble_btn').first().click();
    await expect(editorEnsamble(page), 'No se cerró el editor del ensamble').toHaveCount(0, { timeout: 15000 });
}

test.describe('Prueba Ensamble - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Ensamble CRUD - Test Hgi360 Gourmet', async ({ page }) => {
        const { gridConsulta, gridComponentes, productoPadre, codigoComponente } = ENSAMBLE;

        await ingresarAplicacion(page, testGourmetConfig);
        await abrirMaestroConfig360(page, testGourmetConfig, ENSAMBLE.maestro, ENSAMBLE.grupo);
        await minimizarMenu360(page);
        await eliminarFilaSiExiste360(page, gridConsulta, productoPadre);

        // Crear: producto padre + un componente
        await nuevoRegistroGrid360(page, gridConsulta);
        await expect(page.locator('#Prod_Ensamble_Copiar').filter({ visible: true }).first(), 'No se abrió el popup "Nuevo ensamble"')
            .toBeAttached({ timeout: 15000 });
        await llenarCampos(page, [{ id: 'Prod_Ensamble_Copiar', tipo: 'lookup', opcion: productoPadre }]);
        await popupVisible(page).locator('.dx-button').filter({ hasText: textoExacto('Aceptar') }).first().click();
        await expect(editorEnsamble(page).first(), 'No se abrió el editor del ensamble').toBeAttached({ timeout: 20000 });
        await expect(editorEnsamble(page).filter({ hasText: productoPadre }).first(), `El editor no muestra el producto padre ${productoPadre}`)
            .toBeAttached();

        await abrirComponente(page, 'Nuevo');
        await elegirEnPopup(page, 'StrProductoSecundario', ENSAMBLE.componente);
        await elegirEnPopup(page, 'StrUnidad', 'Und');
        await escribirCampoPopup360(page, 'IntTipo', 1);
        await escribirCampoPopup360(page, 'IntOrden', 1);
        await escribirPorEtiqueta(page, 'Cantidad', 2);
        await elegirEnPopup(page, 'StrBodega', /^0 - GENERAL/);
        await escribir(popupEdicion360(page).locator('textarea[id$="_StrDetalle"]'), 'DetalleQA');
        await page.keyboard.press('Tab');
        await guardarPopup360(page);
        await expect(filaGrid360(page, gridComponentes, codigoComponente).first(), `No apareció el componente ${codigoComponente} en el ensamble`)
            .toBeAttached({ timeout: 15000 });
        await cerrarEditor(page);

        await buscarConRefresco360(page, gridConsulta, productoPadre);
        await expect(filaGrid360(page, gridConsulta, productoPadre).first(), `No se encontró el ensamble ${productoPadre} después de crearlo`)
            .toBeAttached({ timeout: 15000 });

        // Editar: cambia la cantidad del componente
        await accionFilaGrid360(page, gridConsulta, productoPadre, 'Editar');
        await expect(editorEnsamble(page).first(), 'No se abrió el editor del ensamble en edición').toBeAttached({ timeout: 20000 });
        await abrirComponente(page, 'Editar');
        await escribirPorEtiqueta(page, 'Cantidad', 3);
        await guardarPopup360(page);
        await expect(filaGrid360(page, gridComponentes, codigoComponente).locator('td').filter({ hasText: textoExacto('3,00') }).first(),
            'No quedó la cantidad editada (3,00) en el componente').toBeAttached({ timeout: 15000 });
        await cerrarEditor(page);

        // Eliminar el ensamble completo desde la consulta
        await buscarEnGrid360(page, gridConsulta, productoPadre);
        await eliminarFilaGrid360(page, gridConsulta, productoPadre);
        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
