import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const CODIGO = 'MICIUDAD';
const DESCRIPCION = 'MIDESCRIPCION';
const NUEVA_DESCRIPCION = 'MINUEVADESCRIPCION';

async function ejecutarPruebaCiudadesHappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'CIUDADES');
    await eliminarRegistroSiExiste(t, '#gridCiudades', CODIGO);
    await t
        .click('#gridCiudades .dx-icon.dx-icon-add')
        .typeText('#txtCiudad_Idfocus', CODIGO)
        .typeText('#txtCiudad_Descripcion .dx-texteditor-input', DESCRIPCION)
        .click(Selector('#txtCiudad_Zonas .dx-lookup-field'))
        .click(Selector('.dx-list-item').withText('05 - ANTIOQUIA'))
        .click(Selector('#txtCiudad_Dane_Ciudad .dx-lookup-field'))
        .click(Selector('div').withText('13006 - ACHÍ').nth(9))
        .typeText('#txtCiudad_Dane_Pais .dx-texteditor-input', 'MIPAIS')
        .click(Selector('#txtCiudad_Dane_PaisIso .dx-lookup-field'))
        .click(Selector('div').withText('AF - Afganistán').nth(9))
        .click(Selector('#BtnGuardarCiudad span').withText('Guardar'))
        .wait(3000)
        .expect(Selector('#gridCiudades td').withText(CODIGO).exists).ok()
        .click(Selector('#gridCiudades [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtCiudad_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtCiudad_Descripcion .dx-texteditor-input', NUEVA_DESCRIPCION)
        .click(Selector('#BtnGuardarCiudad div').withText('Guardar'))
        .wait(4000);
    await eliminarRegistroSiExiste(t, '#gridCiudades', CODIGO);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Ciudades - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Ciudades Happgi CRUD - Test Happgi', async t => {
    await ejecutarPruebaCiudadesHappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Ciudades - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Ciudades Happgi CRUD - MiHappgi', async t => {
    await ejecutarPruebaCiudadesHappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
