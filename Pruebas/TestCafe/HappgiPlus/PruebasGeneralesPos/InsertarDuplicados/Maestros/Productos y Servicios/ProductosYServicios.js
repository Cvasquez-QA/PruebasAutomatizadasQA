import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosProductos(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'CLASES');
    await t
        .click('#gridClases .dx-icon.dx-icon-add')
        //Se procede a crear la Clase
        .typeText(Selector('#txtStrIdClase .dx-texteditor-input'), '0')
        .wait(100)
        .click('#txtClase_Descripcion .dx-texteditor-input')
        .typeText('#txtClase_Descripcion .dx-texteditor-input', 'MiDescripcionClase')
        //.click(Selector('#txtClases_StrConcepto .dx-lookup-field'))
        //El sistema permite la creación de una clase sin tener un concepto asociado
        .click(Selector('#txtClases_IntTipo .dx-lookup-field'))
        .click(Selector('div').withText('2 - Productos').nth(9))
        .click(Selector('#BtnActualizarClases span').withText('Guardar'))
        let mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'GRUPOS');
    await t
    //Se procede a crear el Grupo
        .click('#gridGrupos .dx-icon.dx-icon-add')
        .typeText('#txtStrIdGrupo', '0')
        .wait(100)
        //El sistema permite cualquier caracter para el còdigo del grupo
        .typeText('#txtGrupo_Descripcion .dx-texteditor-input', 'MiDescripciónGrupo')
        .click(Selector('#BtnGuardarGrupos div').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'LINEAS');
    await t
        //Se procede a crear la línea
        .click('#gridLineas .dx-icon.dx-icon-add')
        .typeText('#txtStrIdLinea', '0')
        .wait(100)
        //El sistema permite cualquier caracter para el còdigo de la lìnea
        .typeText('#txtLineas_Descripcion .dx-texteditor-input', 'MiDescripciónLinea')
        .typeText('#txtLineas_UVT .dx-texteditor-input', '5000')
        //El sistema permite escribir %&E/ Pero a la hora de guardar se borra el campo, sólo permite números
        .click(Selector('#BtnGuardarLinea div').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'TIPOS');
    await t
        .click('#gridTipos .dx-icon.dx-icon-add')
    //Se procede a crear el Tipo
        .typeText('#txtStrIdTipo', '0')
        .wait(100)
        .typeText('#txtTipo_Descripcion .dx-texteditor-input', 'MiDescripcionTipo')
        .click(Selector('#BtnGuardarTipo span').withText('Guardar'))
        //.click(Selector('#txtMaestroTipo_Concepto .dx-lookup-field'))
        //El sistema permite la creación de un Tipo sin tener un concepto asociado
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'PRODUCTOS');
    await t
        .click(Selector('#gridProductos .dx-icon.dx-icon-add'))
    //Se inicia inserción de producto
        .typeText('#txtStrIdProducto', '0')  
        .wait(100)  
        .typeText('#txtProducto_Descripcion .dx-texteditor-input', 'MIDESCRIPCION')
        
        .typeText('#txtMaestroProductos_PrecioVenta .dx-texteditor-input', '1')
        .typeText('#txtMaestroProductos_PrecioVenta2 .dx-texteditor-input', '2')
        .typeText('#txtMaestroProductos_PrecioVenta3 .dx-texteditor-input', '3')
        .typeText('#txtMaestroProductos_PrecioVenta4 .dx-texteditor-input', '4')
        .typeText('#txtMaestroProductos_PrecioVenta5 .dx-texteditor-input', '5')
        .typeText('#txtMaestroProductos_PrecioVenta6 .dx-texteditor-input', '6')
        .typeText('#txtMaestroProductos_PrecioVenta7 .dx-texteditor-input', '7')
        .typeText('#txtMaestroProductos_PrecioVenta8 .dx-texteditor-input', '8')
        .typeText('#txtMaestroProductos_ImpConsumo .dx-texteditor-input', '12')
        .typeText('#txtMaestroProductos_PrecioCompra .dx-texteditor-input', '21')
        .click(Selector('#txtMaestroProductos_AIU div').withText('Ninguno').nth(1))
        .click(Selector('div').withText('Imprevistos').nth(9))
        .click('#txtMaestroProductos_Vigente .dx-checkbox-icon')
        .click(Selector('#BtnGuardarProducto span').withText('Guardar'))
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

test('Prueba Inserción Duplicados - PRODUCTOS Y SERVICIOS - Test Happgi', async t => {
    await ejecutarPruebaInserciNDuplicadosProductos(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Inserción Duplicados - PRODUCTOS Y SERVICIOS - MiHappgi', async t => {
    await ejecutarPruebaInserciNDuplicadosProductos(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
