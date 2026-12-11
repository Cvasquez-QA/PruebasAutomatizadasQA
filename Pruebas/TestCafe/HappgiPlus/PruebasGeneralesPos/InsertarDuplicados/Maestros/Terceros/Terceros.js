import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosTerceros(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TIPOS TERCERO');
    await t
        .click(Selector('#gridTiposTerceros .dx-button-content').nth(1))
    //Se comienza con la inserción de datos para la creación del TIPO tercero
        .typeText('#txtIntIdTipoTercerofoco', '0')
        .wait(100)
        .typeText('#txtTipoTerceros_Descripcion .dx-texteditor-input', '123321')
        //.click(Selector('#txtTiposTerceros_IntPrecio div').withText('[Vacío]').nth(1))
        .click(Selector('#BtnActualizarTipoTerceros div').withText('Guardar'))
        let mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'VENDEDORES');
    await t
        .click(Selector('#gridVendedores .dx-icon.dx-icon-add'))
    //Se comienza con la inserción de datos para la creación del VENDEDOR
        .typeText('#txtVendedor_Codigo', '0')
        .wait(100)
        .typeText('#txtVendedores_Nombre .dx-texteditor-input', 'VENDEDORCITO')
        .click('#txtVendedores_ReporteA .dx-lookup-field')
        .click('#txtVendedores_Sucursal .dx-lookup-field')
        .click(Selector('div').withText('0 - GENERAL').nth(19))
        .click('#txtVendedores_Activo .dx-checkbox-icon')
        .click(Selector('#BtnActualizarVendedor div').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'ACTIVIDADES ECO');
    await t
    //Se comienza con la inserción de datos para la creación del Actividades Eco    
        .click('#gridActividadesEconomicas .dx-icon.dx-icon-add')
        .typeText('#txtStrIdActividadEco', '01')
        .wait(100)
        .typeText('#txtActividadEconomica_Descripcion .dx-texteditor-input', 'MiDescripciónActividadEco')
        .click(Selector('#BtnGuardarActividadEconomica div').withText('Guardar'))
        //.click(Selector('#txtMaestroTipo_Concepto .dx-lookup-field'))
        //El sistema permite la creación de un Tipo sin tener un concepto asociado
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'TERCEROS');
    await t
        .click(Selector('#gridTerceros .dx-button-content').nth(1))
        //Se comienza con la inserción de datos para la creación del tercero
        .typeText('#txtTercero_Id .dx-texteditor-input', '0')
        .wait(100)
        .pressKey('enter')
        .click(Selector('#txtTercero_Tipo_Id .dx-lookup-field'))
        .click(Selector('div').withText('CE - Cedula de Extranjería').nth(9))//Cédula de ciudadanía
        //.click(Selector('#txt_lista_TipoPersonaTercero div').withText('Natural').nth(1))
        .typeText('#txtTercero_PApellido .dx-texteditor-input', 'Monsalve')
        .typeText('#txtTercero_SApellido .dx-texteditor-input', 'QA')
        .typeText('#txtTercero_PNombre .dx-texteditor-input', 'Yesica')
        
        .click(Selector('#txtTercero_CausaRetiro .dx-lookup-field'))
        .click(Selector('div').withText('1 - RETIRADO').nth(9))
        .typeText('#txtTercero_FechaRetiro','2024-10-27')
        //El sistema permite guardar un tercero activo con fecha de retiro
        .click(Selector('#BtnGuardarTercero div').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'));
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Inserción Duplicados - TERCEROS - Test Happgi', async t => {
    await ejecutarPruebaInserciNDuplicadosTerceros(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Inserción Duplicados - TERCEROS - MiHappgi', async t => {
    await ejecutarPruebaInserciNDuplicadosTerceros(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
