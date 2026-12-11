import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * En TestCafe los enlaces de Ayuda abrían una ventana nueva y se cerraba con t.closeWindow().
 * Aquí se hace clic, se espera la ventana emergente (si el enlace abre en la misma pestaña se usa la página actual)
 * y se devuelve para validar y cerrarla.
 */
async function abrirEnlaceAyuda(page, enlace) {
    const contexto = (page.__real || page).context();
    const [nueva] = await Promise.all([
        contexto.waitForEvent('page', { timeout: 15000 }).catch(() => null),
        enlace.click()
    ]);
    if (nueva) await nueva.waitForLoadState('domcontentloaded').catch(() => {});
    return nueva;
}
async function cerrarVentanaAyuda(page, ventana) {
    if (ventana) await ventana.close();
    else await (page.__real || page).goBack().catch(() => {});
}

async function ejecutarPruebaRedireccionamientoCanalDeYoutube(page, config, ingresar) {
    await ingresar(page, config);
    await page.waitForTimeout(3000);

    await page
        .locator('#MenuPrincipal a')
        .filter({
            hasText: 'Ayuda'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    const ventana = await abrirEnlaceAyuda(page, page.locator('span').filter({ hasText: 'CANAL YOUTUBE' }).first());
    const destino = ventana || page.__real || page;

    await page.waitForTimeout(12000);

    await expect(
        destino.locator('#page-header [class^="yt-core-attributed-string yt-core-attributed-strin"]').first(),
        'No se dirigió al canal de youtube de Happgi'
    ).toBeAttached();
    await cerrarVentanaAyuda(page, ventana);

    await cerrarPestana(page);
    await cerrarSesion(page);
}
async function ejecutarPruebaConexionRemota(page, config, ingresar) {
    await ingresar(page, config);
    await page.waitForTimeout(3000);

    await page
        .locator('#MenuPrincipal a')
        .filter({
            hasText: 'Ayuda'
        })
        .first()
        .click();

    const ventana = await abrirEnlaceAyuda(
        page,
        page.locator('#LinkManualUsuarioApp2 span').filter({ hasText: 'SOPORTE REMOTO' }).first()
    );
    const destino = ventana || page.__real || page;

    await page.waitForTimeout(5000);

    await expect(
        destino
            .locator('h3')
            .filter({
                hasText: 'Términos y condiciones para la conexión remota'
            })
            .first(),
        'No se dirigió al Apartado de Soporte Remoto de Happgi'
    ).toBeAttached();
    await cerrarVentanaAyuda(page, ventana);

    await cerrarPestana(page);
    await cerrarSesion(page);
}
async function ejecutarPruebaDocumentacion(page, config, ingresar) {
    await ingresar(page, config);
    await page.waitForTimeout(3000);

    await page
        .locator('#MenuPrincipal a')
        .filter({
            hasText: 'Ayuda'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    const ventana = await abrirEnlaceAyuda(
        page,
        page.locator('#LinkManualUsuarioApp3 span').filter({ hasText: 'DOCUMENTACIÓN' }).first()
    );
    const destino = ventana || page.__real || page;

    await page.waitForTimeout(8000);

    await expect(
        destino
            .locator('main h1')
            .filter({
                hasText: 'Centro de ayuda Happgi'
            })
            .first(),
        'No se dirigió al Centro de ayuda Happgi'
    ).toBeAttached();
    await cerrarVentanaAyuda(page, ventana);

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Redireccionamiento canal de Youtube - Test Happgi', async ({ page }) => {
        await ejecutarPruebaRedireccionamientoCanalDeYoutube(page, testHappgiPosConfig, ingresarAplicacion);
    });

    test('Prueba Conexion Remota - Test Happgi', async ({ page }) => {
        await ejecutarPruebaConexionRemota(page, testHappgiPosConfig, ingresarAplicacion);
    });

    test('Prueba Documentacion - Test Happgi', async ({ page }) => {
        await ejecutarPruebaDocumentacion(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Redireccionamiento canal de Youtube - MiHappgi', async ({ page }) => {
        await ejecutarPruebaRedireccionamientoCanalDeYoutube(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });

    test('Prueba Conexion Remota - MiHappgi', async ({ page }) => {
        await ejecutarPruebaConexionRemota(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });

    test('Prueba Documentacion - MiHappgi', async ({ page }) => {
        await ejecutarPruebaDocumentacion(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
