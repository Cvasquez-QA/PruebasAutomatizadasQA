import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirHerramientas,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const PERFIL_CODIGO = '0001';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERFILES');

    await escribir(page.locator('#gridPerfiles .dx-texteditor-input'), PERFIL_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridPerfiles td')
            .filter({
                hasText: PERFIL_CODIGO
            })
            .first(),
        'El perfil no existe'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridPerfiles');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Eliminar registros de perfiles Happgi Nómina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Eliminar Registros Perfiles', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Eliminar registros de perfiles Happgi Nómina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Eliminar Registros Perfiles', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
