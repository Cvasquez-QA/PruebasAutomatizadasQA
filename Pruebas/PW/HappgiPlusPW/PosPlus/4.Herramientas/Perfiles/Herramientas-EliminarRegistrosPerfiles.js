import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    abrirHerramientas,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = '0001';

async function ejecutarPruebaHerramientasEliminarRegistros(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERFILES');

    await escribir(page.locator('#gridPerfiles .dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridPerfiles td')
            .filter({
                hasText: CODIGO
            })
            .first(),
        'El perfil no existe'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridPerfiles');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Herramientas - Eliminar Registros - Test Happgi', async ({ page }) => {
        await ejecutarPruebaHerramientasEliminarRegistros(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Herramientas - Eliminar Registros - MiHappgi', async ({ page }) => {
        await ejecutarPruebaHerramientasEliminarRegistros(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
