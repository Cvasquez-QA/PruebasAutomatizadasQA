import { Selector } from 'testcafe';
import { abrirMovimientos360, cerrarPestana360, cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { sinErrorContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Utilidades > Certificados. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Solo consulta: Tercero y Cuenta(s) en Todos, Consultar, valida que la lista traiga filas y que el buscador
 * filtre por la cuenta 11050501. No se usa Eliminar (borra certificados).
 */
const CUENTA = '11050501';
const filas = Selector('#PnlGestionCertificados tr.dx-data-row').filterVisible();

async function probar(t) {
    await abrirMovimientos360(t, 'Certificados');
    await t
        .expect(Selector('#BtnConsultarCertificadosCon').with({ timeout: 20000 }).visible).ok('No cargó Certificados')
        .click('#BtnConsultarCertificadosCon')
        .expect(filas.with({ timeout: 20000 }).exists).ok('Certificados no trajo filas');
    await sinErrorContable360(t, 'Consulta de certificados');

    await t
        .typeText(Selector('#PnlGestionCertificados .dx-datagrid-search-panel input').filterVisible(), CUENTA, { replace: true })
        .wait(1500)
        .expect(filas.nth(0).innerText).contains(CUENTA, `El buscador no encontró la cuenta ${CUENTA}`);
    await cerrarPestana360(t);
}

fixture `Prueba CERTIFICADOS - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba CERTIFICADOS Test Hgi360 contable - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await probar(t);
    await cerrarSesion360(t);
});
