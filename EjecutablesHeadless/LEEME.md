# EjecutablesHeadless

Copias de los `.bat` de `Ejecutables\` que corren **sin abrir la ventana del navegador** (headless).
Los `.bat` originales de `Ejecutables\` no se modificaron.

- Misma estructura de carpetas que `Ejecutables\` (Playwright\<producto>, TestCafe\<producto>, scripts\).
- Se ejecutan igual (doble clic o con los mismos argumentos). El título de la ventana de consola dice `[HEADLESS]`.
- Los reportes quedan en las **mismas rutas** de `Reportes\` que los originales.

## Qué cambia

| Motor | Original | Headless |
|------|------|------|
| Playwright HGI360 (Enterprise, Standard, INC, Generales) | `playwright.config.js` (raíz), `headless: false` | `--config=EjecutablesHeadless/Playwright/playwright.headless.config.js` |
| Playwright HappgiPlus / HappgiLite | `Ejecutables/Playwright/HappgiPlus/playwright.happgi.config.js` | `EjecutablesHeadless/Playwright/playwright.happgi.headless.config.js` |
| TestCafe | `testcafe chrome ...` | `testcafe "chrome:headless --window-size=1920,1080" ...` |

Las configs headless **leen la config original** y solo cambian `headless: true` y la ventana a 1920x1080
(en headless no existe `--start-maximized`). Si se agrega un proyecto a la config original, la headless lo toma sola.

`scripts\run-inc-grupos.js` es una copia que lanza `chrome:headless` (lo usa `TestCafe\Otros\Ejecutar-InconsistenciasHgi-PorGrupos.bat`).

## Mantenimiento

Si se cambia un `.bat` de `Ejecutables\`, hay que repetir el cambio aquí (o volver a generar la copia
reemplazando `testcafe chrome` por `testcafe "chrome:headless --window-size=1920,1080"` y agregando
`--config=EjecutablesHeadless/Playwright/playwright.headless.config.js` a cada `playwright test`).
