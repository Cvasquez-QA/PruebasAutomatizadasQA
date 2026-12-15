import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes > Otros Reportes > Documentos Formato. Revisado en vivo el 14-dic-2026 (empresa 8902, AutContable).
 * Prueba de humo: abre el visor y valida la lista de plantillas, Generar y el contenedor del visor (no genera el PDF).
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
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
    }
];

fixture `Prueba Documentos Formato Contable - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Documentos Formato Contable - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testContable8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
