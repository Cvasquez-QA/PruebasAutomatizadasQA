import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Productos y/o Servicios > Ensamble. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre la lista de ensambles (producto padre y componentes) y valida que cargue con filas. No crea ensambles porque dependen de productos y componentes reales.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Maestros",
        "opcion": "Ensamble",
        "titulo": "Producto Padre",
        "elementos": [
            "#PnlGridEnsambleConsulta",
            "#gridEnsambleConsulta tr.dx-data-row",
            "#BtnNuevoEnsamble"
        ]
    }
];

fixture `Prueba Ensamble Pos - Test Hgi360`
    .page(testPosWebConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Ensamble Pos - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPosWebConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
