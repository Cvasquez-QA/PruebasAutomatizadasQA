import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirHerramientas360,
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Herramientas > Parámetros > pestaña Parámetros (test.hgi360.com).
// Deja los nombres de los parámetros en los que usan como nombre de menú las pruebas CRUD:
//  - producto 1..6: Parametro11..Parametro66 (CRUD_ParametroProducto1..6)
//  - tercero 1..5: PT11..PT55 (CRUD_ParametroTercero1UX..5UX)
//  - documento 1: ParamDoc11 (CRUD_ParametroDocumento1UX)
// 14-dic-2026: se agregaron terceros y documento. En test.hgi360.com (8902) habían quedado "TerParQA2" y
// "DocParQA2" (una corrida fallida de 2.Parametros-Parametros no los restauró) y por eso no se encontraban
// en el menú las opciones PT11 y ParamDoc11. Correr esta prueba antes de los CRUD de parámetros.
const NOMBRES = [
    ...['Parametro11', 'Parametro22', 'Parametro33', 'Parametro44', 'Parametro55', 'Parametro66']
        .map((nombre, i) => ({ campo: `StrProductoParametro${i + 1}`, nombre, que: `producto ${i + 1}` })),
    ...['PT11', 'PT22', 'PT33', 'PT44', 'PT55']
        .map((nombre, i) => ({ campo: `StrTerceroParametro${i + 1}`, nombre, que: `tercero ${i + 1}` })),
    { campo: 'StrDocParametro1', nombre: 'ParamDoc11', que: 'documento 1' }
];

const campoParametro = p => `#TxtParametrosGenerales_Params_${p.campo} .dx-texteditor-input`;
const toastExito = Selector('.erp-toast[data-type="success"]').filterVisible();
const botonConfirmar = Selector('button.swal2-confirm').filterVisible();

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    await abrirHerramientas360(t, 'Parámetros');
    await t
        .click(Selector('#tabs_parametros_Params').with({ timeout: 20000 }))
        .click(Selector('#BtnEditar_btn').filterVisible().with({ timeout: 15000 }))
        .expect(Selector(campoParametro(NOMBRES[0])).filterVisible().with({ timeout: 10000 }).exists)
        .ok('No se habilitó la edición de parámetros');

    for (const p of NOMBRES) {
        await t.typeText(campoParametro(p), p.nombre, { replace: true }).pressKey('tab');
    }

    await t.click(Selector('#BtnGuardar_btn').filterVisible());
    // Según la versión, el guardado confirma con un toast o con un diálogo "Aceptar"
    if (await botonConfirmar.with({ timeout: 5000 }).exists) {
        await t.click(botonConfirmar);
    }
    await t.wait(1500);
    const hayToast = await toastExito.exists;

    // Validar recargando la pantalla de parámetros
    await cerrarPestana360(t);
    await abrirHerramientas360(t, 'Parámetros');
    await t.click(Selector('#tabs_parametros_Params').with({ timeout: 20000 }));
    for (const p of NOMBRES) {
        await t.expect(Selector(campoParametro(p)).with({ timeout: 10000 }).value)
            .eql(p.nombre, `El parámetro de ${p.que} no quedó guardado${hayToast ? '' : ' (no se vio confirmación)'}`);
    }

    await cerrarPestana360(t);
    await cerrarSesion360(t);
}

fixture `Prueba ParametroProd1 - Test Hgi360`
    .page(testAdminConfig.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdminConfig.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Config Parametros Productos, Terceros y Documentos - Test Hgi360', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});
