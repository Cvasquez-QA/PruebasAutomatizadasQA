import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes > Generales > Generador de Reportes. Controles leídos en vivo el 14-dic-2026 (8901, AutContable). No genera el informe.
 * Prueba de humo (nueva, 14-dic-2026, HGI360 Standard 8901): abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos.
 */
const PANTALLAS = [
    {
        "modulo": "Reportes",
        "opcion": "Generador de Reportes",
        "titulo": "parámetros del informe financiero",
        "elementos": [
            "#cboIGen_Informe",
            "#cboIGen_Plantilla",
            "#rgIGen_TipoInforme"
        ]
    }
];

fixture `Prueba Reportes Generador Contable - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Generador Contable - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testContable8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
