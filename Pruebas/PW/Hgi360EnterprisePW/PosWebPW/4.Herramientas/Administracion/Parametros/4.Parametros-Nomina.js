import { test, expect } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametrosPos360PW.js';
import {
    validarPestanaParametros360,
    cambiarGuardarYRestaurar360,
    abrirPestanaParametros360,
    editarParametros360,
    validarColumnasGrid360,
    agregarFilaGrid360,
    editarFilaGrid360,
    escribirCampoPopupParametros,
    elegirLookupPopupParametros,
    guardarPopupParametros,
    eliminarFilaGridParametros360,
    eliminarFilaSiExisteParametros360,
    filaGridParametros
} from '../../../../../../../Funciones/HelpersParametros360PW.js';
import { GRIDS_PARAMETROS } from '../../../../../../../Funciones/InventarioParametros360PW.js';

// Herramientas > Parámetros > Nómina (General, Conceptos, Dispositivos). test.hgi360.com, AutPos, 8902.
// Revisado en el navegador el 29-oct-2026.
// Dispositivos: CRUD del grid (popup "Dispositivos de nómina"). El 29-oct-2026, al guardar un dispositivo nuevo,
// AutAdmin recibió "El usuario no tiene permisos para la ejecución": si sigue así, esa prueba falla con ese mensaje
// (es un tema de permisos del usuario o del ERP, no de la prueba).

const GRID = GRIDS_PARAMETROS.NominaDispositivos;
const CODIGO = 'QADSP';
const DESCRIPCION = 'Dispositivo QA';
const DESCRIPCION_EDITADA = 'Dispositivo QA editado';

test.describe('Parámetros - Nómina - Pos Web - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros Nómina (General y Conceptos) - nombres y parámetros clickeables - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Nomina');
        });
    });

    test('Parámetros Nómina - guardar y restaurar - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await cambiarGuardarYRestaurar360(page, 'Nomina', 'tabs_parametrosNom_General', [
                { id: 'TxtPrm_Nomina_StrFormatoValorN', tipo: 'texto', valor: 'n1', alterno: 'n3' },
                { id: 'TxtPrm_Nomina_StrCondicionEspecial', tipo: 'texto', valor: 'CondQA', alterno: 'CondQA2' },
                { id: 'TxtPrm_Nomina_IntDestajo', tipo: 'check' }
            ]);
        });
    });

    test('Parámetros Nómina > Dispositivos - CRUD del grid - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            // "Agregar una fila" solo aparece en modo edición (01-nov-2026)
            await editarParametros360(page);
            await abrirPestanaParametros360(page, GRID.pestana, GRID.subpestana);
            await validarColumnasGrid360(page, GRID.grid, GRID.columnas);
            await eliminarFilaSiExisteParametros360(page, GRID.grid, CODIGO);

            // Crear
            await agregarFilaGrid360(page, GRID.grid);
            await escribirCampoPopupParametros(page, 'StrIdDispositivo', CODIGO);
            await escribirCampoPopupParametros(page, 'StrDescripcion', DESCRIPCION);
            await escribirCampoPopupParametros(page, 'StrIp', '10.0.0.250');
            await elegirLookupPopupParametros(page, 'ZK');
            await guardarPopupParametros(page);
            await expect(filaGridParametros(page, GRID.grid, CODIGO).first(), 'No aparece el dispositivo creado').toBeAttached({ timeout: 15000 });

            // Editar
            await editarFilaGrid360(page, GRID.grid, CODIGO);
            await escribirCampoPopupParametros(page, 'StrDescripcion', DESCRIPCION_EDITADA);
            await guardarPopupParametros(page);
            await expect(filaGridParametros(page, GRID.grid, DESCRIPCION_EDITADA).first(), 'No se guardó la descripción editada').toBeAttached({ timeout: 15000 });

            // Eliminar
            await eliminarFilaGridParametros360(page, GRID.grid, CODIGO);
        });
    });
});
