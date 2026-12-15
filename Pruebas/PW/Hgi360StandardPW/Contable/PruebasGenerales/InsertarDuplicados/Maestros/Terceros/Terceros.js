import { test } from '@playwright/test';
import { probarDuplicadoMaestro360 } from '../../../../../../../../Funciones/HelpersMaestros360PW.js';
import { ingresarAplicacion, cerrarSesion360 } from '../../../../../../../../Funciones/HelpersHgi360PW.js';
import { testContable8901Config } from '../../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Inserción de duplicados - TERCEROS (test.hgi360.com, AutContable).
// Crea el tercero de prueba, intenta crearlo de nuevo con la misma identificación, valida el rechazo
// ("Ya existe un registro...") y borra el tercero. Ids tomados en el navegador el 03-nov-2026; el resto
// de campos (tipo de tercero, ciudad, sucursal...) se dejan con el valor por defecto del formulario.
// Solo Terceros: Tipos Tercero, Vendedores y Actividades Eco no están en el menú Maestros del módulo Contable.

const TERCEROS = {
    maestro: 'Terceros',
    grid: 'gridTerceros',
    guardar: 'BtnGuardarTercero_btn',
    campoCodigo: 'txtTercero_Id',
    codigo: '1010101011',
    crear: [
        { id: 'txtTercero_Tipo_Id', tipo: 'lookup', opcion: 'CC - Cedula de Ciudadania' },
        { id: 'txtTercero_Tipo_Persona', tipo: 'lookup', opcion: '1 - Natural' },
        { id: 'txtTercero_PApellido', valor: 'Prueba' },
        { id: 'txtTercero_SApellido', valor: 'QA' },
        { id: 'txtTercero_PNombre', valor: 'Contable' },
        { id: 'txtTercero_Direccion', valor: 'Direccion prueba QA' },
        { id: 'txtTercero_Email', valor: 'correo@gmail.com' },
        { id: 'txtTercero_Telefono', valor: '123123123' }
    ]
};

const MAESTROS = [TERCEROS];

test.describe('Prueba Duplicados Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Inserción Duplicados - TERCEROS - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        for (const maestro of MAESTROS) {
            await probarDuplicadoMaestro360(page, maestro, testContable8901Config);
        }
        await cerrarSesion360(page);
    });
});
