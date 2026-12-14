import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testAdmin8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes > Documentos Formato y Maestro de Reportes. Revisado en vivo el 14-dic-2026 (8902, AutAdmin).
 * Standard (8901): portada desde Enterprise el 14-dic-2026; menú, ids, datos y plantillas revisados en vivo en 8901 (AutAdmin).
 * Prueba de humo: abre el visor (lista de plantillas, Generar, contenedor; no genera el PDF) y la lista del Maestro de Reportes.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Reportes",
        "opcion": "Documentos Formato",
        "titulo": "No hay ningún reporte seleccionado",
        "elementos": [
            "[id$=\"_SlbListaPlantillas\"]",
            "[id$=\"_BtnGenerar\"]",
            "[id$=\"_ViewerContainer\"]"
        ]
    },
    {
        "modulo": "Reportes",
        "opcion": "Maestro de Reportes",
        "elementos": [
            "#gridReportes"
        ]
    }
];

fixture `Prueba Documentos Formato y Maestro de Reportes Admin - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Documentos Formato y Maestro de Reportes Admin - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testAdmin8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
