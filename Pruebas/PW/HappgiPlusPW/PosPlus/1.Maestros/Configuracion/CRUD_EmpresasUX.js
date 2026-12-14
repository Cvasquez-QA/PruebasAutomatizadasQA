import {
    test,
    expect,
    ingresarAplicacion,
    abrirMaestros,
    cerrarSesion,
    cerrarPestana,
    ingresarAplicacionMiHappgi
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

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

test.describe('Prueba Empresas - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Empresas Consulta testHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiPosConfig, ingresarAplicacion);
    });

    // fixture `Prueba Empresas - MiHappgi`
    //     .page(miHappgiPosConfig.pagina);

    // test('Prueba Empresas Consulta testHappgi - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    // });
});
