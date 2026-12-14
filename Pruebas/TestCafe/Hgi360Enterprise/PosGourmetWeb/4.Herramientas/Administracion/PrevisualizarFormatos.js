import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Herramientas > Administracion > Previsualizar Formatos. Revisado en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
 * Prueba de humo: abre la pantalla y valida el paso 1 (tipo de formato y formato) y los botones Limpiar y Ver.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Previsualizar Formatos",
        "titulo": "Genere una vista previa del formato",
        "elementos": [
            "#txtPrevisualizarFormatos_TipoFormato",
            "#txtPrevisualizarFormatos_Formato",
            "#BtnPrevisualizarFormatos_Limpiar",
            "#BtnPrevisualizarFormatos_Ver"
        ]
    }
];

fixture `Prueba Previsualizar Formatos Gourmet - Test Hgi360`
    .page(testGourmetConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Previsualizar Formatos Gourmet - Test Hgi360', async t => {
    await ingresarAplicacion(t, testGourmetConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
