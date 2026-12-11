import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const ANO = '2023';
const MENSAJE_CODIGO_EXISTENTE = 'Ya existe un registro con el código ingresado.';

async function ejecutarPruebaValidaciNValoresA(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PARAMETROS AÑO');
    await page.locator('#gridParametrosAno .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtParametrosAno_Año').nth(1), ANO, {
        reemplazar: false
    });

    await page
        .locator('#BtnCargarParametrosAno div')
        .filter({
            hasText: 'Cargar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    if (await existe(page.locator('.swal2-content div'))) {
        let existeMensaje = await page.locator('.swal2-content div').first().innerText();
        if (existeMensaje == MENSAJE_CODIGO_EXISTENTE) {
            await page.waitForTimeout(2000);

            await page
                .locator('button')
                .filter({
                    hasText: 'Aceptar'
                })
                .nth(1)
                .click();

            await cerrarPestana(page);
            await abrirHerramientas(page, 'PARAMETROS AÑO');

            await escribir(page.locator('#gridParametrosAno .dx-texteditor-input'), ANO, {
                reemplazar: false
            });

            await page.waitForTimeout(2000);
            await eliminarRegistroDesdeGrid(page, '#gridParametrosAno');
            //Se ingresa al maestro de Herramientas

            await cerrarPestana(page);
            await abrirHerramientas(page, 'PARAMETROS AÑO');
            await page.locator('#gridParametrosAno .dx-icon.dx-icon-add').first().click();

            await escribir(page.locator('#txtParametrosAno_Año').nth(1), ANO, {
                reemplazar: false
            });

            await page
                .locator('#BtnCargarParametrosAno div')
                .filter({
                    hasText: 'Cargar'
                })
                .first()
                .click();

            await page.waitForTimeout(3000);
        }
    }
    await page;
    const admin = page.locator('#txtParametrosAno_Adm .dx-texteditor-input');
    let valorCampo = await admin.first().inputValue();
    valorCampo = valorCampo.replace(/\./g, '');
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const contable = page.locator('#txtParametrosAno_Con .dx-texteditor-input');
    valorCampo = await contable.first().inputValue();
    valorCampo = valorCampo.replace(/\./g, '');
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const salarioMinimo = page.locator('#txtParametrosAno_SalaMini .dx-texteditor-input');
    valorCampo = await salarioMinimo.first().inputValue();
    valorCampo = valorCampo.replace(/\./g, '').replace(',', '.');
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const auxTrans = page.locator('#txtParametrosAno_AuxTransporte .dx-texteditor-input');
    valorCampo = await auxTrans.first().inputValue();
    valorCampo = valorCampo.replace(/\./g, '').replace(',', '.');
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const valorUVT = page.locator('#txtParametrosAno_ValorUVT .dx-texteditor-input');
    valorCampo = await valorUVT.first().inputValue();
    valorCampo = valorCampo.replace(/\./g, '').replace(',', '.');
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    //'Tarifas de Seguridad Social'
    const pension = page.locator('#txtParametrosAno_Pension .dx-texteditor-input');
    valorCampo = await pension.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const salud = page.locator('#txtParametrosAno_Salud .dx-texteditor-input');
    valorCampo = await salud.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const ccf = page.locator('#txtParametrosAno_Ccf .dx-texteditor-input');
    valorCampo = await ccf.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const ibcf = page.locator('#txtParametrosAno_Ibcf .dx-texteditor-input');
    valorCampo = await ibcf.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const sena = page.locator('#txtParametrosAno_Sena .dx-texteditor-input');
    valorCampo = await sena.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);
    //Deben estar en 0
    const esap = page.locator('#txtParametrosAno_Esap .dx-texteditor-input');
    valorCampo = await esap.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toEqual(0);
    //Deben estar en 0
    const minEdu = page.locator('#txtParametrosAno_MinEdu .dx-texteditor-input');
    valorCampo = await minEdu.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toEqual(0);
    //Empleados
    const pensionE = page.locator('#txtParametrosAno_PensionE .dx-texteditor-input');
    valorCampo = await pensionE.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);

    const saludE = page.locator('#txtParametrosAno_SaludE .dx-texteditor-input');
    valorCampo = await saludE.first().inputValue();
    valorCampo = valorCampo.replace('%', '').replace(',', '.');
    valorCampo = parseFloat(valorCampo);
    await expect(Number(valorCampo), 'El valor es menor o igual a 0').toBeGreaterThan(0);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba ParametrosAño - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba validación valores año por defecto - Test Happgi', async ({ page }) => {
        await ejecutarPruebaValidaciNValoresA(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba ParametrosAño - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba validación valores año por defecto - MiHappgi', async ({ page }) => {
        await ejecutarPruebaValidaciNValoresA(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
