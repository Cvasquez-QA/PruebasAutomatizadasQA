import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    asegurarDependenciaDocumento360,
    elegirTerceroDocumento,
    eliminarDocumentoActual360,
    esperarLineasDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import {
    abrirPuntoDeVenta360,
    agregarProductoPV,
    elegirTransaccionPV,
    eliminarTemporalPV,
    esperarTotalPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';
import { testAdminConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC092 - "Eliminar detalles" borra solo las líneas marcadas (y todas con "Seleccionar todos"), en Documentos
 * (TX 0101doc, Admin) y en el Punto de Venta (POS). Los documentos se eliminan.
 */

async function botonesVisibles(page, patron) {
    return page.evaluate(p => Array.from(document.querySelectorAll('[id]'))
        .filter(n => n.getClientRects().length && new RegExp(p, 'i').test(n.id))
        .map(n => n.id)
        .join(', '), patron);
}

async function eliminarSeleccion(page, prefijo) {
    const boton = page.locator(`#${prefijo}_Detalle_BtnEliminarSeleccion_btn, #${prefijo}_Detalle_BtnEliminarSeleccion`)
        .filter({ visible: true });
    if (await boton.count() === 0) {
        expect(false, `No está el botón "Eliminar detalles". Ids: ${await botonesVisibles(page, 'Eliminar|Seleccion')}`).toBeTruthy();
    }
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    await boton.first().click();
    await confirmar.first().click({ timeout: 10000 });
    await page.waitForTimeout(3000);
}

async function marcarTodos(page, prefijo) {
    const todos = page.locator(`#chk${prefijo}_SeleccionarTodos`).filter({ visible: true });
    if (await todos.count() > 0) {
        await todos.locator('.dx-checkbox-icon').click();
        return;
    }
    const checks = page.locator(
        'tr.dx-data-row .dx-select-checkbox:not(.dx-state-disabled):not(.dx-checkbox-checked)'
    ).filter({ visible: true });
    expect(await checks.count(),
        `No está el check "Seleccionar todos" ni checks por línea. Ids: ${await botonesVisibles(page, 'chk|Seleccion')}`)
        .toBeGreaterThan(0);
    for (let total = await checks.count(); total > 0; total--) {
        await checks.first().click();
        await page.waitForTimeout(500);
    }
}

async function ejecutarDocumentos(page, config) {
    const filas = page.locator('[data-testid="gridDocumentosConsulta"] tr.dx-data-row');
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });

    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, '0101doc', /^\s*0101doc -/i);
    await elegirTerceroDocumento(page, '811021438');
    await asegurarDependenciaDocumento360(page);
    await guardarDocumento360(page);
    try {
        await agregarLineaDocumento(page, '010203', { cantidad: 1 });
        await agregarLineaDocumento(page, '010202', { cantidad: 1 });
        await filas.filter({ hasText: '010202' }).locator('.dx-checkbox, .dx-select-checkbox').first().click();
        await eliminarSeleccion(page, 'Documento');
        const lineas = await esperarLineasDocumento(page, 1, 'Eliminar detalles no dejó solo la línea no marcada');
        expect(lineas[0].producto, 'Se eliminó una línea que no estaba marcada').toBe('010203');

        for (const producto of ['01', '02', '03']) {
            await agregarLineaDocumento(page, producto, { cantidad: 1 });
        }
        await marcarTodos(page, 'Documentos');
        await eliminarSeleccion(page, 'Documento');
        await esperarLineasDocumento(page, 0, 'Con "Seleccionar todos" no se eliminaron todas las líneas');
    } finally {
        if (await confirmar.count() > 0) {
            await confirmar.first().click();
        }
        await eliminarDocumentoActual360(page);
    }
    await cerrarSesion360(page);
}

async function ejecutarPuntoDeVenta(page, config) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });

    await ingresarAplicacion(page, config);
    await abrirPuntoDeVenta360(page);
    await elegirTransaccionPV(page);
    await limpiarTemporalPV(page);
    try {
        for (const producto of ['010203', '010202', '02']) {
            await agregarProductoPV(page, producto, '1');
        }
        await marcarTodos(page, 'PuntoDeVenta');
        await eliminarSeleccion(page, 'PuntoDeVenta');
        await esperarTotalPV(page, total => total === 0,
            'Con "Seleccionar todos" no se eliminaron todas las líneas del Punto de Venta');
    } finally {
        if (await confirmar.count() > 0) {
            await confirmar.first().click();
        }
        await eliminarTemporalPV(page).catch(() => undefined);
        await salirPuntoDeVenta360(page);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Eliminar Detalles INC092 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC092 - Eliminar detalles seleccionados en documento administrativo', async ({ page }) => {
        await ejecutarDocumentos(page, testAdminConfig);
    });
});

test.describe('Prueba Eliminar Detalles INC092 Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC092 - Eliminar detalles seleccionados en punto de venta', async ({ page }) => {
        await ejecutarPuntoDeVenta(page, testPosWebConfig);
    });
});