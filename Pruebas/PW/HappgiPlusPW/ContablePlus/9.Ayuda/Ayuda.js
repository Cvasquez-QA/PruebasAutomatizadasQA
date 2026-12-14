import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Menú Ayuda de Happgi Plus. Revisado en vivo el 14-dic-2026 (empresa 8902; portada a Contable el 14-dic-2026, AutContable): Canal YouTube, Soporte Remoto y
 * Documentación son enlaces externos (target _blank). Valida que existan y apunten a la dirección correcta.
 */
// Opciones del menú Ayuda y su destino (se abren en otra pestaña del navegador; no se visitan)
const ENLACES = [
    ['Canal YouTube', 'https://www.youtube.com/channel/UCeHqR2JPESYPk_zCy2EmlGw'],
    ['Soporte Remoto', 'https://www.happgi.com/conexion-remota/'],
    ['Documentación', 'https://ayuda.happgi.com/']
];

test.describe('Ayuda Contable - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
    });

    test('Ayuda enlaces - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiContableConfig);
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
