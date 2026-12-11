import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    abrirMovimientos360,
    cerrarSesion360,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';

import { numeroDesdeTexto } from '../../../../../../Funciones/HelpersDocumentos360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Movimientos > Consulta Productos (test.hgi360.com, AutPos).
// 1) Consulta el producto 010203 (campo Código / Alterno / EAN + botón Consultar).
// 2) Valida nombre y código, que se muestre la imagen del producto (no la imagen por defecto),
//    el Precio, la grid de bodegas con existencias y que la Existencia Total sea la suma de las bodegas.
// 3) Valida que unos 10 segundos después la consulta se limpie sola (nombre, precio, existencia en "---",
//    grid sin datos e imagen por defecto).
// Pasos revisados en el navegador el 21-oct-2026: el resultado se limpió a los 10 s.

const PRODUCTO = '010203';
const SIN_DATO = '---';
const LIMPIEZA_SEGUNDOS = 10;
const TOLERANCIA_SEGUNDOS = 3;

const campoCodigo = page => page.locator('#txtCodigo_ConsultaProductos input.dx-texteditor-input');
const btnConsultar = page => page.locator('#BtnConsultar_ConsultaProductos');
const btnSalir = page => page.locator('#BtnSalirAdmin_ConsultaProductos');
const lblNombre = page => page.locator('#lblNombre_ConsultaProductos');
const lblCodigo = page => page.locator('#lblCodigo_ConsultaProductos');
const lblPrecio = page => page.locator('#lblPrecio_ConsultaProductos');
const lblExistencia = page => page.locator('#lblExistencia_ConsultaProductos');
const imagen = page => page.locator('#ImagenProd_ConsultaProductos');

const leerConsulta = page => page.evaluate(() => {
    const texto = id => {
        const e = document.getElementById(id);
        return e ? e.innerText.replace(/\s+/g, ' ').trim() : null;
    };
    const img = document.getElementById('ImagenProd_ConsultaProductos');
    const grid = document.getElementById('GridBodegas_ConsultaProductos');
    return {
        nombre: texto('lblNombre_ConsultaProductos'),
        precio: texto('lblPrecio_ConsultaProductos'),
        existencia: texto('lblExistencia_ConsultaProductos'),
        imagen: img ? img.getAttribute('src') : '',
        imagenAncho: img ? img.naturalWidth : 0,
        bodegas: grid ? Array.from(grid.querySelectorAll('tr.dx-data-row')).map(f => Array.from(f.cells).map(c => c.innerText.trim())) : []
    };
});

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirMovimientos360(page, 'Consulta Productos');
    await expect(campoCodigo(page).first(), 'No abrió Consulta Productos').toBeVisible({ timeout: 20000 });

    // Estado sin consulta (imagen por defecto)
    const inicial = await leerConsulta(page);
    expect(inicial.nombre, 'La consulta ya tenía un producto cargado').toEqual(SIN_DATO);

    // 1) Consultar
    await escribir(campoCodigo(page), PRODUCTO);
    await btnConsultar(page).first().click();
    await expect(lblNombre(page).first(), `No se cargó el producto ${PRODUCTO}`).not.toHaveText(SIN_DATO, { timeout: 15000 });
    const inicioMuestra = Date.now();

    // 2) Datos del producto
    const consulta = await leerConsulta(page);
    await expect(lblCodigo(page).first(), `El código mostrado no es ${PRODUCTO}`).toContainText(PRODUCTO);
    // Imagen
    await expect(imagen(page).first(), 'No se ve la imagen del producto').toBeVisible();
    expect(consulta.imagen, 'La imagen no tiene contenido').toMatch(/^data:image\/|^https?:\/\//);
    expect(consulta.imagen, 'Se muestra la imagen por defecto, no la del producto').not.toEqual(inicial.imagen);
    expect(consulta.imagenAncho, 'La imagen del producto no cargó').toBeGreaterThan(0);
    // Precio
    await expect(lblPrecio(page).first(), 'No se muestra el precio').not.toHaveText(SIN_DATO);
    expect(numeroDesdeTexto(consulta.precio), `El precio no es válido (${consulta.precio})`).toBeGreaterThan(0);

    // Bodegas
    expect(consulta.bodegas.length, 'La grid de bodegas no tiene datos').toBeGreaterThan(0);
    for (const [bodega, descripcion, cantidad] of consulta.bodegas) {
        expect(bodega, 'Hay una bodega sin código en la grid').toBeTruthy();
        expect(descripcion, `La bodega ${bodega} no tiene descripción`).toBeTruthy();
        expect(cantidad, `La bodega ${bodega} no tiene cantidad`).toBeTruthy();
    }
    const sumaBodegas = consulta.bodegas
        .filter(([, , cantidad]) => /\d/.test(cantidad))
        .reduce((total, [, , cantidad]) => total + numeroDesdeTexto(cantidad), 0);
    await expect(lblExistencia(page).first(), 'No se muestra la existencia total').not.toHaveText(SIN_DATO);
    expect(numeroDesdeTexto(consulta.existencia), `La Existencia Total (${consulta.existencia}) no es la suma de las bodegas (${sumaBodegas})`).toEqual(sumaBodegas);

    // 3) La consulta se limpia sola a los 10 segundos
    const segundosMostrado = (Date.now() - inicioMuestra) / 1000;
    if (segundosMostrado < LIMPIEZA_SEGUNDOS - TOLERANCIA_SEGUNDOS) {
        await expect(lblNombre(page).first(), `La consulta se limpió antes de tiempo (${segundosMostrado.toFixed(1)} s)`).not.toHaveText(SIN_DATO);
    }
    const esperaMaxima = Math.max(1000, (LIMPIEZA_SEGUNDOS + TOLERANCIA_SEGUNDOS) * 1000 - (Date.now() - inicioMuestra));
    await expect(lblNombre(page).first(), `El producto se sigue mostrando ${LIMPIEZA_SEGUNDOS + TOLERANCIA_SEGUNDOS} s después de consultarlo`).toHaveText(SIN_DATO, { timeout: esperaMaxima });
    const segundosLimpieza = (Date.now() - inicioMuestra) / 1000;
    const limpia = await leerConsulta(page);
    expect(segundosLimpieza, `La consulta se limpió a los ${segundosLimpieza.toFixed(1)} s, antes de los ${LIMPIEZA_SEGUNDOS} s`).toBeGreaterThanOrEqual(LIMPIEZA_SEGUNDOS - TOLERANCIA_SEGUNDOS);
    expect(limpia.precio, 'El precio se sigue mostrando').toEqual(SIN_DATO);
    expect(limpia.existencia, 'La existencia se sigue mostrando').toEqual(SIN_DATO);
    expect(limpia.bodegas.length, 'La grid de bodegas se sigue mostrando').toEqual(0);
    expect(limpia.imagen, 'La imagen del producto se sigue mostrando').toEqual(inicial.imagen);

    // Salir
    await btnSalir(page).first().click();
    await expect(page.locator('#cont_ppal_consulta_prod'), 'No salió de Consulta Productos').toHaveCount(0, { timeout: 10000 });
    await cerrarSesion360(page);
}

test.describe('Prueba Consulta Productos testERP Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Consulta del producto 010203 y limpieza a los 10 segundos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testPosWebConfig);
    });
});
