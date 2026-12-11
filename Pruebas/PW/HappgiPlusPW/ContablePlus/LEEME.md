# HappgiPlus-ContablePW (Playwright)

Copia para HappgiPlus (test.happgi.com) de las pruebas de `Hgi360Enterpise-ContablePW`.
`Hgi360EnterprisePW/ContableWebPW` no se modificó.

## Cómo se ejecuta
`Ejecutables/Playwright/HappgiPlus/HappgiPlus-ContablePW.bat` (una carpeta a la vez, igual que el de Enterprise).
Usa su propia config: `Ejecutables/Playwright/HappgiPlus/playwright.happgi.config.js` (proyecto `happgi-contable`).
Reportes: `Reportes/HappgiPW/ContableWebPW/<carpeta>/<fecha>/`.

## Ajustes respecto a Enterprise
- Happgi usa el menú clásico (`#MenuPrincipal`) y cada opción abre una pestaña con iframe. Las pruebas usan
  `Funciones/HelpersHappgiPW.js` (versión Playwright de `HelpersHappgi.js`): su `test` hace que `page.locator(...)`
  trabaje dentro del iframe de la pestaña abierta.
- Los pasos de cada prueba salen de la prueba HappgiPlus equivalente (TestCafe, `HappgiPlus/AdministrativoPlus`),
  que ya tiene los ajustes de Happgi (nombres de menú, transacciones, filtros, campos ocultos).
- Usuario: `testHappgiAdminConfig` (Enterprise usa `testAdminConfig`). Se quitaron los bloques de producción (Hgi360 Admin).
- Nombres de archivo y carpetas iguales a Enterprise (p. ej. `EnvioDianDesdeDocumentos.js`).

## No copiadas (sin equivalente HappgiPlus conocido)
Causaciones, Herramientas-Contabilidad, Herramientas-ArchivosInterfaz (CRM), 3.Parametros-Contable,
4.Parametros-Nomina, Parametros-Plantillas, 5.Utilitarios/DispersionFondos, 7.Ayuda, 9.IA (igual a 6.Reportes/IA),
maestros solo de Enterprise (Caracteristica, Categorias, Colores, Tallas, ParametroProducto1-6,
Config_ParametroProducto, ProductosUX, Cargos, CategoriaPuntos, ParametroTercero1-5, Parentesco) y PruebasGenerales
(InsertarDuplicados y ValidacionStandar dependen del menú React de Hgi360; HappgiPlus tiene las suyas en TestCafe).
