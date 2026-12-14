import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Menú Ayuda de Happgi Lite. Revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026: Canal YouTube, Soporte Remoto y
 * Documentación son enlaces externos (target _blank). Valida que existan y apunten a la dirección correcta.
 */
// Opciones del menú Ayuda y su destino (se abren en otra pestaña del navegador; no se visitan)
const ENLACES = [
    ['Canal YouTube', 'https://www.youtube.com/channel/UCeHqR2JPESYPk_zCy2EmlGw'],
    ['Soporte Remoto', 'https://www.happgi.com/conexion-remota/'],
    ['Documentación', 'https://ayuda.happgi.com/']
];

test.describe('Ayuda Contable - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Ayuda enlaces - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await page.locator('#MenuPrincipal a.dropdown-toggle').filter({ hasText: 'Ayuda' }).first().click();
        for (const [opcion, url] of ENLACES) {
            const enlace = page.locator('#MenuPrincipal a.dropdown-item').filter({ hasText: opcion }).first();
            await expect(enlace, `No existe ${opcion} en Ayuda`).toBeAttached();
            await expect(enlace, `${opcion} no apunta a ${url}`).toHaveAttribute('href', url);
            await expect(enlace).toHaveAttribute('target', '_blank');
        }
        await cerrarSesion(page);
    });
});
