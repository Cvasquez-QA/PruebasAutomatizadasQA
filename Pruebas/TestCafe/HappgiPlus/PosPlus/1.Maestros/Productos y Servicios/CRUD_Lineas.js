import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = '123456';

async function ejecutarPruebaLNeasTesthappgi(t, config, ingresar) {
  await ingresar(t, config);
    await abrirMaestros(t, 'LINEAS')
         //Se valida si está creado el registro y en caso de que si, lo elimina
        await eliminarRegistroSiExiste(t, '#gridLineas', CODIGO)
        await t          
        //Se procede a crear la línea
        .click('#gridLineas .dx-icon.dx-icon-add')
        .typeText('#txtStrIdLinea', CODIGO)
        //El sistema permite cualquier caracter para el còdigo de la lìnea
        .typeText('#txtLineas_Descripcion .dx-texteditor-input', 'MiDescripciónLinea')
        .click(Selector('#BtnGuardarLinea div').withText('Guardar'))
//'Consulta y valida la creación de la Linea'
        .wait(3000)
        .expect(Selector('td').withText(CODIGO).exists).ok()
//'Editar Linea'
        .click(Selector('#gridLineas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtLineas_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtLineas_Descripcion .dx-texteditor-input', 'MiNuevaDescripciónLinea')
        .click(Selector('#BtnGuardarLinea div').withText('Guardar'))
//'Eliminar Linea'
        .wait(3000);
    await eliminarRegistroDesdeGrid(t, '#gridLineas');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Líneas testhappgi - Test Happgi', async t => {
    await ejecutarPruebaLNeasTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Líneas testhappgi - MiHappgi', async t => {
    await ejecutarPruebaLNeasTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
