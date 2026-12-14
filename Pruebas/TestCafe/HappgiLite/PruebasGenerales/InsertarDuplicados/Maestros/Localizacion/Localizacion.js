import { Selector } from 'testcafe';
import {
    abrirMaestros,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js'; 

const CODIGO_CERO = '0';
const CODIGO = '01';
const DESCRIPCION_BARRIO = 'DescripcionMiBarrio';
const DESCRIPCION_BODEGA = 'descripcionmibodega';
const DIRECCION_BODEGA = 'direcciónmibidega123';
const TELEFONO_BODEGA = '1623456as';
const RESPONSABLE_BODEGA = 'nosé';
const DESCRIPCION_CENTRO_COSTO = 'DescripcionMiCentroCosto';
const DESCRIPCION_CIUDAD = 'MIDESCRIPCION';
const ZONA = '0 - GENERAL';
const DANE_CIUDAD = '13006 - ACHÍ';
const PAIS = 'MIPAIS';
const PAIS_ISO = 'AF - Afganistán';
const DESCRIPCION_SECTOR = 'DescripcionMiSector';
const DESCRIPCION_SUBCENTRO = 'DescripcionMiSubCentroCosto';
const DESCRIPCION_SUCURSAL = 'DescripcionMiSucursal';
const DESCRIPCION_ZONA = 'DescripcionMiZona';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
            
        await abrirMaestros(t, 'CIUDADES');
        await t
            .click('#gridCiudades .dx-icon.dx-icon-add')
        //Se comienza con la inserción de datos para la creación de la ciudad
            .typeText('#txtCiudad_Idfocus', CODIGO_CERO)
            .wait(1000)
            .typeText('#txtCiudad_Descripcion .dx-texteditor-input', DESCRIPCION_CIUDAD)
            .click(Selector('#txtCiudad_Zonas .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, ZONA);
    await t
            .click(Selector('#txtCiudad_Dane_Ciudad .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, DANE_CIUDAD);
    await t
            .typeText('#txtCiudad_Dane_Pais .dx-texteditor-input', PAIS)
            .click(Selector('#txtCiudad_Dane_PaisIso .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, PAIS_ISO);
    await t
            .click(Selector('#BtnGuardarCiudad span').withText('Guardar'))
            let mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0));
            
        await cerrarPestana(t);
        await cerrarSesion(t);
}

// Happgi Lite (8901) solo tiene en Maestros: Productos, Terceros, Actividades Eco, Ciudades, Tarifas de Iva, Maestro de Retención,
// Formas de Pago, Monedas, Unidades, Tarifas de Impuesto, Tarifas Aut. Retención, Empresas, Calendario y Transacciones
// (revisado en vivo el 14-dic-2026); se quitaron los maestros que no existen.
fixture `Prueba Duplicados - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Inserción Duplicados - LOCALIZACION - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Duplicados - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Inserción Duplicados - LOCALIZACION - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
