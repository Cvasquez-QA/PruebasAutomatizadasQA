import { Selector } from 'testcafe';
import { abrirHerramientas, cerrarSesion, ingresarAplicacion, cerrarPestana, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const ANO = '2023';
const MENSAJE_CODIGO_EXISTENTE = 'Ya existe un registro con el código ingresado.';

async function ejecutarPruebaValidaciNValoresA(t, config, ingresar) {
    await ingresar(t, config);
    await abrirHerramientas(t, 'PARAMETROS AÑO');
    await t
        .click('#gridParametrosAno .dx-icon.dx-icon-add')
        .typeText(Selector('#txtParametrosAno_Año').nth(1), ANO)
        .click(Selector('#BtnCargarParametrosAno div').withText('Cargar'))
        .wait(3000)
        if(await Selector('.swal2-content div').exists){
                let existeMensaje = await Selector('.swal2-content div').innerText
                if(existeMensaje == MENSAJE_CODIGO_EXISTENTE){
                        await t
        .wait(2000)
                        .click(Selector('button').withText('Aceptar').nth(1));
    await cerrarPestana(t);
    await abrirHerramientas(t, 'PARAMETROS AÑO');
    await t
        .typeText('#gridParametrosAno .dx-texteditor-input', ANO)
                        .wait(2000);
    await eliminarRegistroDesdeGrid(t, '#gridParametrosAno');
                        //Se ingresa al maestro de Herramientas
                        
    await cerrarPestana(t);
    await abrirHerramientas(t, 'PARAMETROS AÑO');
    await t
        .click('#gridParametrosAno .dx-icon.dx-icon-add')
                        .typeText(Selector('#txtParametrosAno_Año').nth(1), ANO)
                        .click(Selector('#BtnCargarParametrosAno div').withText('Cargar'))
                        .wait(3000)
                }
        }
       await t
        const admin = Selector('#txtParametrosAno_Adm .dx-texteditor-input');
        let valorCampo = await admin.value;
        valorCampo = valorCampo.replace(/\./g, ''); 
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');

        const contable = Selector('#txtParametrosAno_Con .dx-texteditor-input');
        valorCampo = await contable.value;
        valorCampo = valorCampo.replace(/\./g, ''); 
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');

        const salarioMinimo = Selector('#txtParametrosAno_SalaMini .dx-texteditor-input');
        valorCampo = await salarioMinimo.value;
        valorCampo = valorCampo.replace(/\./g, '').replace(',', '.'); 
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');

        const auxTrans = Selector('#txtParametrosAno_AuxTransporte .dx-texteditor-input');
        valorCampo = await auxTrans.value;
        valorCampo = valorCampo.replace(/\./g, '').replace(',', '.'); 
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');
       
        const valorUVT = Selector('#txtParametrosAno_ValorUVT .dx-texteditor-input');
        valorCampo = await valorUVT.value;
        valorCampo = valorCampo.replace(/\./g, '').replace(',', '.'); 
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');
     
       //'Tarifas de Seguridad Social'
        const pension = Selector('#txtParametrosAno_Pension .dx-texteditor-input');
        valorCampo = await pension.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');

        const salud = Selector('#txtParametrosAno_Salud .dx-texteditor-input');
         valorCampo = await salud.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');

        const ccf = Selector('#txtParametrosAno_Ccf .dx-texteditor-input');     
         valorCampo = await ccf.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');

        const ibcf = Selector('#txtParametrosAno_Ibcf .dx-texteditor-input');
         valorCampo = await ibcf.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');

        const sena = Selector('#txtParametrosAno_Sena .dx-texteditor-input');
         valorCampo = await sena.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');
        //Deben estar en 0
        const esap = Selector('#txtParametrosAno_Esap .dx-texteditor-input');
         valorCampo = await esap.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t .expect(Number(valorCampo)).eql(0, 'El valor es menor o igual a 0');
        //Deben estar en 0
        const minEdu = Selector('#txtParametrosAno_MinEdu .dx-texteditor-input');
         valorCampo = await minEdu.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t .expect(Number(valorCampo)).eql(0, 'El valor es menor o igual a 0');
//Empleados
        const pensionE = Selector('#txtParametrosAno_PensionE .dx-texteditor-input');
         valorCampo = await pensionE.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0');

        const saludE = Selector('#txtParametrosAno_SaludE .dx-texteditor-input');
         valorCampo = await saludE.value;
        valorCampo = valorCampo.replace('%', '').replace(',', '.');
        valorCampo = parseFloat(valorCampo);
        await t
        .expect(Number(valorCampo)).gt(0, 'El valor es menor o igual a 0')
        /*
        .switchToMainWindow()
        
}

fixture `Prueba ParametrosAño - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba validación valores año por defecto - Test Happgi', async t => {
    await ejecutarPruebaValidaciNValoresA(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba ParametrosAño - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba validación valores año por defecto - MiHappgi', async t => {
    await ejecutarPruebaValidaciNValoresA(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
