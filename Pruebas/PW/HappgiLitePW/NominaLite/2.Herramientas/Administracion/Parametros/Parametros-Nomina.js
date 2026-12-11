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
import { ingresarParametros, editarParametros, reabrirParametros } from '../HelpersNomina.js';

const TAB_NOMINA = '#tabs_parametros_Nomina';
const PERIODOS_NOMINA = '24';
const DECIMALES_INICIALES = '1';
const DECIMALES_FINALES = '2';
const FORMATO_CANTIDAD = 'n2';
const FORMATO_VALOR_INICIAL = '55';
const FORMATO_VALOR_FINAL = 'n2';
const FORMATO_DOCUMENTO = 'PLANILLA DE PAGO';

const ejecutarParametrosNomina = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarParametros(page, TAB_NOMINA);
    await editarParametros(page);

    await page
        .locator('.dx-item.dx-radiobutton')
        .locator('div')
        .filter({
            hasText: 'Catorcenal'
        })
        .filter({
            visible: true
        })
        .first()
        .click();

    await page.locator('#TxtPrm_Nomina_IntPeriodosNom .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_Nomina_IntPeriodosNom .dx-texteditor-input'), PERIODOS_NOMINA, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_Nomina_IntDecimalesNom .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_Nomina_IntDecimalesNom .dx-texteditor-input'), DECIMALES_INICIALES, {
        reemplazar: false
    });

    await page.locator('#txt_lista_NominaIntFormatoDocumentoNom .dx-lookup-field').first().click();
    await seleccionarOpcion(page, FORMATO_DOCUMENTO);
    await page.locator('#tabs_parametrosNom_Conceptos .icon-vcard.mr-2').first().click();
    await page.locator('#tabs_parametrosNom_General .icon-compose.mr-2').first().click();
    await page.locator('#TxtPrm_Nomina_StrFormatoCantidadN .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_Nomina_StrFormatoCantidadN .dx-texteditor-input'), FORMATO_CANTIDAD, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_Nomina_StrFormatoValorN .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_Nomina_StrFormatoValorN .dx-texteditor-input'), FORMATO_VALOR_INICIAL, {
        reemplazar: false
    });

    await page.locator('#tabs_parametrosNom_Conceptos .icon-vcard.mr-2').first().click();
    await page.locator('#BtnGuardar .dx-icon.dx-icon-save').first().click();

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await reabrirParametros(page, TAB_NOMINA);

    await page
        .locator('.dx-item.dx-radiobutton')
        .locator('div')
        .filter({
            hasText: 'Quincenal'
        })
        .filter({
            visible: true
        })
        .first()
        .click();

    await page.locator('#TxtPrm_Nomina_IntPeriodosNom .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_Nomina_IntPeriodosNom .dx-texteditor-input'), PERIODOS_NOMINA, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_Nomina_IntDecimalesNom .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_Nomina_IntDecimalesNom .dx-texteditor-input'), DECIMALES_FINALES, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_Nomina_StrFormatoCantidadN .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_Nomina_StrFormatoCantidadN .dx-texteditor-input'), FORMATO_CANTIDAD, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_Nomina_StrFormatoValorN .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_Nomina_StrFormatoValorN .dx-texteditor-input'), FORMATO_VALOR_FINAL, {
        reemplazar: false
    });

    await page.locator('#BtnGuardar .dx-icon.dx-icon-save').first().click();

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await reabrirParametros(page, TAB_NOMINA);

    await expect(page.locator('#TxtPrm_Nomina_IntPeriodosNom .dx-texteditor-input').first()).toHaveValue(
        PERIODOS_NOMINA
    );

    await expect(page.locator('#TxtPrm_Nomina_IntDecimalesNom .dx-texteditor-input').first()).toHaveValue(
        DECIMALES_FINALES
    );

    await expect(page.locator('#TxtPrm_Nomina_StrFormatoCantidadN .dx-texteditor-input').first()).toHaveValue(
        FORMATO_CANTIDAD
    );

    await expect(page.locator('#TxtPrm_Nomina_StrFormatoValorN .dx-texteditor-input').first()).toHaveValue(
        FORMATO_VALOR_FINAL
    );

    await page.locator('#tabs_parametrosNom_Conceptos').first().click();

    await expect(page.locator('#txt_lista_NominaStrConceptoBasico .dx-lookup-field').first()).toHaveText(
        'Salario Básico'
    );

    await expect(page.locator('#txt_lista_NominaStrConceptoBasicoTurno .dx-lookup-field').first()).toHaveText(
        'Salario Básico'
    );

    await expect(page.locator('#txt_lista_NominaStrCHorasOD .dx-lookup-field').first()).toHaveText('Salario Básico');
    await expect(page.locator('#txt_lista_NominaStrCHorasON .dx-lookup-field').first()).toHaveText(
        'Hora extra nocturna'
    );
    await expect(page.locator('#txt_lista_NominaStrCHorasFD div').first()).toHaveText(
        'Horas extras dominicales y festivas diurnas'
    );
    await expect(page.locator('#txt_lista_NominaStrCHorasFN div').first()).toHaveText(
        'Horas extras dominicales y festivas nocturas'
    );
    await expect(page.locator('#txt_lista_NominaStrCHorasED div').first()).toHaveText('Hora extra diurna');
    await expect(page.locator('#txt_lista_NominaStrCHorasEN div').first()).toHaveText('Hora extra nocturna');
    await expect(page.locator('#txt_lista_NominaStrCHorasEFD div').first()).toHaveText(
        'Horas extras dominicales y festivas diurnas'
    );
    await expect(page.locator('#txt_lista_NominaStrCHorasEFN div').first()).toHaveText(
        'Horas extras dominicales y festivas nocturas'
    );
    await expect(page.locator('#txt_lista_NominaStrConceptoCesantias div').first()).toHaveText('Cesantías');
    await expect(page.locator('#txt_lista_NominaStrConceptoIntCesantias div').first()).toHaveText(
        'Intereses de cesantías'
    );
    await expect(page.locator('#txt_lista_NominaStrConceptoPrima div').first()).toHaveText('Prima');
    await expect(page.locator('#txt_lista_NominaStrConceptoVacaciones div').first()).toHaveText('Vacaciones');
    await expect(page.locator('#txt_lista_NominaStrConceptoVacacionesCom div').first()).toHaveText(
        'Vacaciones compensadas'
    );
    await expect(page.locator('#TxtPrm_Nomina_StrConceptoApoyoSostenimiento div').first()).toHaveText(
        'Apoyo de Sostenimiento'
    );

    await page
        .locator('#BtnGuardar span')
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

test.describe('Prueba Parametros Nomina Happgi - Mi Happgi 8893', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('[Mi Happgi 8893] Parametros Nomina - guardar y validar persistencia', async ({ page }) => {
        await ejecutarParametrosNomina(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Parametros Nomina Happgi - Test HappgiLite 8901', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('[Test HappgiLite 8901] Parametros Nomina - guardar y validar persistencia', async ({ page }) => {
        await ejecutarParametrosNomina(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
