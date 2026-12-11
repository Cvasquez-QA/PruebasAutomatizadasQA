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
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MISector';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'SECTORES');
        await eliminarRegistroSiExiste(t, '#gridSectores', CODIGO);
        await t
            .click('#gridSectores .dx-icon.dx-icon-add')
            .typeText('#txtSector_Codigofocus', CODIGO)
            .typeText('#txtSector_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#BtnActualizarSector span').withText('Guardar'))
            .wait(3000)
            .expect(Selector('#gridSectores td').withText(CODIGO).exists).ok()
            .click(Selector('#gridSectores [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtSector_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtSector_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnActualizarSector div').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridSectores');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Sectores - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Sectores testhappgi CRUD - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Sectores - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Sectores testhappgi CRUD - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
