import { Selector } from 'testcafe';
import {
    abrirMovimiento,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
} from '../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Valida que los totales del documento (Imp. consumo, IVA, subtotal y total) sean la suma de los detalles.
// Antes el archivo no compilaba (cadenas de acciones cortadas por declaraciones), por eso el reporte quedaba vacío.
// 8901 no tiene la transacción 25 VALIDACION CAMPOS de 8902: se usa la 01 (revisado en vivo el 14-dic-2026)
const FILTRO_TX = '01';
const TX_DOCUMENTO = '01 - FACTURA DE VENTA ELECTRÓNICA';
const PRODUCTO_01 = '01';
const PRODUCTO_03 = '03';
const PRODUCTO_05 = '05';
const PREFIJO_SETP = 'SETP - ';

const campoNumero = Selector('#txtDocumento .dx-texteditor-input');
const buscadorLista = Selector('.dx-overlay-content .dx-texteditor-input').filterVisible().nth(0);

/** Convierte '1.234,56' en 1234 (como hacía la prueba original). */
const entero = texto => parseInt(String(texto || '').replace(/\./g, ''), 10) || 0;
const valorCampo = async id => entero(await Selector(`#${id} .dx-texteditor-input`).value);
const valorDetalle = async (campo, linea) => entero(await Selector(`#txtDocumento_Detalle_${campo}_${linea}`).innerText);

async function crearDocumento(t, productos) {
    await abrirMovimiento(t, 'DOCUMENTOS');
    await t
        .click('#ListagridDocumentos .dx-icon.dx-icon-add')
        .click('#Documento_Transaccion .dx-lookup-field')
        .wait(2000)
        .typeText(buscadorLista, FILTRO_TX)
        .wait(2000);
    await seleccionarOpcion(t, TX_DOCUMENTO);
    await t
        .click('#txtDocumento_Fecha_Vence .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Fecha_Vence .dx-texteditor-input', testHappgiLiteAdminConfig.fecha)
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
        // El número lo asigna el sistema al guardar
        .expect(campoNumero.value).notEql('', 'No se asignó número al documento', { timeout: 20000 });
    const numero = await campoNumero.value;

    for (let i = 0; i < productos.length; i++) {
        const linea = i + 1;
        await t
            .click(`#txtDocumento_Detalle_Producto_${linea} .dx-icon.dx-icon-search`)
            .click(Selector('#gridF4Productos td').withText(productos[i]))
            .wait(2000)
            .pressKey('enter')
            .click(`#txtDocumento_Detalle_Boton_${linea} .dx-icon.dx-icon-check`)
            .wait(2000);
    }
    await t
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
        .wait(3000);
    await cerrarPestana(t);
    return numero;
}

async function abrirDocumento(t, numero) {
    await abrirMovimiento(t, 'DOCUMENTOS');
    await t
        .click('#filtros_Documento_NumeroDocumento .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#filtros_Documento_NumeroDocumento .dx-texteditor-input', numero)
        .click(Selector('#PnlConsultaDocumentos span').withText('Consultar'))
        .wait(3000)
        .expect(Selector('#ListagridDocumentos td').withText(PREFIJO_SETP + numero).exists).ok('no se encuentra el documento', { timeout: 15000 })
        .click(Selector('#ListagridDocumentos tr.dx-data-row').withText(PREFIJO_SETP + numero).find('.dx-link-edit.dx-icon-edit'))
        .wait(4000);
}

async function validarTotales(t, lineas) {
    let sumImpuesto1 = 0;
    let sumImpuesto2 = 0;
    let sumSubTotal = 0;
    let sumIva = 0;
    for (let i = 1; i <= lineas; i++) {
        sumSubTotal += await valorDetalle('total', i);
        sumImpuesto1 += await valorDetalle('VrImpuesto', i);
        sumImpuesto2 += await valorDetalle('VrImpuesto2', i);
        sumIva += await valorDetalle('VrIva', i);
    }
    await t
        .expect(await valorCampo('txtDocumento_ImpCon')).eql(sumImpuesto1 + sumImpuesto2, 'El impuesto al consumo no es la suma de los detalles')
        .expect(await valorCampo('txtDocumento_Iva')).eql(sumIva, 'El IVA no es la suma de los detalles')
        .expect(await valorCampo('txtDocumento_SubTotal')).eql(sumSubTotal, 'El subtotal no es la suma de los detalles')
        .expect(await valorCampo('txtDocumento_Total')).eql(sumSubTotal + sumImpuesto1 + sumImpuesto2 + sumIva, 'El total no corresponde a subtotal + impuestos');
}

async function eliminarDocumentoAbierto(t) {
    await t
        .click(Selector('#BtnEliminarDocumento span').withText('Eliminar'))
        .click(Selector('.swal2-popup button').withText('Aceptar').filterVisible())
        .wait(3000);
}

async function ejecutarPrueba(t, config, ingresar, productos) {
    await ingresar(t, config);
    const numero = await crearDocumento(t, productos);
    await abrirDocumento(t, numero);
    await validarTotales(t, productos.length);
    // Se elimina el documento de prueba
    await eliminarDocumentoAbierto(t);
    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture `Prueba Valores Documentos - Impuestos no incluídos - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Valores Documento 1 detalle - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion, [PRODUCTO_01]);
});

test('Prueba Valores Documento varios detalles - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion, [PRODUCTO_01, PRODUCTO_03, PRODUCTO_05]);
});

// fixture `Prueba Valores Documentos - Impuestos no incluídos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Valores Documento 1 detalle - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi, [PRODUCTO_01]);
// });
