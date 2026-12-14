import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    eliminarRegistroDesdeGrid,
    cerrarPestana,
    seleccionarOpcion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Monedas: crear, editar y eliminar. Formulario revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin):
 * código #txtStrIdMoneda, descripción, Código ISO (lookup) y Guardar #BtnGuardarMoneda (el formulario queda abierto
 * después de guardar; se cierra con #BtnCancelarMoneda). Mensajes: "Registro almacenado con éxito" / "Registro eliminado con éxito".
 */
const CODIGO = 'QA9';
const DESCRIPCION = 'MonedaQA';
const DESCRIPCION_EDIT = 'MonedaQAEditada';
const FILTRO_ISO = 'COP';
const OPCION_ISO = 'COP - Peso colombiano';
const MENSAJE_GUARDADO = 'Registro almacenado con éxito';
const MENSAJE_ELIMINADO = 'Registro eliminado con éxito';

fixture `Prueba Monedas - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Monedas CRUD - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteAdminConfig);
    await abrirMaestros(t, 'MONEDAS');
    await eliminarRegistroSiExiste(t, '#gridMonedas', CODIGO);
    await t
        .click(Selector('#gridMonedas .dx-icon.dx-icon-add'))
        .typeText('#txtStrIdMoneda', CODIGO)
        .typeText('#txtMoneda_Descripcion .dx-texteditor-input', DESCRIPCION)
        .click('#txtMoneda_CodigoFE_ISO .dx-lookup-field')
        .typeText(Selector('.dx-overlay-content .dx-texteditor-input').filterVisible().nth(0), FILTRO_ISO)
        .wait(2000);
    await seleccionarOpcion(t, OPCION_ISO);
    await t
        .click('#BtnGuardarMoneda')
        .expect(Selector('.dx-toast-content').withText(MENSAJE_GUARDADO).exists).ok('No guardó la moneda', { timeout: 15000 })
        .click('#BtnCancelarMoneda')
        .wait(1500)
        .typeText(Selector('#gridMonedas .dx-texteditor-input').nth(0), CODIGO, { replace: true })
        .wait(2000)
        .expect(Selector('#gridMonedas td').withText(CODIGO).exists).ok('La moneda no aparece en el grid')
        // Editar la descripción
        .click(Selector('#gridMonedas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .typeText('#txtMoneda_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT, { replace: true })
        .click('#BtnGuardarMoneda')
        .expect(Selector('.dx-toast-content').withText(MENSAJE_GUARDADO).exists).ok('No actualizó la moneda', { timeout: 15000 })
        .click('#BtnCancelarMoneda')
        .wait(1500)
        .expect(Selector('#gridMonedas td').withText(DESCRIPCION_EDIT).exists).ok('No se ve la descripción editada', { timeout: 10000 });
    // Eliminar
    await eliminarRegistroDesdeGrid(t, '#gridMonedas');
    await t.expect(Selector('.dx-toast-content').withText(MENSAJE_ELIMINADO).exists).ok('No eliminó la moneda', { timeout: 15000 });
    await cerrarPestana(t);
    await cerrarSesion(t);
});
