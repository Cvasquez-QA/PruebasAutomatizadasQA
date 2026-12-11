import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosImpuestos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'BANCOS');
    await page.locator('#gridBancos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtBancos_Codigofoco'), '01', {
        reemplazar: false
    });

    await escribir(page.locator('#txtBancos_Descripcion .dx-texteditor-input'), 'midescripcion', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'CONCEPTOS PAGO');
    await page.locator('#gridConceptosPago .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdConceptoPagofoco'), '01', {
        reemplazar: false
    });

    await escribir(page.locator('#txtConceptoPago_Descripcion .dx-texteditor-input'), 'midescripcionconceptopago', {
        reemplazar: false
    });

    await page.locator('#txtConceptoPago_Tipo .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '1 - Pago'
        })
        .nth(9)
        .click();

    await escribir(page.locator('#txtConceptoPago_Valor .dx-texteditor-input'), '999999999999', {
        reemplazar: false
    });

    await page.locator('#txtMaestroConceptosPago_CuentaPCGA .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '1 - ACTIVO'
        })
        .nth(9)
        .click();

    await page.locator('#txtMaestroConceptosPago_CuentaNIIF .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '1 - ACTIVO'
        })
        .nth(19)
        .click();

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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'ENTIDADES FINANCIERAS');
    await page.locator('#gridEntidadesFinancieras .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIdEntidadfoco'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtEntidadFinanciera_Descripcion .dx-texteditor-input'), 'midescentidadfin', {
        reemplazar: false
    });

    await escribir(page.locator('#txtEntidadFinanciera_CodigoAch .dx-texteditor-input'), 'miacn()', {
        reemplazar: false
    });

    await escribir(page.locator('#txtEntidadFinanciera_CodigoAch1 .dx-texteditor-input'), 'miach#', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'FORMAS DE PAGO');
    await page.locator('#gridFormasPago .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdFormaPago'), '01', {
        reemplazar: false
    });

    await escribir(page.locator('#txtFormaPago_Descripcion .dx-texteditor-input'), 'MiDescripcionFormadepago', {
        reemplazar: false
    });

    await page.locator('#txtFormaPago_Grupo .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '6 - Bono'
        })
        .nth(9)
        .click();

    await page.locator('#txt_lista_FormaPagoFPagoDian .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '71 - Bonos'
        })
        .nth(9)
        .click();

    await page.locator('#FormasPago_Banco .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '07 - AHORROS BANCOLOMBIA'
        })
        .nth(9)
        .click();

    await page
        .locator('#BtnGuardarFormaPago span')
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'MONEDAS');
    await page.locator('#gridMonedas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdMoneda'), '01', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMoneda_Descripcion .dx-texteditor-input'), 'midescmoneda123', {
        reemplazar: false
    });

    await page.locator('#txtMoneda_CodigoFE_ISO .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'AFN - Afgani'
        })
        .nth(9)
        .click();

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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'TABLA DE RETENCIÓN EN LA FTE');
    await page.locator('#gridTarifasRetenciones .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdRetencion'), '0', {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input'), 'DESCRIPCIONRETEFUENTE', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input'), '5314', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_PorcentajeND .dx-texteditor-input'), '801', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_PorcentajeDecl .dx-texteditor-input'), '100', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input'), '896', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_Porcentaje .dx-texteditor-input'), '5664', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'TARIFAS CREE');
    await page.locator('#gridTarifasCree .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtTarifaCree_Idfoco'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtTarifaCree_Descripcion .dx-texteditor-input'), 'MIDESC123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaCree_PorTar .dx-texteditor-input'), '87500', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'TARIFAS DE IMPUESTO');
    await page.locator('#gridTarifasImpto1 .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdCodigo'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtTarifaImpto1_Descripcion .dx-texteditor-input'), 'midectaridaimpuyesto', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaImpto1_Porcentaje .dx-texteditor-input'), '333', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'TARIFAS DE IVA');
    await page.locator('#gridTarifasIva .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdIva'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtTarifaIva_Descripcion .dx-texteditor-input'), 'MiDescTarifaIva123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Porcentaje .dx-texteditor-input'), '40', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Porcentaje2 .dx-texteditor-input'), '1', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'UNIDADES');
    await page.locator('#gridUnidades .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdUnidad'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtUnidad_Descripcion .dx-texteditor-input'), 'midescunidad', {
        reemplazar: false
    });

    await page.locator('#txtUnidad_Codigo_DIAN .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '91 - alimenta'
        })
        .nth(9)
        .click();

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
        .first()
        .click();

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - Test Happgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosImpuestos(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - MiHappgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosImpuestos(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
