import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Utilitarios > Dispersión de Fondos. Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * La pantalla se rehízo: los filtros viejos (#txt_lista_DispersionFondoAd_*, #dispersionFondo_General,
 * #BtnConsultarDispersionFondos, #DispersionFondo_BtnGenerarPlano) ya no existen; ahora son #txtDispersionFondosAd_*,
 * #BtnConsultarDispersionFondosAd, #gridDispersionFondosAd y #BtnGenerarDispersionFondosAd.
 * Prueba de humo: abre la pantalla y valida filtros, Consultar, grid, Matricular y Generar, sin generar el plano.
 * El flujo viejo (consultar un empleado y generar el plano) queda pendiente de grabar con datos de la empresa.
 */
const PANTALLAS = [
    {
        "modulo": "Utilitarios",
        "opcion": "Dispersión de Fondos",
        "elementos": [
            "#txtDispersionFondosAd_Banco",
            "#txtDispersionFondosAd_Entidad",
            "#txtDispersionFondosAd_Tercero",
            "#txtDispersionFondosAd_Sucursal",
            "#txtDispersionFondosAd_CCosto",
            "#txtDispersionFondosAd_SubCCosto",
            "#txtDispersionFondosAd_Transaccion",
            "#txtDispersionFondosAd_FechaInicial",
            "#txtDispersionFondosAd_FechaFinal",
            "#BtnConsultarDispersionFondosAd",
            "#gridDispersionFondosAd",
            "#txtDispersionFondosAd_Matricular",
            "#BtnGenerarDispersionFondosAd"
        ]
    }
];

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
}

fixture `DispersionFondos - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Dispersion de Fondos - Test Hgi360', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});

fixture `DispersionFondos - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Dispersion de Fondos - Hgi360 Admin', async t => {
    await ejecutarPrueba(t, hgiAdminConfig);
});
