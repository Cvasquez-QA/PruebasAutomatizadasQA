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

    await abrirMaestros(page, 'BARRIOS');
    await page.locator('#gridBarrios .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtBarrio_Codigofocus'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtBarrio_Descripcion .dx-texteditor-input'), DESCRIPCION_BARRIO, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarBarrio div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    let mensaje = page.locator('#swal2-content').first().innerText();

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

    ///PRUEBA BODEGA
    //Se ingresa al maestro de Bodegas

    await cerrarPestana(page);
    await abrirMaestros(page, 'BODEGAS');
    await page.locator('#gridBodegas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIdBodegafocus'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtBodega_Descripcion .dx-texteditor-input'), DESCRIPCION_BODEGA, {
        reemplazar: false
    });

    await escribir(page.locator('#txtBodega_Direccion .dx-texteditor-input'), DIRECCION_BODEGA, {
        reemplazar: false
    });

    await escribir(page.locator('#txtBodega_Telefono .dx-texteditor-input'), TELEFONO_BODEGA, {
        reemplazar: false
    });

    await page.locator('#txtBodega_Responsable .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtBodega_Responsable .dx-texteditor-input'), RESPONSABLE_BODEGA, {
        reemplazar: false
    });

    await page.locator('#txtBodega_ListaPrecios .dx-lookup-field').first().click();
    await page.locator('#txtBodega_Estado .dx-radiobutton-icon').nth(2).click();

    await page
        .locator('#BtnActualizarBodega span')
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

    ///PRUEBA CENTRPO DE COSTOS
    //Se ingresa al maestro de CentroCosto

    await cerrarPestana(page);
    await abrirMaestros(page, 'CENTROS DE COSTO');
    await page.locator('#gridCentrosCostos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtCentroCosto_Codigofocus'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtCentroCosto_Descripcion .dx-texteditor-input'), DESCRIPCION_CENTRO_COSTO, {
        reemplazar: false
    });

    await page.locator('#txtCentroCosto_Estado .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnActualizarCentroCosto span')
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

    //PRUEBA CIUDADES
    //Se ingresa al maestro de Ciudades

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
    await abrirMaestros(page, 'SECTORES');
    await page.locator('#gridSectores .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtSector_Codigofocus'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtSector_Descripcion .dx-texteditor-input'), DESCRIPCION_SECTOR, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarSector div')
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

    //PRUEBA SUBCENTRO COSTOS
    //Se ingresa al maestro de SubCentroCosto

    await cerrarPestana(page);
    await abrirMaestros(page, 'SUBCENTROS DE COSTO');
    await page.locator('#gridSubCentrosCostos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtSubCentroCosto_Codigofocus'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtSubCentroCosto_Descripcion .dx-texteditor-input'), DESCRIPCION_SUBCENTRO, {
        reemplazar: false
    });

    await page.locator('#txtSubCentroCosto_Estado .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnActualizarSubCentroCosto span')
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

    //PRUEBA SUCURSALES
    //Se ingresa al maestro de Sucursal

    await cerrarPestana(page);
    await abrirMaestros(page, 'SUCURSALES');
    await page.locator('#gridSucursales .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtStrIdSucursalfocus'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtSucursales_Descripcion .dx-texteditor-input'), DESCRIPCION_SUCURSAL, {
        reemplazar: false
    });

    await page.locator('#txtSucursales_IntEstado .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnActualizarSucursal div')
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

    //PRUEBA ZONAS
    //Se ingresa al maestro de Zona

    await cerrarPestana(page);
    await abrirMaestros(page, 'ZONAS');
    await page.locator('#gridZonas .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtZona_Codigofocus'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtZona_Descripcion .dx-texteditor-input'), DESCRIPCION_ZONA, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarZona div')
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

    await cerrarPestana(page);
    await cerrarSesion(page);
}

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
