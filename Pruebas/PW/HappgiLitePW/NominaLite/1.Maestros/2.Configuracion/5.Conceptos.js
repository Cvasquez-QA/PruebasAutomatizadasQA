import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    escribir,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
//En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan

const CODIGO_CONCEPTO = 'CodigoConceptoNom';
const DESCRIPCION_CONCEPTO = 'DescConc';
const DESCRIPCION_CONCEPTO_EDITADA = 'NuevaDescConc';
const CODIGO_DIAN_INICIAL = 'Anticipos de Nómina.';
const CODIGO_DIAN_FINAL = 'Deduccion por Anticipos de Nómina.';
const FORMA_LIQUIDACION = 'Salario Básico';
const TIPO_CONCEPTO = 'Deducción';
const PERIODICIDAD = 'Mensual';
const GRUPO = 'Salud';
const TIPO_AUSENTISMO = 'Enfermedad';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CONCEPTOS');
    await eliminarRegistroSiExiste(page, '#gridConceptosNom', CODIGO_CONCEPTO);

    await page.locator('#gridConceptosNom .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtConceptosNom_StrIdConcepto').nth(1), CODIGO_CONCEPTO, {
        reemplazar: false
    });

    await page.locator('#txtConceptosNom_StrCodigoDian .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CODIGO_DIAN_INICIAL);
    await page.locator('#txtConceptosNom_StrDescripcion .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtConceptosNom_StrDescripcion .dx-texteditor-input'), DESCRIPCION_CONCEPTO, {
        reemplazar: false
    });

    await page.locator('#txtConceptosNom_IntFormaLiquida .dx-lookup-field').first().click();
    await seleccionarOpcion(page, FORMA_LIQUIDACION);
    await page.locator('#txtConceptosNom_IntRestaHorasBase .dx-checkbox-icon').first().click();
    await page.locator('#txt_lista_ConceptosNomTipoConcepto .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_CONCEPTO);
    await page.locator('#txtConceptosNom_IntEstado .dx-checkbox-icon').first().click();
    await page.locator('#txtConceptosNom_IntPeriodicidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtConceptosNom_IntPeriodicidad .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await page.locator('#txtConceptosNom_IntPrioridad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtConceptosNom_IntPrioridad .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await page.locator('#txtConceptosNom_IntOperacionHoras .dx-radiobutton-icon').nth(1).click();
    await page.locator('#txtConceptosNom_IntOperacionHoras .dx-radiobutton-icon').nth(2).click();
    await page.locator('#txtConceptosNom_IntOperacionHoras .dx-radiobutton-icon').first().click();
    await page.locator('#txtConceptosNom_StrPeriodicidad .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERIODICIDAD);
    await page.locator('#txtConceptosNom_IntGrupo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, GRUPO);
    await page.locator('#txtConceptosNom_IntTipoAusentismo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_AUSENTISMO);
    await page.locator('#txtConceptosNom_IntEstado .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnGuardarConceptosNom span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.locator('#txtConceptosNom_StrCodigoDian .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CODIGO_DIAN_FINAL);

    await page
        .locator('#BtnGuardarConceptosNom span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.locator('#gridConceptosNom .dx-icon.dx-icon-refresh').first().click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#gridConceptosNom .dx-texteditor-input'), CODIGO_CONCEPTO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('#gridConceptosNom [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtConceptosNom_StrDescripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtConceptosNom_StrDescripcion .dx-texteditor-input'), DESCRIPCION_CONCEPTO_EDITADA, {
        reemplazar: false
    });

    await page.locator('#Tab_ConceptosNom_BaseAcumulados').first().click();
    await page.locator('#txtConceptosNom_IntOperacion .dx-radiobutton-icon').first().click();

    await page
        .locator('#BtnGuardarConceptosNom span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridConceptosNom td')
            .filter({
                hasText: DESCRIPCION_CONCEPTO_EDITADA
            })
            .first(),
        'no se actualizó el registro'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridConceptosNom');
    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Conceptos Nom Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Conceptos Nom - Mi Happgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Conceptos Nom Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Conceptos Nom - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
