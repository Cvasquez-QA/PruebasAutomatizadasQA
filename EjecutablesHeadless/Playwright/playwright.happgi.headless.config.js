// @ts-check
const path = require('path');
const { defineConfig } = require('@playwright/test');
const { aHeadless } = require('./headless-comun');

/**
 * Version headless de Ejecutables/Playwright/HappgiPlus/playwright.happgi.config.js (proyectos happgi-* y
 * happgilite-*). Mismos proyectos, tiempos y reportes; solo cambia que Chrome corre sin ventana.
 */
const RAIZ = path.resolve(__dirname, '../..');
const ORIGINAL_DIR = path.join(RAIZ, 'Ejecutables', 'Playwright', 'HappgiPlus');
module.exports = defineConfig(aHeadless(require(path.join(ORIGINAL_DIR, 'playwright.happgi.config.js')), ORIGINAL_DIR));
