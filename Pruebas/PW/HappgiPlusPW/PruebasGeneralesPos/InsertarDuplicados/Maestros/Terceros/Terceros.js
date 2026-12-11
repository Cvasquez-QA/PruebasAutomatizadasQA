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

async function ejecutarPruebaInserciNDuplicadosTerceros(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TIPOS TERCERO');
    await page.locator('#gridTiposTerceros .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdTipoTercerofoco'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input'), '123321', {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarTipoTerceros div')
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
    await abrirMaestros(page, 'VENDEDORES');
    await page.locator('#gridVendedores .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtVendedor_Codigo'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtVendedores_Nombre .dx-texteditor-input'), 'VENDEDORCITO', {
        reemplazar: false
    });

    await page.locator('#txtVendedores_ReporteA .dx-lookup-field').first().click();
    await page.locator('#txtVendedores_Sucursal .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '0 - GENERAL'
        })
        .nth(19)
        .click();

    await page.locator('#txtVendedores_Activo .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnActualizarVendedor div')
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
    await abrirMaestros(page, 'ACTIVIDADES ECO');
    await page.locator('#gridActividadesEconomicas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdActividadEco'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(
        page.locator('#txtActividadEconomica_Descripcion .dx-texteditor-input'),
        'MiDescripciónActividadEco',
        {
            reemplazar: false
        }
    );

    await page
        .locator('#BtnGuardarActividadEconomica div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    //.click(Selector('#txtMaestroTipo_Concepto .dx-lookup-field'))
    //El sistema permite la creación de un Tipo sin tener un concepto asociado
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
    await abrirMaestros(page, 'TERCEROS');
    await page.locator('#gridTerceros .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtTercero_Id .dx-texteditor-input'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(100);
    await page.keyboard.press('Enter');
    await page.locator('#txtTercero_Tipo_Id .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'CE - Cedula de Extranjería'
        })
        .nth(9)
        .click();

    await escribir(page.locator('#txtTercero_PApellido .dx-texteditor-input'), 'Monsalve', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_SApellido .dx-texteditor-input'), 'QA', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_PNombre .dx-texteditor-input'), 'Yesica', {
        reemplazar: false
    });

    await page.locator('#txtTercero_CausaRetiro .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '1 - RETIRADO'
        })
        .nth(9)
        .click();

    await escribir(page.locator('#txtTercero_FechaRetiro'), '2024-10-27', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTercero div')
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

    test('Prueba Inserción Duplicados - TERCEROS - Test Happgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosTerceros(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - TERCEROS - MiHappgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosTerceros(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
