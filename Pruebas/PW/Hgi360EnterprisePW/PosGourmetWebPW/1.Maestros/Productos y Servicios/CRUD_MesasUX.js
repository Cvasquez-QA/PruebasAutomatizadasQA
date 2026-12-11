import { test, expect } from '@playwright/test';
import { llenarCampos, guardarYConfirmar } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import {
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    filaGrid360,
    ingresarAplicacion,
    minimizarMenu360,
    existe,
    textoExacto
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../../../../../Funciones/MenuMaestros360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Mesas - test.hgi360.com POS Gourmet (Maestros). Validado en el navegador el 25-nov-2026.
// Prueba propia: el botón Nuevo no tiene id (#BtnNuevo...) y las acciones de fila no tienen aria-label
// (se usan las clases erp-grid-action--default = Editar y erp-grid-action--danger = Eliminar).
const MESAS = {
    maestro: 'Mesas',
    grid: 'gridMesasPV',
    guardar: 'BtnGuardarMesa',
    codigo: '999'
};

const btnNuevo = page => page.locator('#TabsMenu .dx-toolbar [aria-label="Nuevo"]').filter({ visible: true });
const btnConfirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });

async function accionMesa(page, clase) {
    const boton = filaGrid360(page, MESAS.grid, MESAS.codigo).locator(`.erp-grid-action--${clase}`);
    await expect(boton.first(), `No apareció la acción ${clase} en la mesa ${MESAS.codigo}`).toBeAttached({ timeout: 15000 });
    await boton.nth(0).click();
}

async function eliminarMesa(page) {
    await accionMesa(page, 'danger');
    await btnConfirmar(page).first().click({ timeout: 10000 });
    await page.waitForTimeout(2000);
    await buscarEnGrid360(page, MESAS.grid, MESAS.codigo);
    await expect(filaGrid360(page, MESAS.grid, MESAS.codigo), `La mesa ${MESAS.codigo} sigue en el grid después de eliminarla`)
        .toHaveCount(0, { timeout: 15000 });
}

test.describe('Prueba Mesas - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Mesas CRUD - Test Hgi360 Gourmet', async ({ page }) => {
        await ingresarAplicacion(page, testGourmetConfig);
        await abrirMaestroConfig360(page, testGourmetConfig, MESAS.maestro);
        await minimizarMenu360(page);

        // Limpieza si quedó de una ejecución anterior
        await buscarEnGrid360(page, MESAS.grid, MESAS.codigo);
        if (await existe(filaGrid360(page, MESAS.grid, MESAS.codigo), 5000)) {
            await eliminarMesa(page);
        }

        // Crear
        await expect(btnNuevo(page).first(), 'No apareció el botón Nuevo de Mesas').toBeAttached({ timeout: 15000 });
        await btnNuevo(page).first().click();
        await llenarCampos(page, [
            { id: 'txtIdMesaPV', valor: MESAS.codigo },
            { id: 'txtTipoMobiliario', tipo: 'lookup', opcion: /^0 - Mesas/ },
            { id: 'txtCapacidad', valor: 4 },
            { id: 'txtCantidad', valor: 2 },
            { id: 'txtAlto', valor: 1 },
            { id: 'txtAncho', valor: 1 }
        ]);
        await expect(page.locator('#txtEstado.dx-checkbox-checked').first(), 'La mesa nueva no quedó Activa por defecto').toBeAttached();
        await guardarYConfirmar(page, MESAS.guardar, /guardad|cread/i, `Crear Mesa ${MESAS.codigo}`);
        await buscarEnGrid360(page, MESAS.grid, MESAS.codigo);
        await expect(filaGrid360(page, MESAS.grid, MESAS.codigo).first(), `No se encontró la mesa ${MESAS.codigo} después de crearla`)
            .toBeAttached({ timeout: 15000 });

        // Editar: capacidad 4 -> 6
        await accionMesa(page, 'default');
        await expect(page.locator(`#${MESAS.guardar}`).filter({ visible: true }).first(), 'No se abrió el formulario de edición de Mesas')
            .toBeAttached({ timeout: 15000 });
        await llenarCampos(page, [{ id: 'txtCapacidad', valor: 6 }]);
        await guardarYConfirmar(page, MESAS.guardar, /actualizad/i, `Editar Mesa ${MESAS.codigo}`);
        await buscarEnGrid360(page, MESAS.grid, MESAS.codigo);
        await expect(filaGrid360(page, MESAS.grid, MESAS.codigo).locator('td').filter({ hasText: textoExacto('6') }).first(),
            `No se ve la capacidad editada (6) en la mesa ${MESAS.codigo}`).toBeAttached({ timeout: 15000 });

        // Eliminar
        await eliminarMesa(page);
        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
