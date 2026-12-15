import { test, expect } from '@playwright/test';
import { textoExacto } from '../../../../../../../Funciones/HelpersHgi360PW.js';
import {
    CONFIG_PARAMETROS,
    conParametros360 as conParametrosBase360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametros360PW.js';
import { testPosWeb8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testPosWeb8901Config)
const conParametros360 = (page, cuerpo) => conParametrosBase360(page, cuerpo, testPosWeb8901Config);
import {
    abrirPestanaParametros360,
    editarParametros360,
    validarColumnasGrid360,
    agregarFilaGrid360,
    editarFilaGrid360,
    escribirCampoPopupParametros,
    elegirOpcionLibrePopupParametros,
    guardarPopupParametros,
    eliminarFilaGridParametros360,
    eliminarFilaSiExisteParametros360,
    filaGridParametros,
    textosColumnaGrid360
} from '../../../../../../../Funciones/HelpersParametros360PW.js';
import { GRIDS_PARAMETROS } from '../../../../../../../Funciones/InventarioParametros360PW.js';

// Herramientas > Parámetros > Plantillas: CRUD del grid #gridParametrosGeneralesPlantillas.
// test.hgi360.com, AutPos, 8902. Revisado en el navegador el 29-oct-2026.
// - El popup "Plantillas de parámetros" tiene Plantilla (Nómina, Extracto), Título y Mensaje (textarea).
// - Solo puede haber una plantilla por tipo; si se repite sale "Código '...' Ya existe un registro con el código
//   ingresado". La prueba usa el tipo libre; antes borra la que haya dejado una corrida anterior (título TITULO o
//   "pruebaNomina", que dejaba la prueba vieja). El 29-oct-2026 se borró esa "pruebaNomina" y Nómina quedó libre.

const GRID = GRIDS_PARAMETROS.Plantillas;
const TITULO = 'QA Plantilla';
const TITULOS_DE_PRUEBA = [TITULO, 'pruebaNomina'];
const MENSAJE = 'Mensaje QA plantilla';
const MENSAJE_EDITADO = 'Mensaje QA plantilla editado';

test.describe('Parámetros - Plantillas - Pos Web - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros Plantillas - CRUD de plantillas - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await editarParametros360(page);
            await abrirPestanaParametros360(page, GRID.pestana);
            await validarColumnasGrid360(page, GRID.grid, GRID.columnas);
            for (const titulo of TITULOS_DE_PRUEBA) {
                await eliminarFilaSiExisteParametros360(page, GRID.grid, titulo);
            }

            // Tipo de plantilla libre
            const usados = await textosColumnaGrid360(page, GRID.grid, 1);
            await agregarFilaGrid360(page, GRID.grid);
            const tipo = await elegirOpcionLibrePopupParametros(page, usados);
            expect(tipo, `Ya existe una plantilla de cada tipo (${usados.join(', ')}): no se puede crear una de prueba`).toBeTruthy();

            // Crear (el tipo ya quedó elegido)
            await escribirCampoPopupParametros(page, 'StrTitulo', TITULO);
            await escribirCampoPopupParametros(page, 'StrMensaje', MENSAJE);
            await guardarPopupParametros(page);
            const fila = filaGridParametros(page, GRID.grid, TITULO);
            await expect(fila.first(), 'No aparece la plantilla creada').toBeAttached({ timeout: 15000 });
            await expect(fila.locator('td').filter({ hasText: textoExacto(tipo) }).first(), `La plantilla no quedó con el tipo ${tipo}`).toBeAttached();
            await expect(fila.locator('td').filter({ hasText: textoExacto(MENSAJE) }).first(), 'La plantilla no quedó con el mensaje').toBeAttached();

            // Editar
            await editarFilaGrid360(page, GRID.grid, TITULO);
            await escribirCampoPopupParametros(page, 'StrMensaje', MENSAJE_EDITADO);
            await guardarPopupParametros(page);
            await expect(filaGridParametros(page, GRID.grid, TITULO).locator('td').filter({ hasText: textoExacto(MENSAJE_EDITADO) }).first(), 'No se guardó el mensaje editado').toBeAttached({ timeout: 15000 });

            // Eliminar
            await eliminarFilaGridParametros360(page, GRID.grid, TITULO);
        });
    });
});
