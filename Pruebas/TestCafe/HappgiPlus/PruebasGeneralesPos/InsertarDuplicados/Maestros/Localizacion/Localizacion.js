import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosLocalizacion(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'BARRIOS');
    await t
        .click(Selector('#gridBarrios .dx-button-content').nth(1))
    //Se comienza con la inserción de datos para la creación del Actividades Eco  
        .typeText('#txtBarrio_Codigofocus', '0')
        .wait(1000)
        .typeText('#txtBarrio_Descripcion .dx-texteditor-input', 'DescripcionMiBarrio')
        .click(Selector('#BtnActualizarBarrio div').withText('Guardar'))
        let mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'BODEGAS');
    await t
        .click('#gridBodegas .dx-icon.dx-icon-add')
    //Se comienza con la inserción de datos para la creación del Actividades Eco  
        .typeText('#txtIdBodegafocus', '01')
        .wait(1000)
        .typeText('#txtBodega_Descripcion .dx-texteditor-input', 'descripcionmibodega')
        .typeText('#txtBodega_Direccion .dx-texteditor-input', 'direcciónmibidega123')
        .typeText('#txtBodega_Telefono .dx-texteditor-input', '1623456as')
        .click('#txtBodega_Responsable .dx-texteditor-input')
        .typeText('#txtBodega_Responsable .dx-texteditor-input', 'nosé')
        .click(Selector('#txtBodega_ListaPrecios .dx-lookup-field'))
        //El sistema permite guardar una Bodega sin precio
        .click(Selector('#txtBodega_Estado .dx-radiobutton-icon').nth(2))
        .click(Selector('#BtnActualizarBodega span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'CENTROS DE COSTO');
    await t
        .click('#gridCentrosCostos .dx-icon.dx-icon-add')
    //Se comienza con la inserción de datos para la creación del Actividades Eco  
        .typeText('#txtCentroCosto_Codigofocus', '01')
        .wait(1000)
        .typeText('#txtCentroCosto_Descripcion .dx-texteditor-input', 'DescripcionMiCentroCosto')
        .click('#txtCentroCosto_Estado .dx-checkbox-icon')
        .click(Selector('#BtnActualizarCentroCosto span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'CIUDADES');
    await t
        .click('#gridCiudades .dx-icon.dx-icon-add')
    //Se comienza con la inserción de datos para la creación de la ciudad
        .typeText('#txtCiudad_Idfocus', '0')
        .wait(1000)
        .typeText('#txtCiudad_Descripcion .dx-texteditor-input', 'MIDESCRIPCION')
        .click(Selector('#txtCiudad_Zonas .dx-lookup-field'))
        .click(Selector('div').withText('0 - GENERAL').nth(9))
        .click(Selector('#txtCiudad_Dane_Ciudad .dx-lookup-field'))
        .click(Selector('div').withText('13006 - ACHÍ').nth(9))
        .typeText('#txtCiudad_Dane_Pais .dx-texteditor-input', 'MIPAIS')
        .click(Selector('#txtCiudad_Dane_PaisIso .dx-lookup-field'))
        .click(Selector('div').withText('AF - Afganistán').nth(9))
        .click(Selector('#BtnGuardarCiudad span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'SECTORES');
    await t
        .click(Selector('#gridSectores .dx-button-content').nth(1))
        //Se comienza con la inserción de datos para la creación del Actividades Eco  
        .typeText('#txtSector_Codigofocus', '0')
        .wait(1000)
        .typeText('#txtSector_Descripcion .dx-texteditor-input', 'DescripcionMiSector')
        .click(Selector('#BtnActualizarSector div').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'SUBCENTROS DE COSTO');
    await t
        .click('#gridSubCentrosCostos .dx-icon.dx-icon-add')
    //Se comienza con la inserción de datos para la creación del subcentro de costo
        .typeText('#txtSubCentroCosto_Codigofocus', '0')
        .wait(1000)
        .typeText('#txtSubCentroCosto_Descripcion .dx-texteditor-input', 'DescripcionMiSubCentroCosto')
        .click('#txtSubCentroCosto_Estado .dx-checkbox-icon')
        .click(Selector('#BtnActualizarSubCentroCosto span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'SUCURSALES');
    await t
        .click(Selector('#gridSucursales .dx-button-content').nth(1))
        .typeText('#txtStrIdSucursalfocus', '0')
        .wait(1000)
        .typeText('#txtSucursales_Descripcion .dx-texteditor-input', 'DescripcionMiSucursal')
        .click(Selector('#txtSucursales_IntEstado .dx-checkbox-icon'))
        .click(Selector('#BtnActualizarSucursal div').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'ZONAS');
    await t
        .click(Selector('#gridZonas .dx-button-content').nth(1))
        .typeText('#txtZona_Codigofocus', '01')
        .wait(1000)
        .typeText('#txtZona_Descripcion .dx-texteditor-input', 'DescripcionMiZona')
        .click(Selector('#BtnActualizarZona div').withText('Guardar'))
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

test('Prueba Inserción Duplicados - LOCALIZACION - Test Happgi', async t => {
    await ejecutarPruebaInserciNDuplicadosLocalizacion(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Inserción Duplicados - LOCALIZACION - MiHappgi', async t => {
    await ejecutarPruebaInserciNDuplicadosLocalizacion(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
