# Migración InconsistenciasPW: TestCafe → Playwright

## Rutas (desde `Inconsistencias/InconsistenciasPW/`)
- Helpers: `../../Funciones/HelpersHgi360PW.js` (antes HelpersHgi360Web.js)
- Documentos: `../../Funciones/HelpersDocumentos360PW.js`
- POS: `../../Funciones/HelpersPos360PW.js`
- Maestros: `../../Funciones/HelpersMaestros360PW.js`
- Menú maestros: `../../Funciones/MenuMaestros360PW.js`
- Legacy: usar `HelpersHgi360PW.js` (no Legacy)
- Parámetros: `../../ParametrosPruebas/ParametrosPruebas.js`
- Happgi: **NO hay HelpersHappgiPW**. Los fixtures Happgi → `test.describe.skip(...)` con comentario.

## Estructura
```js
import { test, expect } from '@playwright/test';
// imports helpers PW...

test.describe('Nombre fixture', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(config.pagina);
    });

    test('nombre', async ({ page }) => {
        // flujo
    });
});
```
- Quitar `afterEach` de `limpiarCacheChromeTestCafe` (no-op / innecesario).
- Dejar comentados los bloques de producción `hgiAdminConfig` como estaban.

## Conversiones API
| TestCafe | Playwright |
|----------|------------|
| `t` | `page` |
| `Selector('x')` | `page.locator('x')` |
| `.filterVisible()` | `.filter({ visible: true })` |
| `.withText('a')` | `.filter({ hasText: 'a' })` |
| `.withExactText('a')` | `.filter({ hasText: textoExacto('a') })` — importar `textoExacto` |
| `t.click(sel)` | `await sel.click()` o `await page.locator(...).click()` |
| `t.typeText(sel, v, {replace:true})` | `await escribir(sel, v)` — importar `escribir` |
| `t.wait(n)` | `await page.waitForTimeout(n)` |
| `t.pressKey('enter')` | `await page.keyboard.press('Enter')` |
| `t.pressKey('esc')` | `await page.keyboard.press('Escape')` |
| `t.pressKey('ctrl+a')` | `await page.keyboard.press('Control+A')` |
| `t.pressKey('tab')` | `await page.keyboard.press('Tab')` |
| `t.pressKey('backspace')` | `await page.keyboard.press('Backspace')` |
| `await t.expect(sel.visible).ok('m')` | `await expect(sel, 'm').toBeVisible()` |
| `await t.expect(sel.exists).ok('m')` | `await expect(sel, 'm').toBeAttached()` |
| `await t.expect(sel.exists).notOk('m')` | `await expect(sel, 'm').toHaveCount(0)` |
| `await t.expect(sel.value).eql(v, 'm')` | `await expect(sel, 'm').toHaveValue(v)` |
| `sel.with({timeout:N}).exists` | `existe(sel, N)` o `expect(...).toBeAttached({timeout:N})` — importar `existe` |
| `await sel.value` | `await sel.inputValue()` |
| `await sel.innerText` | `await sel.innerText()` |
| `ClientFunction(fn)()` | `await page.evaluate(fn)` |
| `t.switchToIframe(...)` | `page.frameLocator('iframe[id^="iframe_tab_"]').first()` |
| Cadenas `await t.click().typeText().wait()` | Una sentencia `await` por acción |

## Helpers
- Primer argumento siempre `page` (antes `t`).
- `import * as HelpersHgi360 from Legacy` → imports nombrados o `import * as HelpersHgi360 from '../../Funciones/HelpersHgi360PW.js'`.

## Referencias ya migradas (léelas)
- `Inconsistencias/InconsistenciasPW/INC01-Logeo360.js`
- `Inconsistencias/InconsistenciasPW/INC004-TxNueva.js`
- `Inconsistencias/InconsistenciasPW/INC012-ValorDetalleDocumentos.js`
- `Inconsistencias/InconsistenciasPW/INC031-CampoObservacionDocumento.js`
- Originales TestCafe en `_diag/InconsistenciasPW-backup/`

## Importante
- Conservar la lógica de negocio, comentarios y try/finally.
- No inventar selectores nuevos.
- Archivo debe poder parsearse con Playwright (sintaxis válida).
- Responder al final con la lista de archivos convertidos y si alguno quedó parcial.
