import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirMaestros,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    filtrarPor,
} from '../../../../../../Funciones/HelpersHappgi.js';
    //En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan

const CODIGO_EMPRESA = '1';
const CIUDAD_EMPRESA = 'MEDELLÍN';
const CIUDAD_EMPRESA_EDITADA = 'AGUADAS';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'EMPRESAS');

    await t
        .expect((Selector('#gridEmpresas td').withText(CODIGO_EMPRESA)).exists).ok('no se encuentra registrada la empresa 1')
        .click(Selector('#gridEmpresas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click(Selector('#txtEmpresa_Ciudad .dx-lookup-field'))
        //.typeText('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input','05001')
        //.wait(2000)
        await filtrarPor(t, CIUDAD_EMPRESA_EDITADA);
            await seleccionarOpcion(t, CIUDAD_EMPRESA_EDITADA);
    await t
        .click(Selector('#BtnGuardarEmpresa span').withText('Guardar'))
        .click(Selector('#gridEmpresas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .expect(Selector('#txtEmpresa_Ciudad .dx-lookup-field').withText(CIUDAD_EMPRESA).visible).ok('no se encuentra registrada la ciudad')
        .click(Selector('#txtEmpresa_Ciudad .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, CIUDAD_EMPRESA);
    await t
        .click(Selector('#BtnGuardarEmpresa span').withText('Guardar'))
    await t.switchToMainWindow();
    await cerrarSesion(t);
}

fixture `Prueba Empresas Happgi Nomina - Mi Happgi`
    .page(miHappgiNominaConfig.pagina);

test('Prueba Empresas - Mi Happgi', async t => {
    await ejecutarPrueba(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture `Prueba Empresas Happgi Nomina - Test HappgiLite`
    .page(testHappgiLiteNominaConfig.pagina);

test('Prueba Empresas - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteNominaConfig, ingresarAplicacion);
});