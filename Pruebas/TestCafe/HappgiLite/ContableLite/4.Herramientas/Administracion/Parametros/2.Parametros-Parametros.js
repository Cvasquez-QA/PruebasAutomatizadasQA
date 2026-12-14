import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// En Happgi Lite la pestaña "Parámetros" solo muestra "Mostrar en documentos > ParamDoc 1".
// Los parámetros de terceros, productos, F4/F8, etc. están ocultos, por eso la prueba solo valida ParamDoc 1.
const CAMPO_DOC_PARAMETRO_1 = '#TxtParametrosGenerales_Params_StrDocParametro1 .dx-texteditor-input';
const DOC_PARAM_1_PRUEBA = 'ParametroDocQA';
const MENSAJE_VALIDACION = 'No se guardó el cambio';

async function abrirPestanaParametros(t) {
    await abrirHerramientas(t, 'PARÁMETROS');
    await t
        .wait(3000)
        .click('#tabs_parametros_Params')
        .click(Selector('#BtnEditar div').withText('Editar'))
        .wait(2000)
        .click('#tabs_parametros_Params')
        .expect(Selector(CAMPO_DOC_PARAMETRO_1).visible).ok('No se ve el campo ParamDoc 1');
}

async function guardarDocParametro1(t, valor) {
    await t
        .click(CAMPO_DOC_PARAMETRO_1)
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(CAMPO_DOC_PARAMETRO_1, valor)
        .click(Selector('#BtnGuardar div').withText('Guardar'))
        .click(Selector('button').withText('Aceptar'))
        .wait(2000);
}

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirPestanaParametros(t);
    const valorOriginal = await Selector(CAMPO_DOC_PARAMETRO_1).value;
    await guardarDocParametro1(t, DOC_PARAM_1_PRUEBA);
    await cerrarPestana(t);

    await abrirPestanaParametros(t);
    await t.expect(Selector(CAMPO_DOC_PARAMETRO_1).value).eql(DOC_PARAM_1_PRUEBA, MENSAJE_VALIDACION);

    // Restaurar el valor que tenía antes de la prueba
    await guardarDocParametro1(t, valorOriginal || 'Parametro Doc 1');
    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture `Prueba Parametros - Parametros - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Parametros Happgi Contable - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteContableConfig, ingresarAplicacion);
});

// fixture `Prueba Parametros - Parametros - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Parametros Happgi Contable - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
