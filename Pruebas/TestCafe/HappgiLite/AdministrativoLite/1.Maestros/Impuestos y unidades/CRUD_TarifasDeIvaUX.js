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

const CODIGO = 'MiCodigoTarifaIva123';
const DESCRIPCION = 'MiDescTarifaIva123';
const PORCENTAJE = '40';
const PORCENTAJE2 = '1';
const DESCRIPCION_EDIT = 'minuevadescripcion';
const PORCENTAJE2_EDIT = '7.8';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'TARIFAS DE IVA');
        await eliminarRegistroSiExiste(t, '#gridTarifasIva', CODIGO);
        await t
            .click(Selector('#gridTarifasIva .dx-button-content').nth(1))
            .typeText('#txtIntIdIva', CODIGO)
            .typeText('#txtTarifaIva_Descripcion .dx-texteditor-input', DESCRIPCION)
            .typeText('#txtTarifaIva_Porcentaje .dx-texteditor-input', PORCENTAJE)
            .typeText('#txtTarifaIva_Porcentaje2 .dx-texteditor-input', PORCENTAJE2)
            .click(Selector('#BtnGuardarTarifaIva div').withText('Guardar'))
            .wait(4000)
            .expect(Selector('#gridTarifasIva td').withText(CODIGO).exists).ok()
            .click(Selector('#gridTarifasIva [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtTarifaIva_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTarifaIva_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click('#txtTarifaIva_Porcentaje2 .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTarifaIva_Porcentaje2 .dx-texteditor-input', PORCENTAJE2_EDIT)
            .click('#BtnGuardarTarifaIva .dx-icon.dx-icon-save')
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridTarifasIva');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Tarifas de IVA - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Tarifas de IVA CRUD testhappgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Tarifas de IVA - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Tarifas de IVA CRUD testhappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
