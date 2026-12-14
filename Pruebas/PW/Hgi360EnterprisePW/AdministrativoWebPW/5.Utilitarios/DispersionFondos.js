import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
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

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(page, pantalla);
    }
    await cerrarSesion360(page);
}

test.describe('DispersionFondos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Dispersion de Fondos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('DispersionFondos - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Dispersion de Fondos - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig);
    });
});
