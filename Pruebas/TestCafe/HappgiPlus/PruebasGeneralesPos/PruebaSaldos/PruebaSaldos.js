import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '01';

async function ejecutarPruebaSumatoriaMoviminetosReporteInventario(t, config, ingresar) {
    await ingresar(t, config);
    await t 
.click(Selector('a').withText('Reportes'))
        .click(Selector('span').withText('INVENTARIOS'))
        .wait(1500)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
        .click(Selector('.dx-lookup-field-wrapper div').withText('Seleccione un reporte'))
        .click(Selector('div').withText('Kardex').nth(11))
        .click(Selector('.dx-radio-value-container').nth(1).find('.dx-radiobutton-icon'))
        .click(Selector('.dx-lookup-field-wrapper').nth(1).find('div').withText('2025'))
        .click(Selector('div').withText('2000').nth(9))
        .click(Selector('div').withText('Generar').nth(18))
        .wait(4000)
        .typeText((Selector('.dx-texteditor-input-container').nth(9).find('.dx-texteditor-input')),CODIGO)
        .typeText((Selector('.dx-texteditor-input-container').nth(6).find('.dx-texteditor-input')),CODIGO)
    .wait(3000)
        .click(Selector('.dx-column-indicators').nth(2).find('.dx-header-filter.dx-header-filter-empty'))
        .click(Selector('.dx-checkbox-icon').nth(28))
        .click(Selector('.dx-checkbox-icon').nth(29))
    .wait(3000)
        .click(Selector('.dx-checkbox-icon').nth(30))
        .click(Selector('.dx-checkbox-icon').nth(31))
    .wait(3000)
        .click(Selector('.dx-checkbox-icon').nth(33))
        .click(Selector('div').withText('Aceptar').nth(12))
        .click(Selector('.dx-checkbox-container').nth(1).find('.dx-checkbox-icon'))
        .wait(4000)
        //.click('#2350013_GridReportes .dx-checkbox-icon')
        .click(Selector('.dx-checkbox-container').nth(1).find('.dx-checkbox-icon'))
        .wait(4000)
        .click(Selector('td').withText('Fecha'))
        .wait(4000)
let iPar = 1;
let iImpar = 1;
let acumuladorPar = 0;
let acumuladorImpar = 0;
// Verificar si el primer elemento par existe
let selectorPar = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"] td').nth(9);
let condicionPar = await selectorPar.exists;
//Ciclo para sumar los demás registros
while (condicionPar) {
    let valorPar = await selectorPar.innerText;
    // Parsear el valor a número, eliminando caracteres no numéricos si es necesario
    let valorParseado = parseInt(valorPar, 10);
    if (!isNaN(valorParseado)) {
        acumuladorPar += valorParseado;
    }
    // Verificar si el siguiente elemento par existe
    selectorPar = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"]').nth(iPar).find('td').nth(9);
    condicionPar = await selectorPar.exists;
    iPar++;
}
// Verificar si el primer elemento impar existe
let selectorImpar = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"] td').nth(9);
let condicionImpar = await selectorImpar.exists;
while (condicionImpar) {
    let valorImpar = await selectorImpar.innerText;
    // Parsear el valor a número
    let valorParseado = parseInt(valorImpar, 10);
    if (!isNaN(valorParseado)) {
        acumuladorImpar += valorParseado; // Sumar al acumulador
    }
    // Verificar si el siguiente elemento impar existe
    selectorImpar = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"]').nth(iImpar).find('td').nth(9);
    condicionImpar = await selectorImpar.exists;
    iImpar++;
}
// Comparar la suma con el valor esperado de las entradas
let totalEntradas = acumuladorPar + acumuladorImpar;
await t.expect((totalEntradas).toString()).eql(await (Selector('.dx-datagrid-summary-item.dx-datagrid-text-content').nth(7)).innerText);

//Para las salidas
 iPar = 1;
 iImpar = 1;
 acumuladorPar = 0;
 acumuladorImpar = 0;

// Verificar si el primer elemento par existe
 selectorPar = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"] td').nth(10);
 condicionPar = await selectorPar.exists;

//Ciclo para sumar los demás registros
while (condicionPar) {
   let  valorPar = await selectorPar.innerText;
    // Parsear el valor a número, eliminando caracteres no numéricos si es necesario
    let valorParseado = parseInt(valorPar, 10);
    if (!isNaN(valorParseado)) {
        acumuladorPar += valorParseado;
    }
    // Verificar si el siguiente elemento par existe
    selectorPar = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"]').nth(iPar).find('td').nth(10);
    condicionPar = await selectorPar.exists;
    iPar++;
}
// Verificar si el primer elemento impar existe
 selectorImpar = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"] td').nth(10);
 condicionImpar = await selectorImpar.exists;
while (condicionImpar) {
    let valorImpar = await selectorImpar.innerText;
    // Parsear el valor a número
    let valorParseado = parseInt(valorImpar, 10);
    if (!isNaN(valorParseado)) {
        acumuladorImpar += valorParseado; // Sumar al acumulador
    }
    // Verificar si el siguiente elemento impar existe
    selectorImpar = Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"]').nth(iImpar).find('td').nth(10);
    condicionImpar = await selectorImpar.exists;
    iImpar++;
}
// Comparar la suma con el valor esperado de las entradas
let totalSalidas = acumuladorPar + acumuladorImpar;
await t.expect((totalSalidas).toString()).eql(await (Selector('.dx-datagrid-summary-item.dx-datagrid-text-content').nth(8)).innerText);

// Comparar el valor total con el valor mostrado en la página
let valorSaldoFinal =''
if(iImpar>iPar){
    valorSaldoFinal = await (Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"]').nth(iImpar-2).find('td').nth(11)).innerText;
}else{
    valorSaldoFinal = await (Selector('[class^="dx-row dx-data-row dx-row-lines dx-column-lines pa"]').nth(iPar-2).find('td').nth(11)).innerText;
}
await t
.wait(5000)
.expect(valorSaldoFinal).eql((totalEntradas-totalSalidas).toString(), 'El valor mostrado no concuerda con el valor de la sumatoria de los movimientos')
        .wait(6000);
    await cerrarPestana(t);
    await abrirMaestros(t, 'PRODUCTOS');
    await t
        .typeText('#gridProductos .dx-texteditor-input', CODIGO)
        .wait(3000)
        .expect((Selector('#gridProductos td').withText(CODIGO)).exists).ok('El producto no se encuentra en el grid de productos')
        .click('#gridProductos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .wait(3000)
        .click('#gridProductosSaldos .dx-icon.dx-icon-refresh')
        .wait(3000)
        .typeText('#gridProductosSaldos .dx-texteditor-input', CODIGO)
        .expect((Selector('#gridProductosSaldos td').withText(CODIGO)).exists).ok('No se encontró la bodega para este producto')
        .wait(3000)
        .expect(Selector('#gridProductosSaldos td').withText('1').nth(1).innerText).eql((totalEntradas-totalSalidas).toString(),'No coinciden los valores');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba sumatoria moviminetos reporte Inventario - Test Happgi', async t => {
    await ejecutarPruebaSumatoriaMoviminetosReporteInventario(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba sumatoria moviminetos reporte Inventario - MiHappgi', async t => {
    await ejecutarPruebaSumatoriaMoviminetosReporteInventario(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
