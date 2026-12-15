import { Selector } from 'testcafe';
import {
    abrirReportes360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe
} from '../../../../../Funciones/HelpersHgi360Web.js';
import { testNomina8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Standard 8901 (revisado en vivo 14-dic-2026, AutNomina): Reportes > Maestros trae las plantillas Empleados, Conceptos y Dotaciones.
const PLANTILLAS = [
    { nombre: 'Empleados', nth: 0, validarDatos: true, waitMs: 12000 },
    { nombre: 'Conceptos', nth: 1, validarDatos: true, waitMs: 12000 },
    { nombre: 'Dotaciones', nth: 2, validarDatos: false, waitMs: 10000 },
];

/** Prefijo de controles de reporte varía por aplicativo (2350001, 2650001, etc.) */
const listaPlantillas = Selector('[id$="_SlbListaPlantillas"]');
const btnGenerar = Selector('[id$="_BtnGenerar"] span').withText('Generar');
const gridSinDatos = Selector('[id$="_GridReportes"] span').withText('Sin datos');

async function generarReporte(t, { nombre, nth, validarDatos, waitMs }) {
    await t.click(listaPlantillas);

    const opcion =
        nth > 0
            ? Selector('.dx-item.dx-list-item').nth(nth).find('div').withText(nombre)
            : Selector('.dx-item.dx-list-item div').withText(nombre);

    await t.click(opcion).click(btnGenerar);

    if (waitMs > 0) {
        await t.wait(waitMs);
    }

    if (validarDatos) {
        await t.expect(gridSinDatos.visible).notOk(`El reporte ${nombre} no devolvió datos`);
    }
}

async function ejecutarPruebaMaestros(t, config, ingresar) {
    await ingresar(t, config);
    await abrirReportes360(t, 'Maestros');
    await t.wait(6000);

    for (const plantilla of PLANTILLAS) {
        await generarReporte(t, plantilla);
    }

    await cerrarPestana360(t);
    await cerrarSesion360(t);
}

fixture `Reportes Maestros - Test Hgi360 Standard`
    .page(testNomina8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Maestros - Test Hgi360 Standard', async t => {
    await ejecutarPruebaMaestros(t, testNomina8901Config, ingresarAplicacion);
});
