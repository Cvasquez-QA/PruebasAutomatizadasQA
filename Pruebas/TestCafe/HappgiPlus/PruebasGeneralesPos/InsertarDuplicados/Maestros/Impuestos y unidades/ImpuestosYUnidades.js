import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosImpuestos(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'BANCOS');
    await t
        .click('#gridBancos .dx-icon.dx-icon-add')
    //Se ingresa la información para la creación del banco
        .typeText('#txtBancos_Codigofoco', '01')  
        .typeText('#txtBancos_Descripcion .dx-texteditor-input', 'midescripcion')
        .click(Selector('#BtnActualizarBanco span').withText('Guardar'))
        let mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'CONCEPTOS PAGO');
    await t
        .click('#gridConceptosPago .dx-icon.dx-icon-add')
    //Se ingresa la información para la creación del concepto de pago
        .typeText('#txtStrIdConceptoPagofoco', '01')
        .typeText('#txtConceptoPago_Descripcion .dx-texteditor-input', 'midescripcionconceptopago')
        .click(Selector('#txtConceptoPago_Tipo .dx-lookup-field'))
        .click(Selector('div').withText('1 - Pago').nth(9))
        .typeText('#txtConceptoPago_Valor .dx-texteditor-input', '999999999999')
        .click('#txtMaestroConceptosPago_CuentaPCGA .dx-lookup-field')
        .click(Selector('div').withText('1 - ACTIVO').nth(9))
        .click('#txtMaestroConceptosPago_CuentaNIIF .dx-lookup-field')
        .click(Selector('div').withText('1 - ACTIVO').nth(19))
        .click('#txtConceptosPago_ActualizaValor .dx-checkbox-icon')
        .click(Selector('#txtConceptosPago_IntCartera span').withText('Actualiza Cartera'))
        .click('#txtConceptosPago_ValidaSaldoCartera .dx-checkbox-icon')
        .click(Selector('#BtnActualizarConceptosPago div').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'ENTIDADES FINANCIERAS');
    await t
        .click('#gridEntidadesFinancieras .dx-icon.dx-icon-add')
        .typeText('#txtIdEntidadfoco', '01')
        .wait(2000)
        .typeText('#txtEntidadFinanciera_Descripcion .dx-texteditor-input', 'midescentidadfin')
        .typeText('#txtEntidadFinanciera_CodigoAch .dx-texteditor-input', 'miacn()')
        .typeText('#txtEntidadFinanciera_CodigoAch1 .dx-texteditor-input', 'miach#')
        .click(Selector('#BtnActualizarEntidadFinanciera span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'FORMAS DE PAGO');
    await t
        .click(Selector('#gridFormasPago .dx-button-content').nth(1))
        .typeText('#txtIntIdFormaPago', '01')
        //El sistema no permite crear una forma de pago con código mayor a 327667
        .typeText('#txtFormaPago_Descripcion .dx-texteditor-input', 'MiDescripcionFormadepago')
        .click(Selector('#txtFormaPago_Grupo .dx-lookup-field'))
        .click(Selector('div').withText('6 - Bono').nth(9))
        .click('#txt_lista_FormaPagoFPagoDian .dx-lookup-field')
        .click(Selector('div').withText('71 - Bonos').nth(9))
        .click('#FormasPago_Banco .dx-lookup-field')
        .click(Selector('div').withText('07 - AHORROS BANCOLOMBIA').nth(9))
        //El sistema no permite que se guarde un porcentaje mayor a 100, por lo que si se ingresa un valor mayor, el sistema le asigna el 100 por defecto
        .click(Selector('#BtnGuardarFormaPago span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'MONEDAS');
    await t
        .click('#gridMonedas .dx-icon.dx-icon-add')
        .typeText('#txtStrIdMoneda', '01')
        .typeText('#txtMoneda_Descripcion .dx-texteditor-input', 'midescmoneda123')
        .click(Selector('#txtMoneda_CodigoFE_ISO .dx-lookup-field'))
        .click(Selector('div').withText('AFN - Afgani').nth(9))
        .click(Selector('#BtnGuardarMoneda span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'TABLA DE RETENCIÓN EN LA FTE');
    await t
        .click('#gridTarifasRetenciones .dx-icon.dx-icon-add')
    //Se comienza con la inserción de datos para la creación de la Tabla
        .typeText('#txtIntIdRetencion', '0')
        .click('#txtTarifasRetencion_Descripcion .dx-texteditor-input')
        .typeText('#txtTarifasRetencion_Descripcion .dx-texteditor-input', 'DESCRIPCIONRETEFUENTE')
        .typeText('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input', '5314')
        .typeText('#txtTarifasRetencion_PorcentajeND .dx-texteditor-input', '801')
        .typeText('#txtTarifasRetencion_PorcentajeDecl .dx-texteditor-input', '100')
        .typeText('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input', '896')
        .typeText('#txtTarifasRetencion_Porcentaje .dx-texteditor-input', '5664')
        //El sistema no permite que se guarde un porcentaje mayor a 100, por lo que si se ingresa un valor mayor, el sistema le asigna el 100 por defecto
        .click(Selector('#BtnGuardarTarifasRetencion span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'TARIFAS CREE');
    await t
        .click('#gridTarifasCree .dx-icon.dx-icon-add')
        .typeText('#txtTarifaCree_Idfoco', '0')
        .wait(2000)
        .typeText('#txtTarifaCree_Descripcion .dx-texteditor-input', 'MIDESC123')
        .typeText('#txtTarifaCree_PorTar .dx-texteditor-input', '87500')
        //El sistema permite guardar una Tarifa CREE con un porcentaje mayor a 100 PERO este lo redondea
        .click(Selector('#BtnGuardarTarifaCree span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'TARIFAS DE IMPUESTO');
    await t
        .click('#gridTarifasImpto1 .dx-icon.dx-icon-add')
        .typeText('#txtIntIdCodigo', '0')
        .wait(2000)
        .typeText('#txtTarifaImpto1_Descripcion .dx-texteditor-input', 'midectaridaimpuyesto')
        .typeText('#txtTarifaImpto1_Porcentaje .dx-texteditor-input', '333')
        //El sistema permite guardar una tarifa de impuesto con un porcentaje mayor a 100
        .click(Selector('#BtnGuardarTarifaImpto1 span').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'TARIFAS DE IVA');
    await t
        .click(Selector('#gridTarifasIva .dx-button-content').nth(1))
    //Se comienza con la inserción de datos para la creación de la tarifa
        .typeText('#txtIntIdIva', '0')
        .wait(2000)
         .typeText('#txtTarifaIva_Descripcion .dx-texteditor-input', 'MiDescTarifaIva123')
        .typeText('#txtTarifaIva_Porcentaje .dx-texteditor-input', '40')
        .typeText('#txtTarifaIva_Porcentaje2 .dx-texteditor-input', '1')
        .click(Selector('#BtnGuardarTarifaIva div').withText('Guardar'))
        mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirMaestros(t, 'UNIDADES');
    await t
        .click('#gridUnidades .dx-icon.dx-icon-add')
        .typeText('#txtStrIdUnidad', '0')
        .wait(2000)
        .typeText('#txtUnidad_Descripcion .dx-texteditor-input', 'midescunidad')
        .click(Selector('#txtUnidad_Codigo_DIAN .dx-lookup-field'))
        .click(Selector('div').withText('91 - alimenta').nth(9))
        .click(Selector('#BtnGuardarUnidad span').withText('Guardar'))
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

test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - Test Happgi', async t => {
    await ejecutarPruebaInserciNDuplicadosImpuestos(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - MiHappgi', async t => {
    await ejecutarPruebaInserciNDuplicadosImpuestos(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
