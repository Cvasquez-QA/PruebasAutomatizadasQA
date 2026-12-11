import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, seleccionarOpcion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = '1010101010';

async function ejecutarPruebaTercerosTesthappgi(t, config, ingresar) {
    await ingresar(t, config)
     //Se ingresa al maestro
        await abrirMaestros(t, 'TERCEROS')
        
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText(Selector('#gridTerceros .dx-texteditor-input').nth(1), CODIGO)
        .wait(9000)
        if(await Selector('#gridTerceros td').withText(CODIGO).exists){
    await eliminarRegistroDesdeGrid(t, '#gridTerceros');
        }
        await t      
        .click(Selector('#gridTerceros .dx-icon.dx-icon-add'))
        //Se comienza con la inserción de datos para la creación del tercero
        .typeText('#txtTercero_Id .dx-texteditor-input', CODIGO)
        .pressKey('enter')
        .click(Selector('#txtTercero_Tipo_Id .dx-lookup-field'))
        .click(Selector('div').withText('CC - Cedula de Ciudadania').nth(9))//Cédula de ciudadanía
         .click(Selector('#txtTercero_Tipo_Persona .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('1 - Natural').nth(8))
        //.click(Selector('#txt_lista_TipoPersonaTercero div').withText('Natural').nth(1))
        .typeText('#txtTercero_PApellido .dx-texteditor-input', 'Monsalve')
        .typeText('#txtTercero_SApellido .dx-texteditor-input', 'QA')
        .typeText('#txtTercero_PNombre .dx-texteditor-input', 'Yesica')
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
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
        .click(Selector('#txtTercero_Ciudad .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, 'ABREGO');
    await t
        .click(Selector('#txtTercero_Sector .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
        .click(Selector('#txtTercero_Sucursal .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
        .click(Selector('#txtTercero_Barrio .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
        .click(Selector('#txtTercero_Vendedor .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
        .typeText('#txtTercero_LineaNegocio .dx-texteditor-input','MiLineaNegocio')
        .click(Selector('#txtTercero_CodigoPostalDIAN .dx-lookup-field-wrapper'))
        ;
    await seleccionarOpcion(t, '050005');
    await t
        .typeText('#txtTercero_Direccion2 .dx-texteditor-input','otra casa')
        .click(Selector('#txtTercero_Estado .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, 'Inactivo');
    await t
        .click(Selector('#txtTercero_CausaRetiro .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
        .typeText('#txtTercero_FechaRetiro','2024-10-27')
//
         .click('#tabs_tercero_Tributaria')
        .click(Selector('#txtTercero_Regimen_Ventas .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, 'Ninguno');
    await t
        .click('#txtTercero_Resp05 .dx-checkbox-icon')
        .click('#txtTercero_Resp07 .dx-checkbox-icon')
        .click('#txtTercero_Resp09 .dx-checkbox-icon')
        .click('#txtTercero_Resp13 .dx-checkbox-icon')
        .click('#txtTercero_Resp15 .dx-checkbox-icon')
        .click('#txtTercero_Resp35 .dx-checkbox-icon')
        .click('#txtTercero_RetenedorIca .dx-checkbox-icon')
        .click('#txtTercero_NoManejaBaseReteIva .dx-checkbox-icon')
        .click('#txtTercero_NoManejaBaseReteFte .dx-checkbox-icon')
        .click('#txtTercero_ContratoEstabilidadJuridica .dx-checkbox-icon')
        .click(Selector('#txtTercero_Actividad_Economica .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, 'Acabado de productos textiles')
//
        .click('#TxtTerceros_Observaciones .dx-texteditor-input')
        .typeText('#TxtTerceros_Observaciones .dx-texteditor-input', 'Prueba Tercero Observacion')
        .typeText('#txtTercero_Cuenta .dx-texteditor-input', '24006124228')
        .click(Selector('#txtTipo .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, 'Ahorros');
    await t
        .click(Selector('#txtTercero_Entidad .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, 'BANCOLOMBIA');
    await t
        .click(Selector('#txtTercero_CiudadBanco .dx-lookup-field'))
        ;
    await seleccionarOpcion(t, 'ABREGO');
    await t
        .typeText('#txtTercero_CodigoBanco .dx-texteditor-input', '11111')
        //El sistema permite guardar un tercero activo con fecha de retiro
        .click(Selector('#BtnGuardarTercero div').withText('Guardar'))

    //Se valida la creación del tercero
        .wait(4000)
        .expect(Selector('#gridTerceros td').withText(CODIGO).exists).ok()
    //Se edita el tercero
        .click(Selector('#gridTerceros [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .wait(2000)
        .click('#txtTercero_Telefono .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTercero_Telefono .dx-texteditor-input', '654321')
        .click(Selector('#BtnGuardarTercero div').withText('Guardar'))
    //Se elimina el tercero
        .wait(3000);
    await eliminarRegistroDesdeGrid(t, '#gridTerceros');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Terceros TestHappgi - Test Happgi', async t => {
    await ejecutarPruebaTercerosTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Terceros TestHappgi - MiHappgi', async t => {
    await ejecutarPruebaTercerosTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
