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

const CODIGO = '1234567';
const DESCRIPCION = 'MIDESC123';
const PORCENTAJE = '87500';
const DESCRIPCION_EDIT = 'MINUEVADESC';
const PORCENTAJE_EDIT = '10278';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'TARIFAS AUT. RETENCIÓN');
        await eliminarRegistroSiExiste(t, '#gridTarifasCree', CODIGO);
        await t
            .click('#gridTarifasCree .dx-icon.dx-icon-add')
            .typeText('#txtTarifaCree_Idfoco', CODIGO)
            .typeText('#txtTarifaCree_Descripcion .dx-texteditor-input', DESCRIPCION)
            .typeText('#txtTarifaCree_PorTar .dx-texteditor-input', PORCENTAJE)
            .click(Selector('#BtnGuardarTarifaCree span').withText('Guardar'))
            .wait(4000)
            .expect(Selector('#gridTarifasCree td').withText(CODIGO).exists).ok()
            .click(Selector('#gridTarifasCree [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtTarifaCree_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTarifaCree_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click('#txtTarifaCree_PorTar .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTarifaCree_PorTar .dx-texteditor-input', PORCENTAJE_EDIT)
            .click(Selector('#BtnGuardarTarifaCree span').withText('Guardar'))
            .wait(2000);
        await eliminarRegistroDesdeGrid(t, '#gridTarifasCree');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Tarifa AUT. RETENCION - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Tarifa AUT. RETENCIÓN testhappgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Tarifa AUT. RETENCION - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Tarifa AUT. RETENCIÓN testhappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
