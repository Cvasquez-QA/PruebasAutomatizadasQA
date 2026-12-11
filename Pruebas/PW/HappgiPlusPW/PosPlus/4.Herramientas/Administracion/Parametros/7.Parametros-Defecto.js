import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    abrirHerramientas,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaParametrosDefecto(page, config, ingresar) {
    await ingresar(page, config);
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
    await page.locator('#txt_lista_PG_TipoTercero .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'GENERAL', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '0 - GENERAL'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_TipoIdDefecto .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'CC - Cedula de Ciudadania'
        })
        .nth(9)
        .click();

    await page.locator('#PG_TelefonoDef .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#PG_TelefonoDef .dx-texteditor-input'), '123456', {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_IntTerTelefonoDef .dx-checkbox-icon').first().click();
    await page.locator('#PG_DireccionDef .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#PG_DireccionDef .dx-texteditor-input'), 'cra5123565', {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_IntTerDireccionDef .dx-checkbox-icon').first().click();
    await page.locator('#txt_lista_PG_CodPostalDIANDef .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '050005 - 050005'
        })
        .nth(8)
        .click();

    await page.locator('#TxtParametrosGenerales_IntTerCodPostalDef .dx-checkbox-icon').first().click();
    await page.locator('#txtPG_EmailFE .dx-texteditor-input').first().dblclick();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtPG_EmailFE .dx-texteditor-input'), 'miemail', {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_IntTerMailDef .dx-checkbox-icon').first().click();
    await page.locator('#txt_lista_PG_Vendedor .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '45', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '45 - HGI SAS'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_Ciudad .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'MEDELL', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - MEDELLIN'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_Sector .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'INDUSTR', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - INDUSTRIAL'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_Barrio .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'GENERAL', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '0 - GENERAL'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_Entidad .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '02', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '02 - BANCOLOMBIA'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_Sucursal .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'MEDELLIN', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - MEDELLIN'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_CCosto .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - ADMINISTRACION'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_SubCCosto .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - MEDELLIN'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_Linea .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - ON PREMISE'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_Grupo .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - ADMINISTRATIVO'
        })
        .nth(8)
        .click();

    await page.locator('#txt_lista_PG_Unidad .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Und - Unidad'
        })
        .nth(8)
        .click();

    await page.locator('#txtPG_TarifaIva .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '16 - 19 %'
        })
        .nth(8)
        .click();

    await page.locator('#txtPG_FormasDePagoDef .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '2 - Transferencia'
        })
        .nth(9)
        .click();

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
    await cerrarPestana(page);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.locator('#tabs_parametros_Defecto').first().click();

    await page
        .locator('#BtnEditar span')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page.locator('#txt_lista_PG_TipoTercero .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('GENERAL');

    await expect(
        page.locator('#txt_lista_PG_TipoIdDefecto .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('CC - Cedula de Ciudadania');

    await expect(
        page.locator('#PG_TelefonoDef .dx-texteditor-input').first(),
        'El sistema no guardó los cambios'
    ).toHaveValue('123456');

    await expect(
        page.locator('#PG_DireccionDef .dx-texteditor-input').first(),
        'El sistema no guardó los cambios'
    ).toHaveValue('cra5123565');

    await expect(
        page.locator('#txt_lista_PG_CodPostalDIANDef .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('050005');

    await expect(
        page.locator('#txtPG_EmailFE .dx-texteditor-input').first(),
        'El sistema no guardó los cambios'
    ).toHaveValue('miemail');

    await expect(
        page.locator('#txt_lista_PG_Vendedor .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('HGI SAS');

    await expect(
        page.locator('#txt_lista_PG_Ciudad .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('MEDELLIN');

    await expect(
        page.locator('#txt_lista_PG_Sector .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('INDUSTRIAL');

    await expect(
        page.locator('#txt_lista_PG_Barrio .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('GENERAL');

    await expect(
        page.locator('#txt_lista_PG_Entidad .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('BANCOLOMBIA');

    await expect(
        page.locator('#txt_lista_PG_Sucursal .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('MEDELLIN');

    await expect(
        page.locator('#txt_lista_PG_CCosto .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('ADMINISTRACION');

    await expect(
        page.locator('#txt_lista_PG_SubCCosto .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('MEDELLIN');

    await expect(
        page.locator('#txt_lista_PG_Linea .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('ON PREMISE');

    await expect(
        page.locator('#txt_lista_PG_Grupo .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('ADMINISTRATIVO');

    await expect(
        page.locator('#txt_lista_PG_Unidad .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('Unidad');

    await expect(
        page.locator('#txtPG_TarifaIva .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('19 %');

    await expect(
        page.locator('#txtPG_FormasDePagoDef .dx-lookup-field').first(),
        'El sistema no guardó los cambios'
    ).toHaveText('Transferencia');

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
    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();

    //'Restaurar Parametros - Defecto'    await cerrarPestana(t);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Parametros - Defecto - Test Happgi', async ({ page }) => {
        await ejecutarPruebaParametrosDefecto(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Parametros - Defecto - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametrosDefecto(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
