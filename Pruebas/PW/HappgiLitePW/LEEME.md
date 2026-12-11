# HappgiLitePW (Playwright)

Copia de `HappgiPlusPW` adaptada a HappgiLite (test.happgi.com, **empresa 8901**). `HappgiPlusPW` no se modificó.

## Qué se copió (138 archivos .js + 20 .xls de `_uploads_`)
| HappgiPlusPW | HappgiLitePW | Config usada |
|---|---|---|
| AdministrativoPlus (50) | AdministrativoLite | testHappgiLiteAdminConfig |
| ContablePlus (48) | ContableLite | testHappgiLiteAdminConfig (igual que en Plus, que usa la de Admin) |
| NominaPlus (31) | NominaLite | testHappgiLiteNominaConfig |
| PruebasGenerales (9) | PruebasGenerales | testHappgiLiteAdminConfig / testHappgiLiteNominaConfig |

## Qué se dejó fuera
- `PosPlus` y `PruebasGeneralesPos`: en `ParametrosPruebas.js` no existe `testHappgiLitePosConfig`
  (Lite solo tiene Admin, Contable y Nómina), así que se asumió que Lite no tiene POS.

## Ajustes en la copia
- `testHappgiAdminConfig` -> `testHappgiLiteAdminConfig`, `testHappgiNominaConfig` -> `testHappgiLiteNominaConfig`.
- Títulos: "Test Happgi" -> "Test HappgiLite" y "Test Happgi 8902" -> "Test HappgiLite 8901".
- ContableLite: los imports de `Funciones/` y `ParametrosPruebas/` tenían un nivel de más (venían de
  `Ejecutables/Playwright/HappgiPlus/HappgiPlus-ContablePW`); se corrigieron en la copia.
- Comentarios que dicen "Happgi Plus" o "empresa 8902" se dejaron tal cual: describen lo revisado en Plus.

## Cómo ejecutar (desde la raíz del repo)
`npx playwright test --config=Ejecutables/Playwright/HappgiPlus/playwright.happgi.config.js --project=happgilite-administrativo`
(también `happgilite-contable`, `happgilite-nomina`, `happgilite-generales`).

## Verificado / sin verificar
- Verificado: `--list` carga todo sin errores (Admin 59 pruebas/50 archivos, Contable 55/48, Nómina 76/30, Generales 10/9).
- Sin verificar contra test.happgi.com empresa 8901: que existan los mismos menús, la transacción 01FE, el tercero
  1000099598 y el producto 010203 (fijos en `Funciones/HelpersHappgiPW.js`), ni las opciones de Parámetros.
