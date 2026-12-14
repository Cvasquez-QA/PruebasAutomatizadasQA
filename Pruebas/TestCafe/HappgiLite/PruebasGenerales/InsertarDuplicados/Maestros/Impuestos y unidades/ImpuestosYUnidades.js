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

const CODIGO = '01';
const CODIGO_CERO = '0';
const DESCRIPCION_BANCO = 'midescripcion';
const DESCRIPCION_CONCEPTO_PAGO = 'midescripcionconceptopago';
const TIPO_PAGO = '1 - Pago';
const VALOR_CONCEPTO = '999999999999';
const CUENTA_ACTIVO = '1 - ACTIVO';
const DESCRIPCION_ENTIDAD = 'midescentidadfin';
const CODIGO_ACH = 'miacn()';
const CODIGO_ACH1 = 'miach#';
const DESCRIPCION_FORMA_PAGO = 'MiDescripcionFormadepago';
const GRUPO_FORMA_PAGO = '6 - Bono';
const FORMA_PAGO_DIAN = '71 - Bonos';
const BANCO_FORMA_PAGO = '07 - AHORROS BANCOLOMBIA';
const DESCRIPCION_MONEDA = 'midescmoneda123';
const MONEDA_ISO = 'AFN - Afgani';
const DESCRIPCION_RETEFUENTE = 'DESCRIPCIONRETEFUENTE';
const BASE_RTE_FTE = '5314';
const PORCENTAJE_ND = '801';
const PORCENTAJE_DECL = '100';
const BASE_RTE_ICA = '896';
const PORCENTAJE_RETEFUENTE = '5664';
const DESCRIPCION_CREE = 'MIDESC123';
const PORCENTAJE_CREE = '87500';
const DESCRIPCION_IMPUESTO = 'midectaridaimpuyesto';
const PORCENTAJE_IMPUESTO = '333';
const DESCRIPCION_IVA = 'MiDescTarifaIva123';
const PORCENTAJE_IVA = '40';
const PORCENTAJE_IVA2 = '1';
const DESCRIPCION_UNIDAD = 'midescunidad';
const CODIGO_DIAN_UNIDAD = '91 - alimenta';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'FORMAS DE PAGO');
        await t
            .click(Selector('#gridFormasPago .dx-button-content').nth(1))
            .typeText('#txtIntIdFormaPago', CODIGO)
            //El sistema no permite crear una forma de pago con código mayor a 327667
            .typeText('#txtFormaPago_Descripcion .dx-texteditor-input', DESCRIPCION_FORMA_PAGO)
            .click(Selector('#txtFormaPago_Grupo .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, GRUPO_FORMA_PAGO);
    await t
            .click('#txt_lista_FormaPagoFPagoDian .dx-lookup-field')
            ;
    await seleccionarOpcion(t, FORMA_PAGO_DIAN);
    await t
            .click('#FormasPago_Banco .dx-lookup-field')
            ;
    await seleccionarOpcion(t, BANCO_FORMA_PAGO)
            //El sistema no permite que se guarde un porcentaje mayor a 100, por lo que si se ingresa un valor mayor, el sistema le asigna el 100 por defecto
            .click(Selector('#BtnGuardarFormaPago span').withText('Guardar'))
            let mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0));
            
        await cerrarPestana(t);
        await abrirMaestros(t, 'MONEDAS');
        await t
            .click('#gridMonedas .dx-icon.dx-icon-add')
            .typeText('#txtStrIdMoneda', CODIGO)
            .typeText('#txtMoneda_Descripcion .dx-texteditor-input', DESCRIPCION_MONEDA)
            .click(Selector('#txtMoneda_CodigoFE_ISO .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, MONEDA_ISO);
    await t
            .click(Selector('#BtnGuardarMoneda span').withText('Guardar'))
            mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0));
            
        await cerrarPestana(t);
        await abrirMaestros(t, 'MAESTRO DE RETENCIÓN');
        await t
            .click('#gridTarifasRetenciones .dx-icon.dx-icon-add')
        //Se comienza con la inserción de datos para la creación de la Tabla
            .typeText('#txtIntIdRetencion', CODIGO_CERO)
            .click('#txtTarifasRetencion_Descripcion .dx-texteditor-input')
            .typeText('#txtTarifasRetencion_Descripcion .dx-texteditor-input', DESCRIPCION_RETEFUENTE)
            .typeText('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input', BASE_RTE_FTE)
            .typeText('#txtTarifasRetencion_PorcentajeND .dx-texteditor-input', PORCENTAJE_ND)
            .typeText('#txtTarifasRetencion_PorcentajeDecl .dx-texteditor-input', PORCENTAJE_DECL)
            .typeText('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input', BASE_RTE_ICA)
            .typeText('#txtTarifasRetencion_Porcentaje .dx-texteditor-input', PORCENTAJE_RETEFUENTE)
            //El sistema no permite que se guarde un porcentaje mayor a 100, por lo que si se ingresa un valor mayor, el sistema le asigna el 100 por defecto
            .click(Selector('#BtnGuardarTarifasRetencion span').withText('Guardar'))
            mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0));
            
        await cerrarPestana(t);
        await abrirMaestros(t, 'TARIFAS AUT. RETENCIÓN');
        await t
            .click('#gridTarifasCree .dx-icon.dx-icon-add')
            .typeText('#txtTarifaCree_Idfoco', CODIGO_CERO)
            .wait(2000)
            .typeText('#txtTarifaCree_Descripcion .dx-texteditor-input', DESCRIPCION_CREE)
            .typeText('#txtTarifaCree_PorTar .dx-texteditor-input', PORCENTAJE_CREE)
            //El sistema permite guardar una Tarifa CREE con un porcentaje mayor a 100 PERO este lo redondea
            .click(Selector('#BtnGuardarTarifaCree span').withText('Guardar'))
            mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0));
            
        await cerrarPestana(t);
        await abrirMaestros(t, 'TARIFAS DE IMPUESTO');
        await t
            .click('#gridTarifasImpto1 .dx-icon.dx-icon-add')
            .typeText('#txtIntIdCodigo', CODIGO_CERO)
            .wait(2000)
            .typeText('#txtTarifaImpto1_Descripcion .dx-texteditor-input', DESCRIPCION_IMPUESTO)
            .typeText('#txtTarifaImpto1_Porcentaje .dx-texteditor-input', PORCENTAJE_IMPUESTO)
            //El sistema permite guardar una tarifa de impuesto con un porcentaje mayor a 100
            .click(Selector('#BtnGuardarTarifaImpto1 span').withText('Guardar'))
            mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0));
            
        await cerrarPestana(t);
        await abrirMaestros(t, 'TARIFAS DE IVA');
        await t
            .click(Selector('#gridTarifasIva .dx-button-content').nth(1))
        //Se comienza con la inserción de datos para la creación de la tarifa
            .typeText('#txtIntIdIva', CODIGO_CERO)
            .wait(2000)
             .typeText('#txtTarifaIva_Descripcion .dx-texteditor-input', DESCRIPCION_IVA)
            .typeText('#txtTarifaIva_Porcentaje .dx-texteditor-input', PORCENTAJE_IVA)
            .typeText('#txtTarifaIva_Porcentaje2 .dx-texteditor-input', PORCENTAJE_IVA2)
            .click(Selector('#BtnGuardarTarifaIva div').withText('Guardar'))
            mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0));
            
        await cerrarPestana(t);
        await abrirMaestros(t, 'UNIDADES');
        await t
            .click('#gridUnidades .dx-icon.dx-icon-add')
            .typeText('#txtStrIdUnidad', CODIGO_CERO)
            .wait(2000)
            .typeText('#txtUnidad_Descripcion .dx-texteditor-input', DESCRIPCION_UNIDAD)
            .click(Selector('#txtUnidad_Codigo_DIAN .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, CODIGO_DIAN_UNIDAD);
    await t
            .click(Selector('#BtnGuardarUnidad span').withText('Guardar'))
            mensaje= Selector('#swal2-content').innerText;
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

test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Duplicados - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
