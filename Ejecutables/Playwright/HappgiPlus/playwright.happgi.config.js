// @ts-check
const path = require('path');
const { defineConfig } = require('@playwright/test');

/**
 * Config Playwright de HappgiPlus y HappgiLite (test.happgi.com). Se usa desde los .bat de esta carpeta con
 *   node_modules\.bin\playwright test --config=Ejecutables/Playwright/HappgiPlus/playwright.happgi.config.js
 * Mismos tiempos y opciones de navegador que playwright.config.js de la raíz; los reportes quedan en la misma
 * carpeta Reportes/playwright para que los .bat los copien igual que en Hgi360 Enterprise.
 */
const RAIZ = path.resolve(__dirname, '../../..');

module.exports = defineConfig({
    testMatch: '**/*.js',
    projects: [
        { name: 'happgi-contable', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiPlusPW/ContablePlus'), testIgnore: '**/_uploads_/**' },
        // Pruebas/PW/HappgiPlusPW (migrado desde Pruebas/TestCafe/HappgiPlus)
        { name: 'happgi-administrativo', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiPlusPW/AdministrativoPlus'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] },
        { name: 'happgi-nomina', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiPlusPW/NominaPlus'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] },
        { name: 'happgi-pos', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiPlusPW/PosPlus'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] },
        { name: 'happgi-generales', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiPlusPW/PruebasGenerales'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] },
        { name: 'happgi-generales-pos', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiPlusPW/PruebasGeneralesPos'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] },
        // Pruebas/PW/HappgiLitePW (copia de HappgiPlusPW para HappgiLite, empresa 8901). Sin POS: no hay testHappgiLitePosConfig
        { name: 'happgilite-administrativo', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiLitePW/AdministrativoLite'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] },
        { name: 'happgilite-contable', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiLitePW/ContableLite'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] },
        { name: 'happgilite-nomina', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiLitePW/NominaLite'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] },
        { name: 'happgilite-generales', testDir: path.join(RAIZ, 'Pruebas/PW/HappgiLitePW/PruebasGenerales'), testIgnore: ['**/_uploads_/**', '**/HelpersNomina.js'] }
    ],
    timeout: 10 * 60 * 1000,
    expect: { timeout: 10000 },
    fullyParallel: false,
    workers: 1,
    retries: 0,
    reporter: [['list'], ['html', { outputFolder: path.join(RAIZ, 'Reportes/playwright'), open: 'never' }]],
    outputDir: path.join(RAIZ, 'Reportes/playwright-resultados'),
    use: {
        channel: 'chrome',
        headless: false,
        viewport: null,
        launchOptions: { args: ['--start-maximized'] },
        actionTimeout: 15000,
        navigationTimeout: 60000,
        ignoreHTTPSErrors: true,
        acceptDownloads: true,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure'
    }
});
