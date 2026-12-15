// @ts-check
const path = require('path');
const { defineConfig } = require('@playwright/test');
const { aHeadless } = require('./headless-comun');

/**
 * Version headless de playwright.config.js (raiz). Mismos proyectos, tiempos y reportes; solo cambia que
 * Chrome corre sin ventana. Se usa desde los .bat de EjecutablesHeadless\Playwright con
 *   node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js
 */
const RAIZ = path.resolve(__dirname, '../..');
module.exports = defineConfig(aHeadless(require(path.join(RAIZ, 'playwright.config.js')), RAIZ));
