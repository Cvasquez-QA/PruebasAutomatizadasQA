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

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'BANCOS');
    await page.locator('#gridBancos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtBancos_Codigofoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtBancos_Descripcion .dx-texteditor-input'), DESCRIPCION_BANCO, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarBanco span')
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

    ///PRUEBA CONCEPTOS DE PAGO
    //Se ingresa al maestro de Conceptos pago

    await cerrarPestana(page);
    await abrirMaestros(page, 'CONCEPTOS PAGO');
    await page.locator('#gridConceptosPago .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdConceptoPagofoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtConceptoPago_Descripcion .dx-texteditor-input'), DESCRIPCION_CONCEPTO_PAGO, {
        reemplazar: false
    });

    await page.locator('#txtConceptoPago_Tipo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_PAGO);

    await escribir(page.locator('#txtConceptoPago_Valor .dx-texteditor-input'), VALOR_CONCEPTO, {
        reemplazar: false
    });

    await page.locator('#txtMaestroConceptosPago_CuentaPCGA .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CUENTA_ACTIVO);
    await page.locator('#txtMaestroConceptosPago_CuentaNIIF .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CUENTA_ACTIVO);
    await page.locator('#txtConceptosPago_ActualizaValor .dx-checkbox-icon').first().click();

    await page
        .locator('#txtConceptosPago_IntCartera span')
        .filter({
            hasText: 'Actualiza Cartera'
        })
        .first()
        .click();

    await page.locator('#txtConceptosPago_ValidaSaldoCartera .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnActualizarConceptosPago div')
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

    ///PRUEBA CONCEPTOS DE PAGO
    //Se ingresa al maestro de entidad financiera

    await cerrarPestana(page);
    await abrirMaestros(page, 'ENTIDADES FINANCIERAS');
    await page.locator('#gridEntidadesFinancieras .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIdEntidadfoco'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtEntidadFinanciera_Descripcion .dx-texteditor-input'), DESCRIPCION_ENTIDAD, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEntidadFinanciera_CodigoAch .dx-texteditor-input'), CODIGO_ACH, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEntidadFinanciera_CodigoAch1 .dx-texteditor-input'), CODIGO_ACH1, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarEntidadFinanciera span')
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

    //PRUEBA FORMAS DE PAGO
    //Se ingresa al maestro de Tablade Retención en la fuente

    await cerrarPestana(page);
    await abrirMaestros(page, 'FORMAS DE PAGO');
    await page.locator('#gridFormasPago .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdFormaPago'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtFormaPago_Descripcion .dx-texteditor-input'), DESCRIPCION_FORMA_PAGO, {
        reemplazar: false
    });

    await page.locator('#txtFormaPago_Grupo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, GRUPO_FORMA_PAGO);
    await page.locator('#txt_lista_FormaPagoFPagoDian .dx-lookup-field').first().click();
    await seleccionarOpcion(page, FORMA_PAGO_DIAN);
    await page.locator('#FormasPago_Banco .dx-lookup-field').first().click();
    await seleccionarOpcion(page, BANCO_FORMA_PAGO)
        //El sistema no permite que se guarde un porcentaje mayor a 100, por lo que si se ingresa un valor mayor, el sistema le asigna el 100 por defecto
        .click(
            page.locator('#BtnGuardarFormaPago span').filter({
                hasText: 'Guardar'
            })
        );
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

    //PRUEBA MONEDAS
    //Se ingresa al maestro de Moneda

    await cerrarPestana(page);
    await abrirMaestros(page, 'MONEDAS');
    await page.locator('#gridMonedas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdMoneda'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMoneda_Descripcion .dx-texteditor-input'), DESCRIPCION_MONEDA, {
        reemplazar: false
    });

    await page.locator('#txtMoneda_CodigoFE_ISO .dx-lookup-field').first().click();
    await seleccionarOpcion(page, MONEDA_ISO);

    await page
        .locator('#BtnGuardarMoneda span')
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

    //PRUEBA TABLAS RETEFUENTE
    //Se ingresa al maestro de Tablade Retención en la fuente

    await cerrarPestana(page);
    await abrirMaestros(page, 'TABLA DE RETENCIÓN EN LA FTE');
    await page.locator('#gridTarifasRetenciones .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdRetencion'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input'), DESCRIPCION_RETEFUENTE, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input'), BASE_RTE_FTE, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_PorcentajeND .dx-texteditor-input'), PORCENTAJE_ND, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_PorcentajeDecl .dx-texteditor-input'), PORCENTAJE_DECL, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input'), BASE_RTE_ICA, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_Porcentaje .dx-texteditor-input'), PORCENTAJE_RETEFUENTE, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifasRetencion span')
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

    //PRUEBA TARIFAS CREE
    //Se ingresa al maestro de Tarifa CREE

    await cerrarPestana(page);
    await abrirMaestros(page, 'TARIFAS CREE');
    await page.locator('#gridTarifasCree .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtTarifaCree_Idfoco'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtTarifaCree_Descripcion .dx-texteditor-input'), DESCRIPCION_CREE, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaCree_PorTar .dx-texteditor-input'), PORCENTAJE_CREE, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaCree span')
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

    //PRUEBA TARIFAS DE IMPUESTOS
    //Se ingresa al maestro de tarifa de impuesto

    await cerrarPestana(page);
    await abrirMaestros(page, 'TARIFAS DE IMPUESTO');
    await page.locator('#gridTarifasImpto1 .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdCodigo'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtTarifaImpto1_Descripcion .dx-texteditor-input'), DESCRIPCION_IMPUESTO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaImpto1_Porcentaje .dx-texteditor-input'), PORCENTAJE_IMPUESTO, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaImpto1 span')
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

    //PRUEBA TARIFAS DE IVA
    //Se ingresa al maestro de Tarifa de Iva

    await cerrarPestana(page);
    await abrirMaestros(page, 'TARIFAS DE IVA');
    await page.locator('#gridTarifasIva .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdIva'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtTarifaIva_Descripcion .dx-texteditor-input'), DESCRIPCION_IVA, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Porcentaje .dx-texteditor-input'), PORCENTAJE_IVA, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Porcentaje2 .dx-texteditor-input'), PORCENTAJE_IVA2, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaIva div')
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

    //PRUEBA UNIDADES
    //Se ingresa al maestro de unidad

    await cerrarPestana(page);
    await abrirMaestros(page, 'UNIDADES');
    await page.locator('#gridUnidades .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdUnidad'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtUnidad_Descripcion .dx-texteditor-input'), DESCRIPCION_UNIDAD, {
        reemplazar: false
    });

    await page.locator('#txtUnidad_Codigo_DIAN .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CODIGO_DIAN_UNIDAD);

    await page
        .locator('#BtnGuardarUnidad span')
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

    test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Duplicados - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
