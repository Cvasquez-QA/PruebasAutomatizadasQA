import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_CERO = '0';
const CODIGO = '01';
const DESCRIPCION_BARRIO = 'DescripcionMiBarrio';
const DESCRIPCION_BODEGA = 'descripcionmibodega';
const DIRECCION_BODEGA = 'direcciónmibidega123';
const TELEFONO_BODEGA = '1623456as';
const RESPONSABLE_BODEGA = 'nosé';
const DESCRIPCION_CENTRO_COSTO = 'DescripcionMiCentroCosto';
const DESCRIPCION_CIUDAD = 'MIDESCRIPCION';
const ZONA = '0 - GENERAL';
const DANE_CIUDAD = '13006 - ACHÍ';
const PAIS = 'MIPAIS';
const PAIS_ISO = 'AF - Afganistán';
const DESCRIPCION_SECTOR = 'DescripcionMiSector';
const DESCRIPCION_SUBCENTRO = 'DescripcionMiSubCentroCosto';
const DESCRIPCION_SUCURSAL = 'DescripcionMiSucursal';
const DESCRIPCION_ZONA = 'DescripcionMiZona';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    ///PRUEBA BARRIOS
    //Se ingresa al maestro de Barrio

    await cerrarPestana(page);
    await abrirMaestros(page, 'CIUDADES');
    await page.locator('#gridCiudades .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtCiudad_Idfocus'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtCiudad_Descripcion .dx-texteditor-input'), DESCRIPCION_CIUDAD, {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Zonas .dx-lookup-field').first().click();
    await seleccionarOpcion(page, ZONA);
    await page.locator('#txtCiudad_Dane_Ciudad .dx-lookup-field').first().click();
    await seleccionarOpcion(page, DANE_CIUDAD);

    await escribir(page.locator('#txtCiudad_Dane_Pais .dx-texteditor-input'), PAIS, {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Dane_PaisIso .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PAIS_ISO);

    await page
        .locator('#BtnGuardarCiudad span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    mensaje = page.locator('#swal2-content').first().innerText();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro');

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    //PRUEBA SECTORES
    //Se ingresa al maestro de Sector

    await cerrarPestana(page);
    await cerrarSesion(page);
}

// Happgi Lite (8901) solo tiene en Maestros: Productos, Terceros, Actividades Eco, Ciudades, Tarifas de Iva, Maestro de Retención,
// Formas de Pago, Monedas, Unidades, Tarifas de Impuesto, Tarifas Aut. Retención, Empresas, Calendario y Transacciones
// (revisado en vivo el 14-dic-2026); se quitaron los maestros que no existen.
test.describe('Prueba Duplicados - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Inserción Duplicados - LOCALIZACION - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Duplicados - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Inserción Duplicados - LOCALIZACION - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
