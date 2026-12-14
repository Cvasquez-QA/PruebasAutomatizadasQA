import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
    //En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan
import {
    abrirMaestros,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';

const CODIGO_ENTIDAD = 'mientidad123';
const DESCRIPCION_ENTIDAD = 'midescentidadfin';
const DESCRIPCION_EDITADA = 'minuevadesc';
const CODIGO_ACH = 'miacn()';
const CODIGO_ACH_ALTERNO = 'miach#';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'ENTIDADESFIN');
    await eliminarRegistroSiExiste(t, '#gridEntidadesFinancieras', CODIGO_ENTIDAD);

    await t
        .click('#gridEntidadesFinancieras .dx-icon.dx-icon-add')
    //Se ingresa la información para la creación de la entidad financiera
        .typeText('#txtIdEntidadfoco', CODIGO_ENTIDAD)
        .typeText('#txtEntidadFinanciera_Descripcion .dx-texteditor-input', DESCRIPCION_ENTIDAD)
        .typeText('#txtEntidadFinanciera_CodigoAch .dx-texteditor-input', CODIGO_ACH)
        .typeText('#txtEntidadFinanciera_CodigoAch1 .dx-texteditor-input', CODIGO_ACH_ALTERNO)
        .click(Selector('#BtnActualizarEntidadFinanciera span').withText('Guardar'))
        .wait(2000)
    //Se valida la creación
        .expect(Selector('#gridEntidadesFinancieras td').withText(CODIGO_ENTIDAD).exists).ok()
    //Se edita
        .click(Selector('#gridEntidadesFinancieras [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtEntidadFinanciera_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtEntidadFinanciera_Descripcion .dx-texteditor-input', DESCRIPCION_EDITADA)
        .click(Selector('#BtnActualizarEntidadFinanciera span').withText('Guardar'))
        .wait(2000)
    //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridEntidadesFinancieras');
    await t.switchToMainWindow();
    await cerrarSesion(t);
}

fixture `Prueba Entidad Financiera Happgi Nomina - Mi Happgi`
    .page(miHappgiNominaConfig.pagina);

test('Prueba Entidad Financiera - Mi Happgi', async t => {
    await ejecutarPrueba(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture `Prueba Entidad Financiera Happgi Nomina - Test HappgiLite`
    .page(testHappgiLiteNominaConfig.pagina);

test('Prueba Entidad Financiera - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteNominaConfig, ingresarAplicacion);
});
