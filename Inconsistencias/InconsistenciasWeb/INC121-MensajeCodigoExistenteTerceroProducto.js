import { Selector } from 'testcafe';
import {
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe,
    nuevoRegistroGrid360
} from '../../Funciones/HelpersHgi360Web.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC121 - Mensaje al crear tercero o producto con un código que ya existe (20-nov-2026).
 * En Maestros > Terceros y Maestros > Productos, al digitar en Nuevo un código ya registrado y salir del
 * campo, el ERP muestra el error debajo del campo (.erp-form-error__text). No se guarda nada.
 *
 * Mensajes validados en test.hgi360.com el 20-nov-2026:
 *  - "Ya existe un tercero con la identificación 1000099598 (Vasquez Suarez Camilo)."
 *  - "Ya existe un producto con el código 01 (INSUMOS EQUIPOS DE COMPUTO)."
 */

const CODIGO_TERCERO = '1000099598';
const MSG_TERCERO = 'Ya existe un tercero con la identificación 1000099598 (Vasquez Suarez Camilo).';
const CODIGO_PRODUCTO = '01';
const MSG_PRODUCTO = 'Ya existe un producto con el código 01 (INSUMOS EQUIPOS DE COMPUTO).';

const errorFormulario = texto => Selector('.erp-form-error__text').filterVisible().withExactText(texto);

async function cancelarYCerrar(t, maestro) {
    const confirmar = Selector('button.swal2-confirm').filterVisible();
    if (await confirmar.exists) {
        await t.click(confirmar);
    }
    const btn = Selector(`[id^="BtnCancelar${maestro}"]`).filterVisible();
    if (await btn.exists) {
        await t.click(btn.nth(0));
    }
    await cerrarPestana360(t);
}

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);

    // Terceros: Nuevo con identificación existente
    await abrirMaestros360(t, 'Terceros', 'terceros');
    await nuevoRegistroGrid360(t, 'gridTerceros');
    const idTercero = Selector('#txtTercero_Id .dx-texteditor-input');
    await t
        .typeText(idTercero.with({ timeout: 15000 }), CODIGO_TERCERO, { replace: true })
        .pressKey('enter')
        .pressKey('tab')
        .expect(errorFormulario(MSG_TERCERO).with({ timeout: 10000 }).exists).ok(
            `No apareció el mensaje de tercero existente: "${MSG_TERCERO}"`
        );
    await cancelarYCerrar(t, 'Tercero');

    // Productos: Nuevo con código existente
    await abrirMaestros360(t, 'Productos', 'productos');
    await nuevoRegistroGrid360(t, 'gridProductos');
    const idProducto = Selector('#txtIdProducto .dx-texteditor-input').filterVisible();
    await t
        .expect(idProducto.with({ timeout: 15000 }).exists).ok('No se encontró el campo Código del producto')
        .typeText(idProducto.nth(0), CODIGO_PRODUCTO, { replace: true })
        .pressKey('enter')
        .pressKey('tab')
        .expect(errorFormulario(MSG_PRODUCTO).with({ timeout: 10000 }).exists).ok(
            `No apareció el mensaje de producto existente: "${MSG_PRODUCTO}"`
        );
    await cancelarYCerrar(t, 'Producto');

    await cerrarSesion360(t);
}

fixture `INC121 Mensaje codigo existente tercero y producto - Test Hgi360 Admin`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('INC121 Mensaje codigo existente tercero y producto - Test Hgi360 Admin', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});
