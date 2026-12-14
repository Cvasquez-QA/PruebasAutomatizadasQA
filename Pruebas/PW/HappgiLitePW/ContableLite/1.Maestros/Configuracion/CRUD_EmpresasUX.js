import {
    test,
    expect,
    ingresarAplicacion,
    abrirMaestros,
    cerrarSesion,
    cerrarPestana,
    ingresarAplicacionMiHappgi
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const IDENTIFICACION = '811021438';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'EMPRESAS');
    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridEmpresas td')
            .filter({
                hasText: IDENTIFICACION
            })
            .first()
    ).toBeAttached();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Empresas - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Empresas Consulta testHappgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Empresas - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Empresas Consulta testHappgi - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
