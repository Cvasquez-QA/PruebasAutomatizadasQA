import { Selector } from 'testcafe';
import { prepararNavegador360, limpiarCache360, llenarCampos, guardarYConfirmar } from '../../../../../../Funciones/HelpersMaestros360.js';
import {
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    filaGrid360,
    ingresarAplicacion,
    minimizarMenu360
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { abrirMaestroConfig360 } from '../../../../../../Funciones/MenuMaestros360.js';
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

const btnNuevo = Selector('#TabsMenu .dx-toolbar [aria-label="Nuevo"]').filterVisible();
const btnConfirmar = Selector('button.swal2-confirm').filterVisible();

async function accionMesa(t, clase) {
    const boton = filaGrid360(MESAS.grid, MESAS.codigo).find(`.erp-grid-action--${clase}`);
    await t
        .expect(boton.with({ timeout: 15000 }).exists).ok(`No apareció la acción ${clase} en la mesa ${MESAS.codigo}`)
        .click(boton.nth(0));
}

async function eliminarMesa(t) {
    await accionMesa(t, 'danger');
    await t.click(btnConfirmar.with({ timeout: 10000 })).wait(2000);
    await buscarEnGrid360(t, MESAS.grid, MESAS.codigo);
    await t.expect(filaGrid360(MESAS.grid, MESAS.codigo).exists)
        .notOk(`La mesa ${MESAS.codigo} sigue en el grid después de eliminarla`, { timeout: 15000 });
}

fixture `Prueba Mesas - Test Hgi360 Gourmet`
    .page(testGourmetConfig.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testGourmetConfig.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Mesas CRUD - Test Hgi360 Gourmet', async t => {
    await ingresarAplicacion(t, testGourmetConfig);
    await abrirMaestroConfig360(t, testGourmetConfig, MESAS.maestro);
    await minimizarMenu360(t);

    // Limpieza si quedó de una ejecución anterior
    await buscarEnGrid360(t, MESAS.grid, MESAS.codigo);
    if (await filaGrid360(MESAS.grid, MESAS.codigo).with({ timeout: 5000 }).exists) {
        await eliminarMesa(t);
    }

    // Crear
    await t.expect(btnNuevo.with({ timeout: 15000 }).exists).ok('No apareció el botón Nuevo de Mesas').click(btnNuevo);
    await llenarCampos(t, [
        { id: 'txtIdMesaPV', valor: MESAS.codigo },
        { id: 'txtTipoMobiliario', tipo: 'lookup', opcion: /^0 - Mesas/ },
        { id: 'txtCapacidad', valor: 4 },
        { id: 'txtCantidad', valor: 2 },
        { id: 'txtAlto', valor: 1 },
        { id: 'txtAncho', valor: 1 }
    ]);
    await t.expect(Selector('#txtEstado.dx-checkbox-checked').exists).ok('La mesa nueva no quedó Activa por defecto');
    await guardarYConfirmar(t, MESAS.guardar, /guardad|cread/i, `Crear Mesa ${MESAS.codigo}`);
    await buscarEnGrid360(t, MESAS.grid, MESAS.codigo);
    await t.expect(filaGrid360(MESAS.grid, MESAS.codigo).with({ timeout: 15000 }).exists)
        .ok(`No se encontró la mesa ${MESAS.codigo} después de crearla`);

    // Editar: capacidad 4 -> 6
    await accionMesa(t, 'default');
    await t.expect(Selector(`#${MESAS.guardar}`).filterVisible().with({ timeout: 15000 }).exists)
        .ok('No se abrió el formulario de edición de Mesas');
    await llenarCampos(t, [{ id: 'txtCapacidad', valor: 6 }]);
    await guardarYConfirmar(t, MESAS.guardar, /actualizad/i, `Editar Mesa ${MESAS.codigo}`);
    await buscarEnGrid360(t, MESAS.grid, MESAS.codigo);
    await t.expect(filaGrid360(MESAS.grid, MESAS.codigo).find('td').withExactText('6').with({ timeout: 15000 }).exists)
        .ok(`No se ve la capacidad editada (6) en la mesa ${MESAS.codigo}`);

    // Eliminar
    await eliminarMesa(t);
    await cerrarPestana360(t);
    await cerrarSesion360(t);
});
