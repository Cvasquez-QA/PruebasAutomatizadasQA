# HappgiPlus-ContablePW (Playwright) y ContablePlus (TestCafe)

Pruebas del módulo **Contable** de HappgiPlus (test.happgi.com, empresa 8902, usuario AutContable,
`testHappgiContableConfig`). Revisadas contra el menú en vivo el 14-dic-2026. Mismos archivos en
`Pruebas/PW/HappgiPlusPW/ContablePlus` y `Pruebas/TestCafe/HappgiPlus/ContablePlus`.

## Cómo se ejecuta
- Playwright: `Ejecutables/Playwright/HappgiPlus/HappgiPlus-ContablePW.bat` (todas las carpetas, o una: `HappgiPlus-ContablePW.bat "1.Maestros"`).
  Proyecto `happgi-contable` de `Ejecutables/Playwright/HappgiPlus/playwright.happgi.config.js`. Reportes en `Reportes/HappgiPW/ContableWebPW/<carpeta>/<fecha>/`.
- TestCafe: `Ejecutables/TestCafe/HappgiPlus/Ejecutar-ContableHappgiPlus-PorPartes.bat` (mismo uso). Reportes en `Reportes/Happgi/Contable/<carpeta>/<fecha>/`.

## Menú Contable (8902) y prueba de cada opción
- Maestros: Plan de Cuentas (PlanDeCuentas), Ciudades, Terceros, Grupos Contables, Empresas, Calendario, Comprobantes.
- Movimientos: Documentos (captura en línea, comprobante 21).
- Procesos: Actualiza Movimiento (se ejecuta al hacer clic) y Cierre Anual (solo pantalla).
- Informes: Informes Contables e Informes Tributarios.
- Herramientas: Usuarios, Permisos x Usuario, Perfiles, Permisos x Perfil, Usuarios x Perfil, Parámetros (General,
  Parámetros, Administrativo, Contable, Nómina, Pos, Defecto, Mensajes, Plantillas), Parámetros Año, Formatos,
  Previsualizar Formatos, Archivos (Terceros y Plan de Cuentas NIIF).
- Utilitarios: Generales. Reportes: Maestros (Plan Contable, Terceros), Contables (Balance de Prueba, Auxiliar),
  Administrativos, Tributarios y Seguridad (sin plantillas). Ayuda: Canal YouTube, Soporte Remoto, Documentación.
- Contable no tiene E-Commerce, CRM, Móvil, PH, IA ni Facturación Electrónica.

## Errores del ERP encontrados el 14-dic-2026 (las pruebas fallan a propósito hasta que se corrijan)
- "Método no encontrado: 'Boolean HGIData.ControllerSql.BaseObject`1.ConsultaInactivos()'": Plan de Cuentas,
  Documentos (la cuenta 11050501 responde "Cuenta no existe o no es de nivel de detalle"), Parámetros, lista de
  usuarios (Usuarios, Permisos x Usuario, Usuarios x Perfil).
- Terceros: el grid muestra "System.Web.Http.HttpError".
- Comprobantes: crear responde 500 "Método no encontrado: '...Ctrl_Transacciones.ActualizarComprobante(System.String, System.String)'".

## Historia
Antes esta carpeta era una copia de las pruebas de AdministrativoPlus (usaban `testHappgiAdminConfig`): las 30 que
no existen en el menú Contable se borran con `_diag/borrar-happgiplus-contable-no-aplica.bat`.
