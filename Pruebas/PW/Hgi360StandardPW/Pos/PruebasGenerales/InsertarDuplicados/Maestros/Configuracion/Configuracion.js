import { test } from '@playwright/test';
import { probarDuplicadoMaestro360 } from '../../../../../../../../Funciones/HelpersMaestros360PW.js';
import { ingresarAplicacion, cerrarSesion360 } from '../../../../../../../../Funciones/HelpersHgi360PW.js';
import { testPosWeb8901Config } from '../../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Inserción de duplicados - CONFIGURACIÓN (test.hgi360.com, AutPos).
// Por cada maestro: crea el registro de prueba, intenta crearlo de nuevo con el mismo código,
// valida el rechazo ("Ya existe un registro...") y borra el registro.
// Las definiciones son las mismas de las pruebas CRUD de 1.Maestros (selectores validados).
// Calendario no se incluye: su formulario tiene flujo propio (ver 1.Maestros/Configuracion/CRUD_CalendarioUX.js).

const TRANSACCIONESUX = {
    maestro: 'Transacciones',
    grupo: 'configuracion',
    grid: 'gridTransacciones',
    guardar: 'BtnGuardarTransaccion',
    campoCodigo: 'TxtTransaccion_Codigo',
    codigo: 'QAT01',
    crear: [
        { id: 'TxtTransaccion_Descripcion', valor: 'midesctransaccion' }
    ],
    editar: [
        { id: 'TxtTransaccion_Descripcion', valor: 'minuevadesc' }
    ],
    validarEditado: 'minuevadesc'
};

const MAESTROS = [TRANSACCIONESUX];

test.describe('Prueba Duplicados Happgi Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Inserción Duplicados - CONFIGURACIÓN - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testPosWeb8901Config);
        for (const maestro of MAESTROS) {
            await probarDuplicadoMaestro360(page, maestro, testPosWeb8901Config);
        }
        await cerrarSesion360(page);
    });
});
