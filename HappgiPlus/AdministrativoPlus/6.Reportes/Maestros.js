import { Selector } from 'testcafe';
import {
    abrirReportes,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
} from '../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';

const PLANTILLAS = [
    { nombre: 'Terceros', nth: 1, validarDatos: true, waitMs: 12000 },
    { nombre: 'Productos', nth: 2, validarDatos: true, waitMs: 12000 },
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
    await abrirReportes(t, 'MAESTROS');
    await t.wait(6000);

    for (const plantilla of PLANTILLAS) {
        await generarReporte(t, plantilla);
    }

    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture `Reportes Maestros - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Reportes Maestros - Test Happgi', async t => {
    await ejecutarPruebaMaestros(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Reportes Maestros - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Reportes Maestros - MiHappgi', async t => {
//     await ejecutarPruebaMaestros(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
