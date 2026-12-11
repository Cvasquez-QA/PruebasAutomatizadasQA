import { Selector } from 'testcafe';
import { prepararNavegador360, limpiarCache360, llenarCampos, elegirOpcion, buscarConRefresco360 } from '../../../../../../Funciones/HelpersMaestros360.js';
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
    popupEdicion360
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { abrirMaestroConfig360 } from '../../../../../../Funciones/MenuMaestros360.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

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

const popupVisible = Selector('.dx-popup-wrapper .dx-overlay-content').filterVisible();
const editorEnsamble = Selector('#frmEnsamble').filterVisible();

/** Campo del popup de componente por su etiqueta (Cantidad y Cst Sug no tienen id propio). */
const campoPorEtiqueta = etiqueta => popupEdicion360.find('.dx-field-item')
    .filter(nodo => {
        const label = nodo.querySelector('.dx-label');
        return !!label && label.textContent.trim() === etiqueta;
    }, { etiqueta });

async function elegirEnPopup(t, sufijoId, opcion) {
    await t.click(popupEdicion360.find(`[id$="_${sufijoId}"]`));
    await elegirOpcion(t, opcion);
}

async function escribirPorEtiqueta(t, etiqueta, valor) {
    await t
        .typeText(campoPorEtiqueta(etiqueta).find('input.dx-texteditor-input'), String(valor), { replace: true })
        .pressKey('tab');
}

async function abrirComponente(t, accion) {
    if (accion === 'Nuevo') {
        await t.click(editorEnsamble.find('[aria-label="Agregar una fila"]'));
    } else {
        await accionFilaGrid360(t, ENSAMBLE.gridComponentes, ENSAMBLE.codigoComponente, accion);
    }
    await t
        .expect(popupEdicion360.with({ timeout: 15000 }).exists).ok(`No se abrió el popup del componente (${accion})`)
        .wait(1000);
}

async function cerrarEditor(t) {
    await t
        .click('#BtnCerrarEnsamble_btn')
        .expect(editorEnsamble.exists).notOk('No se cerró el editor del ensamble', { timeout: 15000 });
}

fixture `Prueba Ensamble - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdmin8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Ensamble CRUD - Test Hgi360 Standard', async t => {
    const { gridConsulta, gridComponentes, productoPadre, codigoComponente } = ENSAMBLE;

    await ingresarAplicacion(t, testAdmin8901Config);
    await abrirMaestroConfig360(t, testAdmin8901Config, ENSAMBLE.maestro, ENSAMBLE.grupo);
    await minimizarMenu360(t);
    await eliminarFilaSiExiste360(t, gridConsulta, productoPadre);

    // Crear: producto padre + un componente
    await nuevoRegistroGrid360(t, gridConsulta);
    await t.expect(Selector('#Prod_Ensamble_Copiar').filterVisible().with({ timeout: 15000 }).exists)
        .ok('No se abrió el popup "Nuevo ensamble"');
    await llenarCampos(t, [{ id: 'Prod_Ensamble_Copiar', tipo: 'lookup', opcion: productoPadre }]);
    await t
        .click(popupVisible.find('.dx-button').withExactText('Aceptar'))
        .expect(editorEnsamble.with({ timeout: 20000 }).exists).ok('No se abrió el editor del ensamble')
        .expect(editorEnsamble.withText(productoPadre).exists).ok(`El editor no muestra el producto padre ${productoPadre}`);

    await abrirComponente(t, 'Nuevo');
    await elegirEnPopup(t, 'StrProductoSecundario', ENSAMBLE.componente);
    await elegirEnPopup(t, 'StrUnidad', 'Und');
    await escribirCampoPopup360(t, 'IntTipo', 1);
    await escribirCampoPopup360(t, 'IntOrden', 1);
    await escribirPorEtiqueta(t, 'Cantidad', 2);
    await elegirEnPopup(t, 'StrBodega', /^0 - GENERAL/);
    await t
        .typeText(popupEdicion360.find('textarea[id$="_StrDetalle"]'), 'DetalleQA', { replace: true })
        .pressKey('tab');
    await guardarPopup360(t);
    await t.expect(filaGrid360(gridComponentes, codigoComponente).with({ timeout: 15000 }).exists)
        .ok(`No apareció el componente ${codigoComponente} en el ensamble`);
    await cerrarEditor(t);

    await buscarConRefresco360(t, gridConsulta, productoPadre);
    await t.expect(filaGrid360(gridConsulta, productoPadre).with({ timeout: 15000 }).exists)
        .ok(`No se encontró el ensamble ${productoPadre} después de crearlo`);

    // Editar: cambia la cantidad del componente
    await accionFilaGrid360(t, gridConsulta, productoPadre, 'Editar');
    await t.expect(editorEnsamble.with({ timeout: 20000 }).exists).ok('No se abrió el editor del ensamble en edición');
    await abrirComponente(t, 'Editar');
    await escribirPorEtiqueta(t, 'Cantidad', 3);
    await guardarPopup360(t);
    await t.expect(filaGrid360(gridComponentes, codigoComponente).find('td').withExactText('3,00').with({ timeout: 15000 }).exists)
        .ok('No quedó la cantidad editada (3,00) en el componente');
    await cerrarEditor(t);

    // Eliminar el ensamble completo desde la consulta
    await buscarEnGrid360(t, gridConsulta, productoPadre);
    await eliminarFilaGrid360(t, gridConsulta, productoPadre);
    await cerrarPestana360(t);
    await cerrarSesion360(t);
});
