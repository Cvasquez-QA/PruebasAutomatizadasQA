import { miHappgiNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarSesion,
    seleccionarOpcion,
    escribir,
    salirIframe
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { ingresarParametros, editarParametros, guardarParametros, reabrirParametros } from '../HelpersNomina.js';

const IVA_SIN_IMPUESTO = 'Sin Iva';
const IVA_GENERAL = '19';

const ejecutarParametrosGeneral = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarParametros(page);
    await editarParametros(page);

    await page.locator('#TxtPrm_General_IntModoGral .dx-radiobutton-icon').nth(1).click();
    await page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input'), 'n1', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input'), 'n2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input'), 'n3', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input'), 'n4', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input'), 'n5', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input'), 'n6', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input'), 'n7', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input'), 'n8', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input'), 'n9', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input'), '123456', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input'), '03', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input'), '.2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminPos_Banco .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnGuardar span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await expect(page.locator('#swal2-content').first()).toHaveText('Registro almacenado correctamente.');

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await reabrirParametros(page);

    const modoContable = page.locator(
        '#TxtPrm_General_IntModoGral [class^="dx-item dx-item-selected dx-radiobutton-checked dx"]'
    );
    const textoModificado = (await modoContable.first().innerText()).replace('\t\n', '');

    await expect(textoModificado, 'El sistema no guardó los cambios').toEqual('Solo NIIF');

    await expect(
        page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('n1');

    await expect(
        page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('n2');

    await expect(
        page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('n3');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('n4');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('n5');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('n6');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('n7');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('p8');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('9');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('10');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesPrecio .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('0');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('3');

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue('0');

    await reabrirParametros(page);

    await page.locator('#TxtPrm_General_IntModoGral .dx-radiobutton-icon').nth(1).click();
    await page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input'), 'n2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input'), 'n2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input'), 'n2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input'), 'n2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input'), 'n2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input'), 'n0', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input'), 'n0', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input'), 'p2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input'), '0', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input'), '0', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input'), '0', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminPos_Banco .dx-checkbox-icon').first().click();

    await guardarParametros(page);
    await salirIframe(page);
    await cerrarSesion(page);
};

const ejecutarParametrosInventario = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarParametros(page, '#tabs_parametrosAdmin_Inventarios');
    await editarParametros(page);

    if (
        !(await page
            .locator('#TxtParametrosGenerales_KardexPorDefecto .dx-checkbox-icon')
            .first()
            .getAttribute('aria-checked'))
    ) {
        await page.locator('#TxtParametrosGenerales_KardexPorDefecto .dx-checkbox-icon').first().click();
    }

    if (
        !(await page
            .locator('#TxtParametrosGenerales_PrimeroEntradas .dx-checkbox-icon')
            .first()
            .getAttribute('aria-checked'))
    ) {
        await page.locator('#TxtParametrosGenerales_PrimeroEntradas .dx-checkbox-icon').first().click();
    }

    await page.locator('#TxtParametrosGenerales_Valuacion .dx-radiobutton-icon').first().click();
    await page.locator('#TxtParametrosGenerales_Costeo .dx-radiobutton-icon').first().click();
    await page.locator('#TxtParametrosGenerales_IncluyeDescuento .dx-checkbox-icon').first().click();
    await page.locator('#TxtParametrosGenerales_IncluyeDescuento .dx-checkbox-icon').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('#BtnGuardar div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await reabrirParametros(page, '#tabs_parametrosAdmin_Inventarios');

    await expect(
        page.locator('#TxtParametrosGenerales_KardexPorDefecto').first(),
        'El sistema no guardó el cambio'
    ).toHaveAttribute('aria-checked', 'true');

    await expect(
        page.locator('#TxtParametrosGenerales_PrimeroEntradas').first(),
        'El sistema no guardó el cambio'
    ).toHaveAttribute('aria-checked', 'true');

    const valuacion = page.locator(
        '#TxtParametrosGenerales_Valuacion [class^="dx-item dx-item-selected dx-radiobutton-checked dx"]'
    );
    const textoValuacion = (await valuacion.first().innerText()).replace('\t\n', '');
    await expect(textoValuacion, 'El sistema no guardó los cambios').toEqual('Promedio ponderado');

    const costeo = page.locator(
        '#TxtParametrosGenerales_Costeo [class^="dx-item dx-item-selected dx-radiobutton-checked dx"]'
    );
    const textoCosteo = (await costeo.first().innerText()).replace('\t\n', '');
    await expect(textoCosteo, 'El sistema no guardó los cambios').toEqual('Desactivo');

    await expect(
        page.locator('#TxtParametrosGenerales_IncluyeDescuento').first(),
        'El sistema no guardó el cambio'
    ).toHaveAttribute('aria-checked', 'false');

    await salirIframe(page);
    await cerrarSesion(page);
};

const ejecutarParametrosDocumentos = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarParametros(page);

    await page.locator('#tabs_parametros_Admin').first().click();
    await page.locator('#tabs_parametrosAdmin_Documentos').first().click();

    await editarParametros(page);

    await page.locator('#TxtParametrosGenerales_StrIvaGeneral .dx-lookup-field').first().click();
    await seleccionarOpcion(page, IVA_SIN_IMPUESTO);

    await page
        .locator('#BtnGuardar div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await reabrirParametros(page);
    await page.locator('#tabs_parametros_Admin').first().click();
    await page.locator('#tabs_parametrosAdmin_Documentos').first().click();
    await editarParametros(page);

    await expect(
        page.locator('#TxtParametrosGenerales_StrIvaGeneral .dx-lookup-field').first(),
        'El sistema no guardó el cambio'
    ).toHaveText(IVA_SIN_IMPUESTO);

    await page.locator('#TxtParametrosGenerales_StrIvaGeneral .dx-lookup-field').first().click();
    await seleccionarOpcion(page, IVA_GENERAL);

    await page
        .locator('#BtnGuardar div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await salirIframe(page);
    await cerrarSesion(page);
};

test.describe('Prueba Parametros General Happgi Nomina - Mi Happgi 8893', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('[Mi Happgi 8893] Parametros General - General (guardar y validar persistencia)', async ({ page }) => {
        await ejecutarParametrosGeneral(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });

    test('[Mi Happgi 8893] Parametros General - Inventario (guardar y validar persistencia)', async ({ page }) => {
        await ejecutarParametrosInventario(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });

    test('[Mi Happgi 8893] Parametros General - Documentos (guardar y validar persistencia)', async ({ page }) => {
        await ejecutarParametrosDocumentos(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Parametros General Happgi Nomina - Test HappgiLite 8901', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('[Test HappgiLite 8901] Parametros General - General (guardar y validar persistencia)', async ({ page }) => {
        await ejecutarParametrosGeneral(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });

    test('[Test HappgiLite 8901] Parametros General - Inventario (guardar y validar persistencia)', async ({ page }) => {
        await ejecutarParametrosInventario(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });

    test('[Test HappgiLite 8901] Parametros General - Documentos (guardar y validar persistencia)', async ({ page }) => {
        await ejecutarParametrosDocumentos(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
