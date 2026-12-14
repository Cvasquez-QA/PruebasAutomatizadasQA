import { Selector } from 'testcafe';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { abrirOpcionContable360, sinErrorContable360 } from '../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Recepción DIAN > Documentos Electrónicos > Adquiriente. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Gestionar: valida los 3 pasos (Carga de Datos, Asignación Modelo Contable, Generación Documentos Contables) y que
 * la grilla de documentos recibidos tenga filas. Consultar Gestionados: consulta el mes actual sin error.
 * No se contabiliza ni se marca nada como gestionado.
 */
async function probar(t) {
    await abrirOpcionContable360(t, 'Recepción DIAN', 'Adquiriente');
    for (const paso of ['#rd_adquiriente_step1_title', '#rd_adquiriente_step2_title', '#rd_adquiriente_step3_title']) {
        await t.expect(Selector(paso).with({ timeout: 20000 }).visible).ok(`No se ve el paso ${paso}`);
    }
    await t
        .expect(Selector('#gridRecepcionDIAN tr.dx-data-row').with({ timeout: 20000 }).exists).ok('No hay documentos recibidos')
        .click('#id_tab_recepcion_consultar_link')
        .expect(Selector('#Date_Inicial_RecepcionDIAN').with({ timeout: 10000 }).visible).ok('No abrió Consultar Gestionados')
        .click('#btnConsultarPorFechasRecepcionDIAN_btn')
        .wait(3000);
    await sinErrorContable360(t, 'Consultar Gestionados');
    await t.expect(Selector('#gridConsultaRecepcionDIAN').visible).ok();
    await cerrarPestana360(t);
}

fixture `Prueba ADQUIRIENTE - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba ADQUIRIENTE Test Hgi360 contable - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await probar(t);
    await cerrarSesion360(t);
});
