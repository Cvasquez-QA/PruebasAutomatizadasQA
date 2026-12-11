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
const DESCRIPCION_TIPO_TERCERO = '123321';
const NOMBRE_VENDEDOR = 'VENDEDORCITO';
const SUCURSAL = '0 - GENERAL';
const DESCRIPCION_ACTIVIDAD = 'MiDescripciónActividadEco';
const TERCERO_ID = '0';
const TIPO_ID = 'CE - Cedula de Extranjería';
const P_APELLIDO = 'Monsalve';
const S_APELLIDO = 'QA';
const P_NOMBRE = 'Yesica';
const CAUSA_RETIRO = '1 - RETIRADO';
const FECHA_RETIRO = '2024-10-27';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    ///PRUEBA TIPO TERCEROS
    //Se ingresa al maestro de tipo terceros

    await abrirMaestros(page, 'TIPOS TERCERO');
    await page.locator('#gridTiposTerceros .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdTipoTercerofoco'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input'), DESCRIPCION_TIPO_TERCERO, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTipoTerceros span')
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

    ///PRUEBA VENDEDORES
    //Se ingresa al maestro de VENDEDORES

    await cerrarPestana(page);
    await abrirMaestros(page, 'VENDEDORES');
    await page.locator('#gridVendedores .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtVendedor_Codigo'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtVendedores_Nombre .dx-texteditor-input'), NOMBRE_VENDEDOR, {
        reemplazar: false
    });

    await page.locator('#txtVendedores_ReporteA .dx-lookup-field').first().click();
    await page.locator('#txtVendedores_Sucursal .dx-lookup-field').first().click();
    await seleccionarOpcion(page, SUCURSAL);
    await page.locator('#txtVendedores_Activo .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnGuardarVendedor span')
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

    //PRUEBA ACTIVIDADES ECO
    //Se ingresa al maestro de Actividades Eco

    await cerrarPestana(page);
    await abrirMaestros(page, 'ACTIVIDADES ECO');

    //Se comienza con la inserción de datos para la creación del Actividades Eco
    await page.locator('#gridActividadesEconomicas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdActividadEco'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtActividadEconomica_Descripcion .dx-texteditor-input'), DESCRIPCION_ACTIVIDAD, {
        reemplazar: false
    });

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
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    ///PRUEBA TERCEROS
    //Se ingresa al maestro de terceros

    await cerrarPestana(page);
    await abrirMaestros(page, 'TERCEROS');
    await page.locator('#gridTerceros .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtTercero_Id .dx-texteditor-input'), TERCERO_ID, {
        reemplazar: false
    });

    await page.waitForTimeout(100);
    await page.keyboard.press('Enter');
    await page.locator('#txtTercero_Tipo_Id .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_ID) //Cédula de ciudadanía
        //.click(Selector('#txt_lista_TipoPersonaTercero div').withText('Natural').nth(1))
        .typeText('#txtTercero_PApellido .dx-texteditor-input', P_APELLIDO)
        .typeText('#txtTercero_SApellido .dx-texteditor-input', S_APELLIDO)
        .typeText('#txtTercero_PNombre .dx-texteditor-input', P_NOMBRE)
        /*
            .typeText('#txtTercero_Direccion .dx-texteditor-input', 'la Casa De Yesica')
            .typeText('#txtTercero_Celular .dx-texteditor-input', '2.3') 
            .typeText('#txtTercero_Email .dx-texteditor-input', 'correo@gmail.com')
            .typeText('#txtTercero_Telefono .dx-texteditor-input','123123123')
                //.typeText('#txtTercero_Telefono .dx-texteditor-input', '!"#$#$%&/')
                 //No permite el ingreso de letras pero si de caracteres como #$%
                //Cuando se ingresa "." seguido de un número, permite guardar el tercero como decimal y lo mismo ocurre con ","
                //a la hora de ingresar "." o ",", seguido de un entero, y luego otra vez "." o "," el sistema borra los números después de este
                 //El sistema permite el grabado de un tercero ingresando cualquier caracter
            .typeText('#txtTercero_Fax .dx-texteditor-input','.,qwerty')
            .doubleClick(Selector('#txtTercero_EmailFE .dx-texteditor-input'))
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTercero_EmailFE .dx-texteditor-input', 'correoFE@gmail.com')
            //No permite guardarlo sin el formato de correo ni caracteres especiales
            .typeText('#txtTercero_Web .dx-texteditor-input', 'notiene')
            //El sistema está permitiendo el guardado del tercero con un sitio web inválido o sin el formato correcto
            .click(Selector('#txtTercero_TipoTercero .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, '01 - CLIENTE');
    await t
            .click(Selector('#txtTercero_Ciudad .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, '05004 - ABRIAQUÍ');
    await t
            .click(Selector('#txtTercero_Sector .dx-lookup-field'))
           ;
    await seleccionarOpcion(t, '528 - espacios');
    await t
            .click(Selector('#txtTercero_Barrio .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, '0 - preuba espacios');
    await t
            .click(Selector('#txtTercero_Vendedor .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, '01 - VENDEDOR');
    await t
            .typeText('#txtTercero_LineaNegocio .dx-texteditor-input','MiLineaNegocio')
            .click(Selector('#txtTercero_CodigoPostalDIAN .dx-lookup-field-wrapper'))
            ;
    await seleccionarOpcion(t, '050005 - 050005');
    await t
            .typeText('#txtTercero_Direccion2 .dx-texteditor-input','otra casa de yesica')
            .click(Selector('#txtTercero_Estado .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, '0 - Inactivo')
            */
        .click(page.locator('#txtTercero_CausaRetiro .dx-lookup-field'));
    await seleccionarOpcion(page, CAUSA_RETIRO);

    await escribir(page.locator('#txtTercero_FechaRetiro'), FECHA_RETIRO, {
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

    test('Prueba Inserción Duplicados - TERCEROS - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Duplicados - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Inserción Duplicados - TERCEROS - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
