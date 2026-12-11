import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../Funciones/HelpersHgi360Web.js';
import {
    eliminarDocumentoActual360,
    escribirProductoDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC122 - Búsqueda por código/barra en el detalle del documento (test.hgi360.com, Admin > Movimientos > Documentos).
 * Al digitar 11001990801 en Producto, el ERP debe cargar el producto 010203 con el Lote 990801.
 * El documento se elimina al final.
 */

const CODIGO_BUSQUEDA = '11001990801';
const PRODUCTO = '010203';
const LOTE = '990801';
const TX = ['INC122', /^\s*INC122 -/i];

const productoCaptura = Selector('#txtDocumento_Detalle_Producto_cursor_1');
const loteCaptura = Selector('#txtDocumento_Detalle_Lote_cursor_1');

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    await nuevoDocumento360(t, TX[0], TX[1]);
    const numero = await guardarDocumento360(t);

    try {
        await escribirProductoDocumento(t, CODIGO_BUSQUEDA);
        await t
            .expect(productoCaptura.value).eql(PRODUCTO,
                `Al buscar ${CODIGO_BUSQUEDA} no quedó el producto ${PRODUCTO} (quedó "${await productoCaptura.value}")`,
                { timeout: 10000 })
            .expect(loteCaptura.with({ timeout: 10000 }).exists).ok(
                'No está el campo Lote en el detalle del documento'
            )
            .expect(loteCaptura.value).eql(LOTE,
                `Al buscar ${CODIGO_BUSQUEDA} no quedó el lote ${LOTE} (quedó "${await loteCaptura.value}")`,
                { timeout: 10000 });
    } finally {
        const confirmar = Selector('button.swal2-confirm').filterVisible();
        if (await confirmar.exists) {
            await t.click(confirmar);
        }
        await eliminarDocumentoActual360(t).catch(() => undefined);
    }
    await t.expect(Selector('#txtDocumento .dx-texteditor-input').value)
        .notOk(`No se eliminó el documento ${numero}`);
    await cerrarSesion360(t);
}

fixture `INC122 Producto y lote por codigo - Test Hgi360 Admin`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('INC122 Producto y lote por codigo - Test Hgi360 Admin', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});
