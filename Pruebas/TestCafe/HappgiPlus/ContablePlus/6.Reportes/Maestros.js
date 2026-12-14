import { Selector } from 'testcafe';
import {
    abrirReportes,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
} from '../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const PLANTILLAS = [
    { nombre: 'Terceros', validarDatos: true },
    { nombre: 'Plan Contable', validarDatos: true },
];

/** Prefijo de controles de reporte varía por aplicativo (2350001, 2650001, etc.).
 *  En Happgi Plus la lista de plantillas es un lookup "Reporte" con id <prefijo>_Lista_Plantillas. */
const listaPlantillas = Selector('[id$="_Lista_Plantillas"] .dx-lookup-field');
const btnGenerar = Selector('[id$="_BtnGenerar"] span').withText('Generar');
const filasReporte = Selector('[id$="_GridReportes"] tr.dx-data-row');

async function generarReporte(t, { nombre, validarDatos }) {
    await t
        .click(listaPlantillas)
        .click(Selector('.dx-overlay-content .dx-list-item').filterVisible().withExactText(nombre))
        .wait(1000)
        .click(btnGenerar);

    if (validarDatos) {
        await t.expect(filasReporte.exists).ok(`El reporte ${nombre} no devolvió datos`, { timeout: 60000 });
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
    .page(testHappgiContableConfig.pagina);

test('Prueba Reportes Maestros - Test Happgi', async t => {
    await ejecutarPruebaMaestros(t, testHappgiContableConfig, ingresarAplicacion);
});

// fixture `Reportes Maestros - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Reportes Maestros - MiHappgi', async t => {
//     await ejecutarPruebaMaestros(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
