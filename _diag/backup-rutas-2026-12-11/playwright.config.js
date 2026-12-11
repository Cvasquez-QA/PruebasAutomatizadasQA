// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testMatch: '**/*.js',
    projects: [
        { name: 'administrativo', testDir: './AdministrativoHgi360PW', testIgnore: '**/Grabar/**' },
        { name: 'generales', testDir: './GeneralesPW' },
        { name: 'inconsistencias', testDir: './Inconsistencias/InconsistenciasPW', testIgnore: '**/* - copia.js' },
        // Hgi360 Enterprise (migrado desde Hgi360Enterprise/TestCafe): un proyecto por aplicación
        { name: 'enterprise-administrativo', testDir: './Hgi360EnterprisePW/AdministrativoWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-contable', testDir: './Hgi360EnterprisePW/ContableWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-nomina', testDir: './Hgi360EnterprisePW/NominaWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-ph', testDir: './Hgi360EnterprisePW/PHWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-posgourmet', testDir: './Hgi360EnterprisePW/PosGourmetWebPW', testIgnore: '**/Grabar/**' },
        { name: 'enterprise-pos', testDir: './Hgi360EnterprisePW/PosWebPW', testIgnore: '**/Grabar/**' },
        // Hgi360 Standard (test.hgi360.com, empresa 8901; migrado desde Hgi360Standard/TestCafe)
        { name: 'standard-administrativo', testDir: './Hgi360StandardPW/Administrativo', testIgnore: '**/Grabar/**' }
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
