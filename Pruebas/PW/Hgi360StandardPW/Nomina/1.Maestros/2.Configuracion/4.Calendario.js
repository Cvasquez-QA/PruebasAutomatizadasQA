import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    nuevoRegistroGrid360,
    buscarEnGrid360,
    filaGrid360,
    accionFilaGrid360,
    eliminarFilaGrid360,
    escribirFecha360,
    textoExacto
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { eliminarSiExiste360 } from '../../../../../../Funciones/HelpersNomina360PW.js';
import { llenarCampos, guardarYConfirmar } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { abrirMaestroConfig360 } from '../../../../../../Funciones/MenuMaestros360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Calendario de nómina - test.hgi360.com (Nómina > Maestros > Configuración). Datos de NominaHgi360Legacy.
// Ids del formulario tomados en el navegador el 03-nov-2026: grid [data-testid="gridCalendarioNom"],
// el periodo es #txtCalendarioNom_Periodo y las fechas se escriben en formato yyyy-MM-dd.
const GRID = 'gridCalendarioNom';
const GUARDAR = 'BtnGuardarCalendarioNom_btn';
const GUARDADO = /almacenad|guardad|cread|actualizad/i;
const PERIODO = '72';
// El grid solo muestra los periodos del año en curso: con otro año el periodo creado no se puede ver ni eliminar
const ANYO = String(new Date().getFullYear());

// Al crear, la aplicación pregunta si se quiere llenar la información adicional: guardarYConfirmar responde "No"
const guardar = (page, accion) => guardarYConfirmar(page, GUARDAR, GUARDADO, accion);

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirMaestroConfig360(page, config, 'Calendario');
    await eliminarSiExiste360(page, GRID, PERIODO);

    // Crear
    await nuevoRegistroGrid360(page, GRID);
    await llenarCampos(page, [
        { id: 'txtCalendarioNom_Periodo', valor: PERIODO },
        { id: 'txtCalendarioNom_Anyo', valor: ANYO }
    ]);
    await escribirFecha360(page, '#txtCalendarioNom_FechaInicial', `${ANYO}-01-01`);
    await escribirFecha360(page, '#txtCalendarioNom_FechaFinal', `${ANYO}-01-31`);
    await llenarCampos(page, [
        { id: 'txtCalendarioNom_Festivos', valor: '2' },
        { id: 'txtCalendarioNom_Dias', valor: '30' },
        { id: 'txtCalendarioNom_Horas', valor: '24' },
        { id: 'txtCalendarioNom_Mes', valor: '1' },
        { id: 'txtCalendarioNom_Numero', valor: '1' },
        { id: 'txtCalendarioNom_Descipcion', valor: 'enero' },
        { id: 'txtCalendarioNom_NovedadesPeriodo', tipo: 'check' }
    ]);
    await guardar(page, `Crear periodo ${PERIODO}`);
    await buscarEnGrid360(page, GRID, PERIODO);
    await expect(filaGrid360(page, GRID, PERIODO).first(), `No se encontró el periodo ${PERIODO} después de crearlo`).toBeAttached({ timeout: 15000 });

    // Editar festivos y horas
    await accionFilaGrid360(page, GRID, PERIODO, 'Editar');
    await expect(page.locator(`#${GUARDAR}`).filter({ visible: true }).first(), 'No se abrió el formulario de edición del calendario').toBeAttached({ timeout: 15000 });
    await llenarCampos(page, [
        { id: 'txtCalendarioNom_Festivos', valor: '4' },
        { id: 'txtCalendarioNom_Horas', valor: '36' }
    ]);
    await guardar(page, `Editar periodo ${PERIODO}`);
    await buscarEnGrid360(page, GRID, PERIODO);
    // El grid no muestra la columna de horas: se valida con los festivos
    await expect(filaGrid360(page, GRID, PERIODO).locator('td').filter({ hasText: textoExacto('4') }).first(), `No se ven los festivos editados en el periodo ${PERIODO}`).toBeAttached({ timeout: 15000 });

    // Eliminar
    await eliminarFilaGrid360(page, GRID, PERIODO);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba 4.Calendario Nom Hgi360 Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba Calendario Nom CRUD', async ({ page }) => {
        await ejecutarPrueba(page, testNomina8901Config);
    });
});
