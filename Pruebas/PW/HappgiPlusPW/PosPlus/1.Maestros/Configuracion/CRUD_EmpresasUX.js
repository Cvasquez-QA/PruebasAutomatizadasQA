import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaEmpresasConsultaTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Empresas Consulta testHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaEmpresasConsultaTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Empresas Consulta testHappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaEmpresasConsultaTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
