// @ts-check
const path = require('path');

/**
 * Toma una config Playwright existente (sin modificarla) y devuelve una copia en modo headless:
 * - headless: true (no abre ventana de Chrome)
 * - viewport fijo 1920x1080 (en headless no existe "--start-maximized")
 * - rutas relativas (testDir, outputDir, reportes) resueltas contra la carpeta de la config original,
 *   para que sigan apuntando a Pruebas/ y Reportes/ de la raiz aunque esta config viva en EjecutablesHeadless.
 */
function aHeadless(base, baseDir) {
    const abs = (p) => (p && !path.isAbsolute(p) ? path.resolve(baseDir, p) : p);
    const reporter = Array.isArray(base.reporter)
        ? base.reporter.map((r) => (Array.isArray(r) && r[1] && r[1].outputFolder
            ? [r[0], { ...r[1], outputFolder: abs(r[1].outputFolder) }]
            : r))
        : base.reporter;
    const use = { ...(base.use || {}) };
    use.headless = true;
    use.viewport = { width: 1920, height: 1080 };
    if (use.launchOptions && Array.isArray(use.launchOptions.args)) {
        use.launchOptions = {
            ...use.launchOptions,
            args: use.launchOptions.args.filter((a) => a !== '--start-maximized').concat('--window-size=1920,1080')
        };
    }
    return {
        ...base,
        testDir: abs(base.testDir),
        outputDir: abs(base.outputDir),
        reporter,
        use,
        projects: (base.projects || []).map((p) => ({
            ...p,
            testDir: abs(p.testDir),
            outputDir: abs(p.outputDir),
            use: p.use ? { ...p.use, headless: true } : p.use
        }))
    };
}

module.exports = { aHeadless };
