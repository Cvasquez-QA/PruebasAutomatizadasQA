import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'micodigo123';
const DESCRIPCION = 'midectaridaimpuyesto';
const PORCENTAJE = '333';
const DESCRIPCION_EDIT = 'minuevadesc';
const PORCENTAJE_EDIT = '12,2';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'TARIFAS DE IMPUESTO');
        await eliminarRegistroSiExiste(t, '#gridTarifasImpto1', CODIGO);
        await t
            .click('#gridTarifasImpto1 .dx-icon.dx-icon-add')
            .typeText('#txtIntIdCodigo', CODIGO)
            .typeText('#txtTarifaImpto1_Descripcion .dx-texteditor-input', DESCRIPCION)
            .typeText('#txtTarifaImpto1_Porcentaje .dx-texteditor-input', PORCENTAJE)
            .click(Selector('#BtnGuardarTarifaImpto1 span').withText('Guardar'))
            .wait(4000)
            .expect(Selector('#gridTarifasImpto1 td').withText(CODIGO).exists).ok()
            .click(Selector('#gridTarifasImpto1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtTarifaImpto1_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTarifaImpto1_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click('#txtTarifaImpto1_Porcentaje .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTarifaImpto1_Porcentaje .dx-texteditor-input', PORCENTAJE_EDIT)
            .click(Selector('#BtnGuardarTarifaImpto1 span').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridTarifasImpto1');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Tarifa de Impuesto - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Tarifa de Impuesto testhappgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Tarifa de Impuesto - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Tarifa de Impuesto testhappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
