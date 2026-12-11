import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosLocalizacion(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'BARRIOS');
    await page.locator('#gridBarrios .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtBarrio_Codigofocus'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtBarrio_Descripcion .dx-texteditor-input'), 'DescripcionMiBarrio', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'BODEGAS');
    await page.locator('#gridBodegas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIdBodegafocus'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtBodega_Descripcion .dx-texteditor-input'), 'descripcionmibodega', {
        reemplazar: false
    });

    await escribir(page.locator('#txtBodega_Direccion .dx-texteditor-input'), 'direcciónmibidega123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtBodega_Telefono .dx-texteditor-input'), '1623456as', {
        reemplazar: false
    });

    await page.locator('#txtBodega_Responsable .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtBodega_Responsable .dx-texteditor-input'), 'nosé', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'CENTROS DE COSTO');
    await page.locator('#gridCentrosCostos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtCentroCosto_Codigofocus'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtCentroCosto_Descripcion .dx-texteditor-input'), 'DescripcionMiCentroCosto', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'CIUDADES');
    await page.locator('#gridCiudades .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtCiudad_Idfocus'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtCiudad_Descripcion .dx-texteditor-input'), 'MIDESCRIPCION', {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Zonas .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '0 - GENERAL'
        })
        .nth(9)
        .click();

    await page.locator('#txtCiudad_Dane_Ciudad .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '13006 - ACHÍ'
        })
        .nth(9)
        .click();

    await escribir(page.locator('#txtCiudad_Dane_Pais .dx-texteditor-input'), 'MIPAIS', {
        reemplazar: false
    });

    await page.locator('#txtCiudad_Dane_PaisIso .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'AF - Afganistán'
        })
        .nth(9)
        .click();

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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'SECTORES');
    await page.locator('#gridSectores .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtSector_Codigofocus'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtSector_Descripcion .dx-texteditor-input'), 'DescripcionMiSector', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'SUBCENTROS DE COSTO');
    await page.locator('#gridSubCentrosCostos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtSubCentroCosto_Codigofocus'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtSubCentroCosto_Descripcion .dx-texteditor-input'), 'DescripcionMiSubCentroCosto', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'SUCURSALES');
    await page.locator('#gridSucursales .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtStrIdSucursalfocus'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtSucursales_Descripcion .dx-texteditor-input'), 'DescripcionMiSucursal', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'ZONAS');
    await page.locator('#gridZonas .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtZona_Codigofocus'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(1000);

    await escribir(page.locator('#txtZona_Descripcion .dx-texteditor-input'), 'DescripcionMiZona', {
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
        .first()
        .click();

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - LOCALIZACION - Test Happgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosLocalizacion(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - LOCALIZACION - MiHappgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosLocalizacion(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
