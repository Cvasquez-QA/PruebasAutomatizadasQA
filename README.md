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

Proyectos definidos en `playwright.config.js`: `generales`, `inconsistencias`, `enterprise-*`, `standard-administrativo`.

## Ejecutar TestCafe

Usa el binario local del proyecto (no un TestCafe global):

```powershell
npm run tc -- chrome "Inconsistencias/InconsistenciasWeb/INC123-MixtoTerceroSucursalCausacion.js"

# O por partes con los .bat
.\Ejecutables\Ejecutar-AdministrativoHgi360Web-PorPartes.bat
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
| `Reportes/` | Salidas locales (ignoradas por git) |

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
