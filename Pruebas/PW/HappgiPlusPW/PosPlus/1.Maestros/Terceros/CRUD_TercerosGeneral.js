import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = '1010101010';

async function ejecutarPruebaTercerosTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    //Se ingresa al maestro
    await abrirMaestros(page, 'TERCEROS')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText(page.locator('#gridTerceros .dx-texteditor-input').nth(1), CODIGO)
        .wait(9000);
    if (
        await existe(
            page.locator('#gridTerceros td').filter({
                hasText: CODIGO
            })
        )
    ) {
        await eliminarRegistroDesdeGrid(page, '#gridTerceros');
    }
    await page.locator('#gridTerceros .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtTercero_Id .dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtTercero_Tipo_Id .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'CC - Cedula de Ciudadania'
        })
        .nth(9)
        .click();

    await page.locator('#txtTercero_Tipo_Persona .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '1 - Natural'
        })
        .nth(8)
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

    await escribir(page.locator('#txtTercero_Direccion .dx-texteditor-input'), 'la Casa De Yesica', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Celular .dx-texteditor-input'), '2.3', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Email .dx-texteditor-input'), 'correo@gmail.com', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Telefono .dx-texteditor-input'), '123123123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Fax .dx-texteditor-input'), '.,qwerty', {
        reemplazar: false
    });

    await page.locator('#txtTercero_EmailFE .dx-texteditor-input').first().dblclick();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTercero_EmailFE .dx-texteditor-input'), 'correoFE@gmail.com', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Web .dx-texteditor-input'), 'notiene', {
        reemplazar: false
    });

    await page.locator('#txtTercero_TipoTercero .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'GENERAL'
        })
        .first()
        .click();

    await page.locator('#txtTercero_Ciudad .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'ABREGO'
        })
        .first()
        .click();

    await escribir(page.locator('#txtTercero_LineaNegocio .dx-texteditor-input'), 'MiLineaNegocio', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Descuento .dx-texteditor-input'), '50', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_DocumentoAuxiliar .dx-texteditor-input'), '10', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Cupo .dx-texteditor-input'), '1000', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Plazo .dx-texteditor-input'), '8', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_DiasGracia .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await page.locator('#txtTercero_CodigoPostalDIAN .dx-lookup-field-wrapper').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: '050005'
        })
        .first()
        .click();

    await escribir(page.locator('#txtTercero_Direccion2 .dx-texteditor-input'), 'otra casa', {
        reemplazar: false
    });

    await page.locator('#txtTercero_Estado .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'Inactivo'
        })
        .first()
        .click();

    await escribir(page.locator('#txtTercero_FechaRetiro'), '2024-10-27', {
        reemplazar: false
    });

    await page.locator('#tabs_tercero_Tributaria').first().click();
    await page.locator('#txtTercero_Regimen_Ventas .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'Ninguno'
        })
        .first()
        .click();

    await page.locator('#txtTercero_Resp05 .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_Resp07 .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_Resp09 .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_Resp13 .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_Resp15 .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_Resp35 .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_RetenedorIca .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_NoManejaBaseReteIva .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_NoManejaBaseReteFte .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_ContratoEstabilidadJuridica .dx-checkbox-icon').first().click();
    await page.locator('#txtTercero_Actividad_Economica .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'Acabado de productos textiles'
        })
        .first()
        .click();

    await page.locator('#TxtTerceros_Observaciones .dx-texteditor-input').first().click();

    await escribir(page.locator('#TxtTerceros_Observaciones .dx-texteditor-input'), 'Prueba Tercero Observacion', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTercero_Cuenta .dx-texteditor-input'), '24006124228', {
        reemplazar: false
    });

    await page.locator('#txtTipo .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'Ahorros'
        })
        .first()
        .click();

    await page.locator('#txtTercero_Entidad .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'Bancolombia'
        })
        .first()
        .click();

    await page.locator('#txtTercero_CiudadBanco .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'ABREGO'
        })
        .first()
        .click();

    await escribir(page.locator('#txtTercero_CodigoBanco .dx-texteditor-input'), '11111', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTercero div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridTerceros td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridTerceros [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.waitForTimeout(2000);
    await page.locator('#txtTercero_Telefono .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTercero_Telefono .dx-texteditor-input'), '654321', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTercero div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await eliminarRegistroDesdeGrid(page, '#gridTerceros');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Terceros TestHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTercerosTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Terceros TestHappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTercerosTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
