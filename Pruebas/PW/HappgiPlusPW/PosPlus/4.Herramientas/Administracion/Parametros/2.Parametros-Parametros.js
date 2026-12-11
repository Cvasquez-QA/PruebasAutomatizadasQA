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

async function ejecutarPruebaParametrosErpPos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.waitForTimeout(3000);
    await page.locator('#tabs_parametros_Params').first().click();

    await page
        .locator('#BtnEditar div')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDato0 .dx-texteditor-input'), '0', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDato1 .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDato2 .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDato3 .dx-texteditor-input'), '3', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDato4 .dx-texteditor-input'), '4', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDato5 .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDato6 .dx-texteditor-input'), '6', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDato7 .dx-texteditor-input'), '7', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDatoN1 .dx-texteditor-input'), 'n1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroDatoN2 .dx-texteditor-input'), 'n2', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato0 .dx-texteditor-input'), '0', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato1 .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato2 .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato3 .dx-texteditor-input'), '3', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato4 .dx-texteditor-input'), '4', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato5 .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato6 .dx-texteditor-input'), '6', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato7 .dx-texteditor-input'), '7', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDatoN1 .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDatoN2 .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico1 .dx-texteditor-input'), '8', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico2 .dx-texteditor-input'), '9', {
        reemplazar: false
    });

    await escribir(
        page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico3 .dx-texteditor-input'),
        '10',
        {
            reemplazar: false
        }
    );

    await escribir(
        page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico4 .dx-texteditor-input'),
        '11',
        {
            reemplazar: false
        }
    );

    await escribir(
        page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico5 .dx-texteditor-input'),
        '12',
        {
            reemplazar: false
        }
    );

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro1 .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro2 .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro3 .dx-texteditor-input'), '3', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro4 .dx-texteditor-input'), '4', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro5 .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam1Producto .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam2Producto .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam3Producto .dx-texteditor-input'), '3', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam4Producto .dx-texteditor-input'), '4', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam5Producto .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam6Producto .dx-texteditor-input'), '6', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam7Producto .dx-texteditor-input'), '7', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam8Producto .dx-texteditor-input'), '8', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrParam9Producto .dx-texteditor-input'), '9', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam1ProductoAncho .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam2ProductoAncho .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam3ProductoAncho .dx-texteditor-input'), '3', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam4ProductoAncho .dx-texteditor-input'), '4', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam5ProductoAncho .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam6ProductoAncho .dx-texteditor-input'), '6', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam7ProductoAncho .dx-texteditor-input'), '7', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam8ProductoAncho .dx-texteditor-input'), '8', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_IntParam9ProductoAncho .dx-texteditor-input'), '9', {
        reemplazar: false
    });

    await page.locator('#column_parametros_prod .col-md-1').first().click();
    await page.locator('#TxtParametrosGenerales_Params_IntLabel1Doc .dx-dropdowneditor-icon').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Ninguno'
        })
        .nth(8)
        .click();

    await page.locator('#TxtParametrosGenerales_Params_IntLabel2Doc .dx-dropdowneditor-icon').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Ninguno'
        })
        .nth(8)
        .click();

    await page.locator('#TxtParametrosGenerales_Params_IntLabel3Doc .dx-texteditor-input').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Ninguno'
        })
        .nth(8)
        .click();

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrDocParametro1 .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro1 .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro2 .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro3 .dx-texteditor-input'), '3', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro4 .dx-texteditor-input'), '4', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro5 .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro6 .dx-texteditor-input'), '6', {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_Params_StrF4Dato1 .dx-dropdowneditor-icon').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Precio 2'
        })
        .nth(8)
        .click();

    await page.locator('#TxtParametrosGenerales_Params_StrF4Dato2 .dx-texteditor-input').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Precio 1'
        })
        .nth(8)
        .click();

    await page.locator('#TxtParametrosGenerales_Params_StrF8Dato1 .dx-dropdowneditor-icon').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Costo'
        })
        .nth(8)
        .click();

    await page.locator('#TxtParametrosGenerales_Params_StrF8Dato2 .dx-texteditor-input').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Dato1'
        })
        .nth(8)
        .click();

    await page
        .locator('#TxtParametrosGenerales_Params_IntF8SoloBodega span')
        .filter({
            hasText: 'Solo Bodega'
        })
        .first()
        .click();

    await page.locator('#TxtParametrosGenerales_Params_IntF6ProdutosSinSaldo .dx-checkbox-icon').first().click();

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
    const mensajeValidacion = 'No se guardó el cambio';
    await cerrarPestana(page);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.locator('#tabs_parametros_Params').first().click();

    await page
        .locator('#BtnEditar div')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDato0 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato00');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDato1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato11');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDato2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato22');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDato3 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato33');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDato4 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato44');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDato5 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato55');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDato6 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato66');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDato7 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato77');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDatoN1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('N1n1');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroDatoN2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('N2n2');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato0 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1500');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1501');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1502');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato3 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1503');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato4 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1504');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato5 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1505');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato6 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1506');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato7 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1507');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDatoN1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('11');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDatoN2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('22');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato88');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato99');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico3 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato1010');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico4 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato1111');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico5 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato1212');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Parametro11');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Parametro22');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro3 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Parametro33');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro4 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Parametro44');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro5 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Parametro55');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam1Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato11');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam2Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato22');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam3Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato33');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam4Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato44');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam5Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato55');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam6Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato66');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam7Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato77');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam8Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato88');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrParam9Producto .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato99');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam1ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1501');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam2ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1502');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam3ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1503');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam4ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1504');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam5ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1505');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam6ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1506');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam7ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1507');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam8ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1508');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntParam9ProductoAncho .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('1509');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntLabel1Doc .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Ninguno');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntLabel2Doc .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Ninguno');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_IntLabel3Doc .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Ninguno');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrDocParametro1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('ParametroDoc11');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrProductoParametro1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('ParametroProd11');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrProductoParametro2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('ParametroProd22');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrProductoParametro3 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('ParametroProd33');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrProductoParametro4 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('ParametroProd44');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrProductoParametro5 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('ParametroProd55');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrProductoParametro6 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('ParametroProd66');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrF4Dato1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Precio 2');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrF4Dato2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Precio 1');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrF8Dato1 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Costo');

    await expect(
        page.locator('#TxtParametrosGenerales_Params_StrF8Dato2 .dx-texteditor-input').first(),
        mensajeValidacion
    ).toHaveValue('Dato1');

    await page.waitForTimeout(9000);
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDato0 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDato1 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDato2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDato3 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDato4 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDato5 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDato6 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDato7 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDatoN1 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroDatoN2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato0 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato1 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato3 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato4 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato5 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato6 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDato7 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDatoN1 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntTerceroAnchoDatoN2 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico1 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico2 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico3 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico4 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrNombreContactoTecnico5 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro1 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro3 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro4 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrTerceroParametro5 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam1Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam2Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam3Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam4Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam5Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam6Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam7Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam8Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrParam9Producto .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam1ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam2ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam3ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam4ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam5ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam6ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam7ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam8ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_IntParam9ProductoAncho .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');
    await page.locator('#TxtParametrosGenerales_Params_StrDocParametro1 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro1 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro2 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro3 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro4 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro5 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro6 .dx-texteditor-input').first().click();

    await page.keyboard.press('Backspace');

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

    await page.waitForTimeout(10000);
    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Parametros ERP POS - Test Happgi', async ({ page }) => {
        await ejecutarPruebaParametrosErpPos(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Parametros ERP POS - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametrosErpPos(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
