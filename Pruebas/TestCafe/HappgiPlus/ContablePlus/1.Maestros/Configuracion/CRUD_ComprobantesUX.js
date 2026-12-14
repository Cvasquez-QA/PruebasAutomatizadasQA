import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    cerrarPestana,
    eliminarRegistroSiExiste,
    seleccionarOpcion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Comprobantes. Revisado en vivo el 14-dic-2026 (empresa 8902, AutContable).
 * Crea el comprobante 98 (código, descripción y transacción 21), lo edita y lo elimina.
 * Hallazgo del 14-dic-2026: al guardar, api/Comprobantes/Insertar responde 500 "Método no encontrado:
 * 'Boolean HGICtrlGeneral.Configuracion.Ctrl_Transacciones.ActualizarComprobante(System.String, System.String)'"
 * (con o sin transacción) y el comprobante no se crea. La prueba falla mientras el ERP tenga ese error
 * (caso para desarrollo); no se ajustó para que pase.
 */
const GRID = '#ListagridComprobantes';
const CODIGO = '98';
const DESCRIPCION = 'ComprobanteQA';
const DESCRIPCION_EDIT = 'ComprobanteQAEditado';
const TRANSACCION = 'AJUSTE SALIDA DE INVENTARIO';

const fila = texto => Selector(`${GRID} tr.dx-data-row`).withText(texto);
const btnActualizar = Selector(`${GRID} .dx-toolbar .dx-button[aria-label="refresh"]`);
const avisoError = Selector('.swal2-popup').filterVisible().withText(/error|no encontrado/i);

async function guardar(t, momento) {
    await t.click('#BtnGuardarComprobante').wait(2500);
    if (await avisoError.exists) {
        const texto = (await avisoError.innerText).replace(/\s+/g, ' ');
        await t.expect(false).ok(`${momento}: el ERP respondió "${texto}"`);
    }
}

fixture `Prueba Comprobantes - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Prueba Comprobantes CRUD - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
    await abrirMaestros(t, 'Comprobantes');
    await t.expect(Selector(GRID).with({ timeout: 20000 }).visible).ok('No cargó el grid de Comprobantes');
    await eliminarRegistroSiExiste(t, GRID, DESCRIPCION, 1);

    // Crear
    await t
        .click(Selector(`${GRID} .dx-toolbar .dx-button[aria-label="add"]`))
        .typeText('#txtMaestroComprobante_Codigo .dx-texteditor-input', CODIGO, { replace: true })
        .typeText('#txtMaestroComprobante_Descripcion .dx-texteditor-input', DESCRIPCION, { replace: true })
        .click('#txtMaestroComprobante_Transaccion .dx-lookup-field');
    await seleccionarOpcion(t, TRANSACCION);
    await guardar(t, 'Crear comprobante');
    await t
        .click(btnActualizar)
        .expect(fila(DESCRIPCION).with({ timeout: 15000 }).exists).ok('El comprobante no quedó en el grid');

    // Editar
    await t
        .click(fila(DESCRIPCION).find('.dx-link-edit.dx-icon-edit'))
        .typeText('#txtMaestroComprobante_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT, { replace: true });
    await guardar(t, 'Editar comprobante');
    await t
        .click(btnActualizar)
        .expect(fila(DESCRIPCION_EDIT).with({ timeout: 15000 }).exists).ok('No se guardó la descripción editada');

    // Eliminar
    await eliminarRegistroSiExiste(t, GRID, DESCRIPCION_EDIT, 1);
    await t
        .click(btnActualizar)
        .expect(fila(DESCRIPCION_EDIT).with({ timeout: 15000 }).exists).notOk('El comprobante no se eliminó');
    await cerrarPestana(t);
    await cerrarSesion(t);
});
