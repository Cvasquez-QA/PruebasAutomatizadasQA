import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    entrarIframe,
    iframeTab,
    escribir,
    existe
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '01';

async function ejecutarPruebaSumatoriaMoviminetosReporteInventario(page, config, ingresar) {
    await ingresar(page, config);

    await page
        .locator('a')
        .filter({
            hasText: 'Reportes'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'INVENTARIOS'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);
    await entrarIframe(page, iframeTab(page));
    await page.waitForTimeout(1500);

    await page
        .locator('.dx-lookup-field-wrapper div')
        .filter({
            hasText: 'Seleccione un reporte'
        })
        .first()
        .click();

    await page
        .locator('div')
        .filter({
            hasText: 'Kardex'
        })
        .nth(11)
        .click();

    await page.locator('.dx-radio-value-container').nth(1).locator('.dx-radiobutton-icon').first().click();

    await page
        .locator('.dx-lookup-field-wrapper')
        .nth(1)
        .locator('div')
        .filter({
            hasText: '2025'
        })
        .first()
        .click();

    await page
        .locator('div')
        .filter({
            hasText: '2000'
        })
        .nth(9)
        .click();

    await page
        .locator('div')
        .filter({
            hasText: 'Generar'
        })
        .nth(18)
        .click();

    await page.waitForTimeout(4000);

    await escribir(page.locator('.dx-texteditor-input-container').nth(9).locator('.dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('.dx-texteditor-input-container').nth(6).locator('.dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);
    await page
        .locator('.dx-column-indicators')
        .nth(2)
        .locator('.dx-header-filter.dx-header-filter-empty')
        .first()
        .click();
    await page.locator('.dx-checkbox-icon').nth(28).click();
    await page.locator('.dx-checkbox-icon').nth(29).click();
    await page.waitForTimeout(3000);
    await page.locator('.dx-checkbox-icon').nth(30).click();
    await page.locator('.dx-checkbox-icon').nth(31).click();
    await page.waitForTimeout(3000);
    await page.locator('.dx-checkbox-icon').nth(33).click();

    await page
        .locator('div')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(12)
        .click();

    await page.locator('.dx-checkbox-container').nth(1).locator('.dx-checkbox-icon').first().click();
    await page.waitForTimeout(4000);
    await page.locator('.dx-checkbox-container').nth(1).locator('.dx-checkbox-icon').first().click();
    await page.waitForTimeout(4000);

    await page
        .locator('td')
        .filter({
            hasText: 'Fecha'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    let iPar = 1;
    let iImpar = 1;
    let acumuladorPar = 0;
    let acumuladorImpar = 0;
    // Verificar si el primer elemento par existe
    let selectorPar = page.locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"] td').nth(9);
    let condicionPar = await existe(selectorPar);
    //Ciclo para sumar los demás registros
    while (condicionPar) {
        let valorPar = await selectorPar.first().innerText();
        // Parsear el valor a número, eliminando caracteres no numéricos si es necesario
        let valorParseado = parseInt(valorPar, 10);
        if (!isNaN(valorParseado)) {
            acumuladorPar += valorParseado;
        }
        // Verificar si el siguiente elemento par existe
        selectorPar = page
            .locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"]')
            .nth(iPar)
            .locator('td')
            .nth(9);
        condicionPar = await existe(selectorPar);
        iPar++;
    }
    // Verificar si el primer elemento impar existe
    let selectorImpar = page.locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"] td').nth(9);
    let condicionImpar = await existe(selectorImpar);
    while (condicionImpar) {
        let valorImpar = await selectorImpar.first().innerText();
        // Parsear el valor a número
        let valorParseado = parseInt(valorImpar, 10);
        if (!isNaN(valorParseado)) {
            acumuladorImpar += valorParseado; // Sumar al acumulador
        }
        // Verificar si el siguiente elemento impar existe
        selectorImpar = page
            .locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"]')
            .nth(iImpar)
            .locator('td')
            .nth(9);
        condicionImpar = await existe(selectorImpar);
        iImpar++;
    }
    // Comparar la suma con el valor esperado de las entradas
    let totalEntradas = acumuladorPar + acumuladorImpar;

    await expect(totalEntradas.toString()).toEqual(
        await page.locator('.dx-datagrid-summary-item.dx-datagrid-text-content').nth(7).innerText()
    );

    //Para las salidas
    iPar = 1;
    iImpar = 1;
    acumuladorPar = 0;
    acumuladorImpar = 0;

    // Verificar si el primer elemento par existe
    selectorPar = page.locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"] td').nth(10);
    condicionPar = await existe(selectorPar);

    //Ciclo para sumar los demás registros
    while (condicionPar) {
        let valorPar = await selectorPar.first().innerText();
        // Parsear el valor a número, eliminando caracteres no numéricos si es necesario
        let valorParseado = parseInt(valorPar, 10);
        if (!isNaN(valorParseado)) {
            acumuladorPar += valorParseado;
        }
        // Verificar si el siguiente elemento par existe
        selectorPar = page
            .locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"]')
            .nth(iPar)
            .locator('td')
            .nth(10);
        condicionPar = await existe(selectorPar);
        iPar++;
    }
    // Verificar si el primer elemento impar existe
    selectorImpar = page.locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"] td').nth(10);
    condicionImpar = await existe(selectorImpar);
    while (condicionImpar) {
        let valorImpar = await selectorImpar.first().innerText();
        // Parsear el valor a número
        let valorParseado = parseInt(valorImpar, 10);
        if (!isNaN(valorParseado)) {
            acumuladorImpar += valorParseado; // Sumar al acumulador
        }
        // Verificar si el siguiente elemento impar existe
        selectorImpar = page
            .locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"]')
            .nth(iImpar)
            .locator('td')
            .nth(10);
        condicionImpar = await existe(selectorImpar);
        iImpar++;
    }
    // Comparar la suma con el valor esperado de las entradas
    let totalSalidas = acumuladorPar + acumuladorImpar;

    await expect(totalSalidas.toString()).toEqual(
        await page.locator('.dx-datagrid-summary-item.dx-datagrid-text-content').nth(8).innerText()
    );

    // Comparar el valor total con el valor mostrado en la página
    let valorSaldoFinal = '';
    if (iImpar > iPar) {
        valorSaldoFinal = await page
            .locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"]')
            .nth(iImpar - 2)
            .locator('td')
            .nth(11)
            .innerText();
    } else {
        valorSaldoFinal = await page
            .locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"]')
            .nth(iPar - 2)
            .locator('td')
            .nth(11)
            .innerText();
    }
    await page.waitForTimeout(5000);

    await expect(
        valorSaldoFinal,
        'El valor mostrado no concuerda con el valor de la sumatoria de los movimientos'
    ).toEqual((totalEntradas - totalSalidas).toString());

    await page.waitForTimeout(6000);
    await cerrarPestana(page);
    await abrirMaestros(page, 'PRODUCTOS');

    await escribir(page.locator('#gridProductos .dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridProductos td')
            .filter({
                hasText: CODIGO
            })
            .first(),
        'El producto no se encuentra en el grid de productos'
    ).toBeAttached();

    await page.locator('#gridProductos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').first().click();

    await page.waitForTimeout(3000);
    await page.locator('#gridProductosSaldos .dx-icon.dx-icon-refresh').first().click();
    await page.waitForTimeout(3000);

    await escribir(page.locator('#gridProductosSaldos .dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await expect(
        page
            .locator('#gridProductosSaldos td')
            .filter({
                hasText: CODIGO
            })
            .first(),
        'No se encontró la bodega para este producto'
    ).toBeAttached();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridProductosSaldos td')
            .filter({
                hasText: '1'
            })
            .nth(1),
        'No coinciden los valores'
    ).toHaveText((totalEntradas - totalSalidas).toString());

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba sumatoria moviminetos reporte Inventario - Test Happgi', async ({ page }) => {
        await ejecutarPruebaSumatoriaMoviminetosReporteInventario(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba sumatoria moviminetos reporte Inventario - MiHappgi', async ({ page }) => {
        await ejecutarPruebaSumatoriaMoviminetosReporteInventario(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
