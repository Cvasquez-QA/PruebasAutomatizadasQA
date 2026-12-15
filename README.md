# Pruebas automatizadas QA (HGI360)

Pruebas de TestCafe y Playwright contra ambientes de prueba (`test.hgi360.com`).  
No ejecutar contra producción.

## Requisitos

- **Node.js 18 o superior** ([nodejs.org](https://nodejs.org/))
- **Google Chrome** instalado
- Acceso a la red hacia `test.hgi360.com`
- Credenciales en `ParametrosPruebas/ParametrosPruebas.js` (no compartir fuera del equipo)

## Primera vez después de clonar

Desde la carpeta `PruebasAutomatizadasQA`:

```powershell
npm install
```

Eso instala dependencias (`@playwright/test`, `testcafe`, etc.) y descarga Chrome para Playwright (`postinstall`).

Si `postinstall` falla o el navegador no abre, ejecuta a mano:

```powershell
npx playwright install chrome
```

**No** subas ni copies `node_modules`. Cada máquina debe generar el suyo con `npm install`.

## Ejecutar Playwright

```powershell
# Una prueba de inconsistencias (ejemplo)
npm run pw:inc -- INC123-MixtoTerceroSucursalCausacion.js

# O con la ruta completa
npx playwright test Inconsistencias/InconsistenciasPW/INC123-MixtoTerceroSucursalCausacion.js --project=inconsistencias

# Proyecto GeneralesPW
npm run pw:generales

# Ver reporte HTML de la última corrida
npm run pw:reporte
```

Proyectos definidos en `playwright.config.js`: `generales`, `inconsistencias`, `enterprise-*` (administrativo, contable, nomina, ph, posgourmet, pos) y `standard-*` (administrativo, contable, nomina, pos). HappgiPlus y Happgi Lite usan `Ejecutables/Playwright/HappgiPlus/playwright.happgi.config.js` (`happgi-*`, `happgilite-*`).

## Ejecutar TestCafe

Usa el binario local del proyecto (no un TestCafe global):

```powershell
npm run tc -- chrome "Inconsistencias/InconsistenciasWeb/INC123-MixtoTerceroSucursalCausacion.js"

# O por partes con los .bat
.\Ejecutables\TestCafe\Hgi360Enterprise\Ejecutar-AdministrativoHgi360Web-PorPartes.bat
```

## Estructura útil

| Ruta | Contenido |
|------|-----------|
| `Pruebas/PW/` | Pruebas Playwright (Enterprise, Standard, Generales) |
| `Inconsistencias/InconsistenciasPW/` | INC en Playwright |
| `Inconsistencias/InconsistenciasWeb/` | INC en TestCafe (Web) |
| `Funciones/` | Helpers compartidos |
| `ParametrosPruebas/` | Ambientes y usuarios de prueba |
| `Ejecutables/` | `.bat` para corridas por partes |
| `EjecutablesHeadless/` | Los mismos `.bat`, sin abrir el navegador |
| `Reportes/` | Salidas locales (ignoradas por git) |

## Ejecutables (.bat)

Todos se pueden ejecutar con doble clic: cada uno se ubica solo en la raíz del proyecto. Las carpetas que no existan se marcan como `[OMITIDA]` y no cuentan como fallo.

| Carpeta | Producto | Bats |
|------|------|------|
| `Ejecutables/Playwright/Hgi360Enterprise/` | HGI360 Enterprise (8902) | `Hgi360Enterpise-{Administrativo,Contable,Nomina,PH,PosGourmet,Pos}PW.bat` |
| `Ejecutables/Playwright/Hgi360Standard/` | HGI360 Standard (8901) | `Hgi360Standard-{Administrativo,Contable,Nomina,Pos}PW.bat` |
| `Ejecutables/Playwright/HappgiPlus/` | Happgi Plus (8902) | `HappgiPlus-{Administrativo,Contable,Nomina,Pos}PW.bat` |
| `Ejecutables/Playwright/HappgiLite/` | Happgi Lite (8901) | `HappgiLite-{Administrativo,Contable,Nomina,Generales}PW.bat` |
| `Ejecutables/Playwright/Inconsistencias-Generales/` | INC y Generales HGI360 (test.hgi360.com) | `InconsistenciasPW.bat` (12 grupos, o `InconsistenciasPW.bat 3`), `InconsistenciasPW-Lista.bat` (INC puntuales o lista.txt), `GeneralesPW.bat` |
| `Ejecutables/TestCafe/Hgi360Enterprise/` | HGI360 Enterprise (8902) | `Ejecutar-{Administrativo,Contable,Nomina,PH,PosGourmet,Pos}Hgi360Web-PorPartes.bat` |
| `Ejecutables/TestCafe/Hgi360Standard/` | HGI360 Standard (8901) | `Ejecutar-{Administrativo,Contable,Nomina,Pos}Hgi360Standard-PorPartes.bat` |
| `Ejecutables/TestCafe/HappgiPlus/` | Happgi Plus | `Ejecutar-*Happgi*-PorPartes.bat` |
| `Ejecutables/TestCafe/HappgiLite/` | Happgi Lite | `Ejecutar-*HappgiLite-PorPartes.bat` |
| `Ejecutables/TestCafe/Hgi360Legacy/` | HGI360 versión anterior | `Ejecutar-*Hgi360Legacy-PorPartes.bat` |
| `Ejecutables/TestCafe/Inconsistencias-Generales/`, `Otros/` | INC y corridas puntuales | varios |

Los reportes quedan en la raíz, en `Reportes/<Producto>/<Módulo>/<parte>/<fecha>/` (PW: `Reportes/Hgi360PW`, `Reportes/Hgi360StandardPW`; TC: `Reportes/Hgi360`, `Reportes/Hgi360Standard`).

## Ejecutables headless (sin abrir el navegador)

`EjecutablesHeadless/` tiene una copia de todos los `.bat` de `Ejecutables/`, con la misma estructura de carpetas, que corren Chrome **sin ventana**. Se usan igual (doble clic, mismos argumentos) y dejan los reportes en las mismas rutas de `Reportes/`.

- Playwright: `--config=EjecutablesHeadless/Playwright/playwright.headless.config.js` (HGI360) o `playwright.happgi.headless.config.js` (Happgi Plus/Lite). Estas configs leen la original y solo cambian `headless: true` y la ventana a 1920x1080.
- TestCafe: navegador `"chrome:headless --window-size=1920,1080"` en vez de `chrome`.

Ejemplo: `.\EjecutablesHeadless\Playwright\Hgi360Enterprise\Hgi360Enterpise-AdministrativoPW.bat`. Detalle en `EjecutablesHeadless/LEEME.md`. Si se cambia un `.bat` de `Ejecutables/`, hay que repetir el cambio en su copia headless.

## Problemas frecuentes

### `Cannot find module '@playwright/test'`

No corriste `npm install` en esta máquina, o `npx` usó un Playwright de caché global. Solución:

```powershell
cd PruebasAutomatizadasQA
npm install
npx playwright test --version
```

### `Need to install the following packages: playwright@…`

Estás invocando Playwright fuera del proyecto. Trabaja siempre dentro de `PruebasAutomatizadasQA` y usa `npx playwright` / `npm run pw` después del `npm install`.

### Chrome no abre / canal `chrome`

Instala Google Chrome en el sistema. La config usa `channel: 'chrome'`.

## Qué versionar y qué no

**Sí:** `package.json`, `package-lock.json`, `.gitignore`, código de pruebas, helpers, `playwright.config.js`, ejecutables.

**No:** `node_modules/`, `Reportes/`, logs, capturas/traces locales.
