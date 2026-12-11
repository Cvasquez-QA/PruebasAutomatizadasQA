import { Selector } from 'testcafe';
import {
    abrirMaestros,
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const iframeTab = Selector('iframe').withAttribute('id', /^iframe_tab_/);
const celdaSaldoBodega = Selector('#gridProductosSaldos .dx-data-row td[aria-colindex="2"]');

const PRODUCTO = '010202';
const BODEGA = '0 - GENERAL';
const BODEGA_FILTRO = '0';
const valorTomaFisica = 10;
const TX_AJUSTE_ENTRADA = 'AJUSTE ENTRADA';
const TX_AJUSTE_SALIDA = 'AJUSTE SALIDA';
const FILTRO_AJUSTE = 'ajuste';
const FILTRO_SALIDA = 'salida';
const OBSERVACION_TOMA_FISICA = 'PruebaObs';

const parseNumeroTexto = texto => parseFloat(String(texto).replace(/\./g, '').replace(/,/g, '.')) || 0;

const abrirTomaFisica = async t => {
    await t
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('span').withText('INVENTARIO - TOMA FÍSICA'))
        .wait(1500)
        .switchToIframe(iframeTab)
        .wait(1500);
};

const filtrarYEditarProducto = async t => {
    await t
        .typeText('#gridProductos .dx-texteditor-input', PRODUCTO)
        .wait(2000)
        .click(Selector('#gridProductos [class^="dx-button-mode-contained dx-link dx-link-edit"]').nth(1));
};

const filtrarSaldoBodega = async t => {
    await t
        .click('#gridProductosSaldos .dx-button-content')
        .typeText('#gridProductosSaldos .dx-texteditor-input', BODEGA_FILTRO)
        .wait(2000);
};

const obtenerSaldoProducto = async () => {
    const texto = await celdaSaldoBodega.innerText;
    return parseNumeroTexto(texto);
};

const seleccionarTransaccionAjuste = async (t, valorSaldoProducto) => {
    if (valorTomaFisica < valorSaldoProducto) {
        await filtrarPor(t, FILTRO_AJUSTE);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_AJUSTE_ENTRADA);
    } else {
        await filtrarPor(t, FILTRO_SALIDA);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_AJUSTE_SALIDA);
    }
};

const ingresarValorFisicoTomaFisica = async (t, indice, valor) => {
    const campo = `#txtTomaFisica_Detalle_Fisico_cursor_${indice}`;

    await t
        .click(campo)
        .pressKey('enter')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(campo, String(valor))
        .pressKey('enter');
};

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'PRODUCTOS');
        await filtrarYEditarProducto(t);
        await filtrarSaldoBodega(t);
    
        const valorSaldoProducto = await obtenerSaldoProducto();
    
        await t
            .click('#BtnGuardarProducto')
            .wait(2000);
    
        await cerrarPestana(t);
        await abrirTomaFisica(t);
    
        await t
            .click('#TomaFisica_Bodega .dx-lookup-field')
            .click(Selector('.dx-item.dx-list-item').withText(BODEGA))
            .click(Selector('#BtnEliminarTF div').withText('Eliminar'))
            .click(Selector('button').withText('Aceptar'))
            .click('#txtTomaFisica_Detalle_Producto_1 .dx-button-content')
            .typeText('#txtFiltroCodigo_', PRODUCTO)
            .click(Selector('td').withText(PRODUCTO))
            .pressKey('enter');
    
        await ingresarValorFisicoTomaFisica(t, 1, valorTomaFisica);
    
        await t
            .typeText('#txtTomaFisica_Detalle_Observaciones_1 .dx-texteditor-input', OBSERVACION_TOMA_FISICA)
            .click('#txtTomaFisica_Detalle_Boton_1 .dx-button-content')
            .click(Selector('#BtnFinalizarTF span').withText('Finalizar'))
            .expect(Selector('.swal2-content div').withText('Se ha ejecutado el proceso de toma física correcta').exists).ok()
            .click(Selector('button').withText('Aceptar'));
    
        await cerrarPestana(t);
        await abrirMovimiento(t, 'DOCUMENTOS');
    
        await t
            .click('#ListagridDocumentos .dx-icon.dx-icon-add')
            .click('#Documento_Transaccion .dx-lookup-field');
    
        await seleccionarTransaccionAjuste(t, valorSaldoProducto);
    
        await t
            .click(Selector('#Documento_Bodega .dx-lookup-field'))
            .click(Selector('.dx-item.dx-list-item').withText(BODEGA))
            .click(Selector('#BtnGuardarDocumento div').withText('Guardar'))
            .click(Selector('#BtnAjuste span').withText('AJUSTE'))
            .click(Selector('button').withText('Aceptar'))
            // El aviso de éxito puede salir como toast o como mensaje (y con o sin tilde): se acepta cualquiera
            .expect(Selector('.dx-toast-success, .dx-toast-content, .swal2-popup, .erp-toast').withText(/guardad|[eé]xito|correctamente/i).exists)
            .ok('No se confirmó el guardado del ajuste de inventario', { timeout: 15000 });
    
        await cerrarPestana(t);
        await abrirMaestros(t, 'PRODUCTOS');
        await filtrarYEditarProducto(t);
        await filtrarSaldoBodega(t);
    
        const saldoFinal = await obtenerSaldoProducto();
    
        await t.expect(saldoFinal).eql(valorTomaFisica);
    
        await t
            .click('#BtnGuardarProducto')
            .wait(2000);
    
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Inventario - Toma Fisica - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Toma fisica y ajuste de inventario Admin - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Inventario - Toma Fisica - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Toma fisica y ajuste de inventario Admin - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
