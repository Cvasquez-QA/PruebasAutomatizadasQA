import { Selector } from 'testcafe';
import {
    filtrarPor,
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

// Código único por ejecución: un banco que quedó de otra ejecución puede tener movimientos y no se deja eliminar
const CODIGO = `qab${Date.now().toString().slice(-7)}`;
const DESCRIPCION = 'midescripcion';
const CONSECUTIVO = '1212';
const FILTRO_CUENTA_ACTIVO = 'ACTIVO';
const OPCION_CUENTA_ACTIVO = '1 - ACTIVO';
const OPCION_TIPO_AHORROS = 'Ahorros';
const NUMERO_CUENTA = '24006124298';
const FILTRO_ENTIDAD_FIN = '07';
const OPCION_BANCOLOMBIA = '07 - BANCOLOMBIA';
const FILTRO_GENERAL = 'GENERAL';
const OPCION_GENERAL = '0 - GENERAL';
const FILTRO_CCOSTO = 'GENERAL';
const OPCION_FORMATO_BANCOLOMBIA = 'BancolombiaSAP';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'BANCOS');
        await eliminarRegistroSiExiste(t, '#gridBancos', CODIGO);
        await t
            .click('#gridBancos .dx-icon.dx-icon-add')
            .typeText('#txtBancos_Codigofoco', CODIGO)
            .typeText('#txtBancos_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#BtnActualizarBanco span').withText('Guardar'))
            .wait(2000)
            .expect(Selector('#gridBancos td').withText(CODIGO).exists).ok()
            .click(Selector('#gridBancos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtBancos_Consecutivo .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtBancos_Consecutivo .dx-texteditor-input', CONSECUTIVO)
            .click(Selector('#txtBancos_AutoIncremento span').withText('AutoIncremento'))
            .click(Selector('#txtMaestroBancos_CuentaPCGA div'))
            ;
    // La lista de cuentas es larga: se filtra para que aparezca la cuenta 1 - ACTIVO
    await t.typeText(Selector('.dx-overlay-content .dx-texteditor-input').filterVisible().nth(0), FILTRO_CUENTA_ACTIVO).wait(2000);
    await seleccionarOpcion(t, OPCION_CUENTA_ACTIVO);
    await t
            .click(Selector('#txtMaestroBancos_CuentaNIIF div'))
            ;
    // La lista de cuentas es larga: se filtra para que aparezca la cuenta 1 - ACTIVO
    await t.typeText(Selector('.dx-overlay-content .dx-texteditor-input').filterVisible().nth(0), FILTRO_CUENTA_ACTIVO).wait(2000);
    await seleccionarOpcion(t, OPCION_CUENTA_ACTIVO);
    await t
            .click(Selector('#txtBancos_Tipo div'))
            ;
    await seleccionarOpcion(t, OPCION_TIPO_AHORROS);
    await t
            .click('#txtBancos_NroCuenta .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtBancos_NroCuenta .dx-texteditor-input', NUMERO_CUENTA)
            .click(Selector('#txtMaestroBancos_EntidadFin .dx-lookup-field'));
    
        await filtrarPor(t, FILTRO_ENTIDAD_FIN);
            await seleccionarOpcion(t, OPCION_BANCOLOMBIA);
    await t
            .click(Selector('#txtMaestroBancos_Tercero .dx-lookup-field'));
    
        await filtrarPor(t, FILTRO_GENERAL);
            await seleccionarOpcion(t, OPCION_GENERAL);
    await t
            .click(Selector('#txtBancos_Formato .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, OPCION_FORMATO_BANCOLOMBIA);
    await t
            .click(Selector('#txtMaestroBancos_CCosto .dx-lookup-field'));
    
        await filtrarPor(t, FILTRO_CCOSTO);
        await t.wait(2000);
    
        await filtrarPor(t, FILTRO_GENERAL);
            await seleccionarOpcion(t, OPCION_GENERAL);
    await t
            .click(Selector('#txtBancos_Red .dx-radiobutton-icon').nth(1))
            .click(Selector('#BtnActualizarBanco span').withText('Guardar'))
            .wait(3000);
        await eliminarRegistroDesdeGrid(t, '#gridBancos');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Banco - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Banco CRUD happgi test - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Banco - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Banco CRUD happgi test - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
