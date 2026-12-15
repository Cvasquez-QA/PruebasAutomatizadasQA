// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testMatch: '**/*.js',
    projects: [
        { name: 'generales', testDir: './Pruebas/PW/GeneralesPW' },
        { name: 'inconsistencias', testDir: './Inconsistencias/InconsistenciasPW', testIgnore: '**/* - copia.js' },
        // Hgi360 Enterprise (Pruebas/PW/Hgi360EnterprisePW, migrado desde Pruebas/TestCafe/Hgi360Enterprise): un proyecto por aplicación
        { name: 'enterprise-administrativo', testDir: './Pruebas/PW/Hgi360EnterprisePW/AdministrativoWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-contable', testDir: './Pruebas/PW/Hgi360EnterprisePW/ContableWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-nomina', testDir: './Pruebas/PW/Hgi360EnterprisePW/NominaWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-ph', testDir: './Pruebas/PW/Hgi360EnterprisePW/PHWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-posgourmet', testDir: './Pruebas/PW/Hgi360EnterprisePW/PosGourmetWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-pos', testDir: './Pruebas/PW/Hgi360EnterprisePW/PosWebPW', testIgnore: '**/Grabar/**' },
        // Hgi360 Standard (test.hgi360.com, empresa 8901; Pruebas/PW/Hgi360StandardPW, migrado desde Pruebas/TestCafe/Hgi360Standard)
        { name: 'standard-administrativo', testDir: './Pruebas/PW/Hgi360StandardPW/Administrativo', testIgnore: '**/Grabar/**' },
        // 14-dic-2026: resto de módulos de HGI360 Standard 8901 (Gourmet y PH no existen en Standard)
        { name: 'standard-contable', testDir: './Pruebas/PW/Hgi360StandardPW/Contable', testIgnore: '**/Grabar/**' },
        { name: 'standard-nomina', testDir: './Pruebas/PW/Hgi360StandardPW/Nomina', testIgnore: '**/Grabar/**' },
        { name: 'standard-pos', testDir: './Pruebas/PW/Hgi360StandardPW/Pos', testIgnore: '**/Grabar/**' }
    ],
    timeout: 10 * 60 * 1000,
    expect: { timeout: 10000 },
    fullyParallel: false,
    workers: 1,
    retries: 0,
    reporter: [['list'], ['html', { outputFolder: 'Reportes/playwright', open: 'never' }]],
    outputDir: 'Reportes/playwright-resultados',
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
