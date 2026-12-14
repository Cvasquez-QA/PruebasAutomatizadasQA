import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Pestaña "Defecto" de Parámetros en Happgi Lite (revisada el 27-nov-2026 en test.happgi.com, empresa 8901).
// Los lookups ahora se llaman txtPG_* / PG_* (antes txt_lista_PG_*) y ya no existen las casillas IntTer*Def.
// Cada fila: [id del control, texto a filtrar (o ''), opción a elegir, texto que muestra el campo al guardar]
const VALORES_PRUEBA = [
    ['txtPG_TipoTercero', 'GENERAL', '0 - GENERAL', 'GENERAL'],
    ['PG_TipoIdDefecto', '', 'CC - Cedula de Ciudadania', 'CC - Cedula de Ciudadania'],
    ['txtPG_CodPostalDIANDef', '050005', '050005 - 050005', '050005'],
    ['txtPG_Vendedor', '01', '01 - VENDEDOR', 'VENDEDOR'],
    ['txtPG_Ciudad', 'MEDELL', '05001 - MEDELLÍN', 'MEDELLÍN'],
    ['txtPG_Sector', 'GENERAL', '0 - GENERAL', 'GENERAL'],
    ['txtPG_Barrio', 'GENERAL', '0 - GENERAL', 'GENERAL'],
    ['txtPG_Entidad', '07', '07 - BANCOLOMBIA', 'BANCOLOMBIA'],
    ['txtPG_Sucursal', 'GENERAL', '0 - GENERAL', 'GENERAL'],
    ['txtPG_CCosto', '', '01 - SUCURSAL', 'SUCURSAL'],
    ['txtPG_SubCCosto', 'GENERAL', '0 - GENERAL', 'GENERAL'],
    ['txtPG_Lineas', 'LINEA', '01 - LINEA', 'LINEA'],
    ['txtPG_Grupo', 'GRUPOS', '01 - GRUPOS', 'GRUPOS'],
    ['txtPG_Unidad', '', 'Und - Unidad', 'Unidad'],
    ['txtPG_TarifaIva', '', '1 - 19', '19'],
    ['txtPG_FormasDePagoDef', 'Transferencia', '2 - Transferencia', 'Transferencia'],
];

// Valores que tenía la empresa antes de la prueba (se restauran al final)
const VALORES_ORIGINALES = [
    ['PG_TipoIdDefecto', '', 'NI - Numero de Identificación Tributaria'],
    ['txtPG_Vendedor', 'GENERAL', '0 - GENERAL'],
    ['txtPG_Ciudad', 'ABEJORRAL', '05002 - ABEJORRAL'],
    ['txtPG_Entidad', 'GENERAL', '0 - GENERAL'],
    ['txtPG_CCosto', '', '0 - GENERAL'],
    ['txtPG_Lineas', 'GENERAL', '0 - GENERAL'],
    ['txtPG_Grupo', 'GENERAL', '0 - GENERAL'],
    ['txtPG_TarifaIva', '', '0 - Sin Iva'],
    ['txtPG_FormasDePagoDef', 'General', '0 - General'],
];

const TELEFONO = '123456';
const DIRECCION = 'cra5123565';
const EMAIL = 'miemail@hgi.com.co';
const EMAIL_ORIGINAL = 'calidad33@hgi.com.co';
const MENSAJE = 'El sistema no guardó los cambios';

const campoTexto = id => Selector(`#${id} .dx-texteditor-input`);

async function abrirDefecto(t) {
    await abrirHerramientas(t, 'PARÁMETROS');
    await t
        .wait(3000)
        .click('#tabs_parametros_Defecto')
        .click(Selector('#BtnEditar span').withText('Editar'))
        .wait(2000)
        .click('#tabs_parametros_Defecto');
}

async function elegir(t, id, filtro, opcion) {
    await t.click(Selector(`#${id} .dx-lookup-field`));
    if (filtro) {
        await t.typeText(Selector('.dx-overlay-content .dx-texteditor-input').filterVisible().nth(0), filtro);
        await t.wait(2000);
    }
    await seleccionarOpcion(t, opcion);
}

async function escribir(t, id, valor) {
    await t
        .click(campoTexto(id))
        .pressKey('ctrl+a')
        .pressKey('backspace');
    if (valor) {
        await t.typeText(campoTexto(id), valor);
    }
}

async function guardar(t) {
    await t
        .click(Selector('#BtnGuardar div').withText('Guardar'))
        .click(Selector('button').withText('Aceptar'))
        .wait(2000);
}

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirDefecto(t);
    for (const [id, filtro, opcion] of VALORES_PRUEBA) {
        await elegir(t, id, filtro, opcion);
    }
    await escribir(t, 'PG_TelefonoDef', TELEFONO);
    await escribir(t, 'PG_DireccionDef', DIRECCION);
    await escribir(t, 'txtPG_EmailFE', EMAIL);
    await guardar(t);
    await cerrarPestana(t);

    await abrirDefecto(t);
    for (const [id, , , esperado] of VALORES_PRUEBA) {
        await t.expect(Selector(`#${id} .dx-lookup-field`).innerText).contains(esperado, `${MENSAJE} (${id})`);
    }
    await t
        .expect(campoTexto('PG_TelefonoDef').value).eql(TELEFONO, MENSAJE)
        .expect(campoTexto('PG_DireccionDef').value).eql(DIRECCION, MENSAJE)
        .expect(campoTexto('txtPG_EmailFE').value).eql(EMAIL, MENSAJE);

    // Restaurar los valores por defecto de la empresa
    for (const [id, filtro, opcion] of VALORES_ORIGINALES) {
        await elegir(t, id, filtro, opcion);
    }
    await escribir(t, 'PG_TelefonoDef', '');
    await escribir(t, 'PG_DireccionDef', '');
    await escribir(t, 'txtPG_EmailFE', EMAIL_ORIGINAL);
    await guardar(t);
    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture `Prueba Parametros - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Parametros - Defecto - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteContableConfig, ingresarAplicacion);
});

// fixture `Prueba Parametros - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Parametros - Defecto - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
