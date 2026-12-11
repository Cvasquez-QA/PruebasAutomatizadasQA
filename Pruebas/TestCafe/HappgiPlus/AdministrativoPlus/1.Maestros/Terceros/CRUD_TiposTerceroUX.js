import { Selector } from 'testcafe';
import {
    seleccionarOpcion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'PruebaCodigoTipoTerc';
const DESCRIPCION = 'descTipoTercero';
const DESCRIPCION_EDIT = 'NuevaDescripciónTipoTerceros';
const PRECIO_1 = '1 - Precio 1';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'TIPOS TERCERO');
        await eliminarRegistroSiExiste(t, '#gridTiposTerceros', CODIGO);
        await t
            .click(Selector('#gridTiposTerceros .dx-button-content').nth(1))
            .typeText('#txtIntIdTipoTercerofoco', CODIGO)
            .typeText('#txtTipoTerceros_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#BtnGuardarTipoTerceros div').withText('Guardar'))
            .wait(2000)
            .expect(Selector('#gridTiposTerceros td').withText(CODIGO).exists).ok()
            .click(Selector('#gridTiposTerceros [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtTipoTerceros_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTipoTerceros_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click('#txtTiposTerceros_IntPrecio .dx-lookup-field')
            ;
    await seleccionarOpcion(t, PRECIO_1);
    await t
            .click(Selector('#BtnGuardarTipoTerceros span').withText('Guardar'))
            .wait(2000);
        await eliminarRegistroDesdeGrid(t, '#gridTiposTerceros');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Tipo Terceros - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Tipo Tercero testHappgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Tipo Terceros - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Tipo Tercero testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
