import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaTomaFisicaYAjuste(t, config, ingresar) {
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
        .wait(2000)
        .click(Selector('td').withText(PRODUCTO))
        .pressKey('enter');

    await ingresarValorFisicoTomaFisica(t, 1, VALOR_TOMA_FISICA);

    await t
        .typeText('#txtTomaFisica_Detalle_Observaciones_1 .dx-texteditor-input', 'PruebaObs')
        .click('#txtTomaFisica_Detalle_Boton_1 .dx-button-content')
        .click(Selector('#BtnFinalizarTF span').withText('Finalizar'))
        .expect(Selector('.swal2-content div').withText('Se ha ejecutado el proceso de toma física correcta').exists).ok()
        .click(Selector('button').withText('Aceptar'));
    await cerrarPestana(t);
    await abrirDocumentos(t);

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
        .expect(Selector('[class^="dx-overlay-content dx-toast-success dx-toast-conte"] div').withText('Documento guardado con exito').exists).ok();
    await cerrarPestana(t);
    await abrirMaestros(t, 'PRODUCTOS');
    await filtrarYEditarProducto(t);
    await filtrarSaldoBodega(t);

    const saldoFinal = await obtenerSaldoProducto();

    await t.expect(saldoFinal).eql(VALOR_TOMA_FISICA);

    await t
        .click('#BtnGuardarProducto')
        .wait(2000);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Inventario Toma Fisica - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Toma fisica y ajuste de inventario POS - Test Happgi', async t => {
    await ejecutarPruebaTomaFisicaYAjuste(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Inventario Toma Fisica - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Toma fisica y ajuste de inventario POS - MiHappgi', async t => {
    await ejecutarPruebaTomaFisicaYAjuste(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
