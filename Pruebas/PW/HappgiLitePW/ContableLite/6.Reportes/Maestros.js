import {
    test,
    expect,
    abrirReportes,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    textoExacto
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const PLANTILLAS = [
    { nombre: 'Terceros', validarDatos: true }
    // 'Plan Contable' no existe en Reportes > Maestros de Lite 8901 (revisado 14-dic-2026).
];

/** Prefijo de controles de reporte varía por aplicativo (2350001, 2650001, etc.).
 *  En Happgi Lite la lista de plantillas es un lookup "Reporte" con id <prefijo>_Lista_Plantillas. */
const listaPlantillas = page => page.locator('[id$="_Lista_Plantillas"] .dx-lookup-field');
const btnGenerar = page =>
    page.locator('[id$="_BtnGenerar"] span').filter({
        hasText: 'Generar'
    });
const filasReporte = page => page.locator('[id$="_GridReportes"] tr.dx-data-row');

async function generarReporte(page, { nombre, validarDatos }) {
    await listaPlantillas(page).first().click();

    await page
        .locator('.dx-overlay-content .dx-list-item')
        .filter({
            visible: true
        })
        .filter({
            hasText: textoExacto(nombre)
        })
        .first()
        .click();

    await page.waitForTimeout(1000);
    await btnGenerar(page).first().click();

    if (validarDatos) {
        await expect(filasReporte(page).first(), `El reporte ${nombre} no devolvió datos`).toBeAttached({
            timeout: 60000
        });
    }
}

async function ejecutarPruebaMaestros(page, config, ingresar) {
    await ingresar(page, config);
    await abrirReportes(page, 'MAESTROS');
    await page.waitForTimeout(6000);

    for (const plantilla of PLANTILLAS) {
        await generarReporte(page, plantilla);
    }

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Reportes Maestros - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Reportes Maestros - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaMaestros(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Reportes Maestros - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Reportes Maestros - MiHappgi', async t => {
    //     await ejecutarPruebaMaestros(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
