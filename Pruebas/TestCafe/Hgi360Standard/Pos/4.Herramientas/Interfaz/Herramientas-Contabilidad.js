import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Herramientas > Interfaz > Contabilidad. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre la pantalla y valida Transacción, Grupo y Generar. No genera la contabilización.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Contabilidad",
        "titulo": "Genere la información a la contabilidad",
        "elementos": [
            "#TxtContabilidad_Transaccion",
            "#txtContabilidad_Grupo",
            "#BtnContabilidad_Generar"
        ]
    }
];

fixture `Prueba Interfaz Contabilidad Pos - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Interfaz Contabilidad Pos - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testPosWeb8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
