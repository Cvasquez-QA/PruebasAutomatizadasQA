import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    escribir as escribirPW
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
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
    ['txtPG_FormasDePagoDef', 'Transferencia', '2 - Transferencia', 'Transferencia']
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
    ['txtPG_FormasDePagoDef', 'General', '0 - General']
];

const TELEFONO = '123456';
const DIRECCION = 'cra5123565';
const EMAIL = 'miemail@hgi.com.co';
const EMAIL_ORIGINAL = 'calidad33@hgi.com.co';
const MENSAJE = 'El sistema no guardó los cambios';

const campoTexto = (page, id) => page.locator(`#${id} .dx-texteditor-input`);

async function abrirDefecto(page) {
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.waitForTimeout(3000);
    await page.locator('#tabs_parametros_Defecto').first().click();

    await page
        .locator('#BtnEditar span')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#tabs_parametros_Defecto').first().click();
}

async function elegir(page, id, filtro, opcion) {
    await page.locator(`#${id} .dx-lookup-field`).first().click();
    if (filtro) {
        await escribirPW(
            page
                .locator('.dx-overlay-content .dx-texteditor-input')
                .filter({
                    visible: true
                })
                .nth(0),
            filtro,
            {
                reemplazar: false
            }
        );
        await page.waitForTimeout(2000);
    }
    await seleccionarOpcion(page, opcion);
}

async function escribir(page, id, valor) {
    await campoTexto(page, id).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    if (valor) {
        await escribirPW(campoTexto(page, id), valor, {
            reemplazar: false
        });
    }
}

async function guardar(page) {
    await page
        .locator('#BtnGuardar div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirDefecto(page);
    for (const [id, filtro, opcion] of VALORES_PRUEBA) {
        await elegir(page, id, filtro, opcion);
    }
    await escribir(page, 'PG_TelefonoDef', TELEFONO);
    await escribir(page, 'PG_DireccionDef', DIRECCION);
    await escribir(page, 'txtPG_EmailFE', EMAIL);
    await guardar(page);
    await cerrarPestana(page);

    await abrirDefecto(page);
    for (const [id, , , esperado] of VALORES_PRUEBA) {
        await expect(page.locator(`#${id} .dx-lookup-field`).first(), `${MENSAJE} (${id})`).toContainText(esperado);
    }
    await expect(campoTexto(page, 'PG_TelefonoDef').first(), MENSAJE).toHaveValue(TELEFONO);
    await expect(campoTexto(page, 'PG_DireccionDef').first(), MENSAJE).toHaveValue(DIRECCION);
    await expect(campoTexto(page, 'txtPG_EmailFE').first(), MENSAJE).toHaveValue(EMAIL);

    // Restaurar los valores por defecto de la empresa
    for (const [id, filtro, opcion] of VALORES_ORIGINALES) {
        await elegir(page, id, filtro, opcion);
    }
    await escribir(page, 'PG_TelefonoDef', '');
    await escribir(page, 'PG_DireccionDef', '');
    await escribir(page, 'txtPG_EmailFE', EMAIL_ORIGINAL);
    await guardar(page);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Parametros - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Parametros - Defecto - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Parametros - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Parametros - Defecto - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
