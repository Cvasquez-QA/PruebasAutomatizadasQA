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

// Herramientas > Parámetros > Mensajes: CRUD del grid de correos (#ParametrosGeneralesCorreos).
// test.hgi360.com, AutPos, 8902. Revisado en el navegador el 29-oct-2026.
// - El popup "Mensajes de parámetros" tiene Tipo (Todos, Administrativo, Contable, Nomina, CRM, Servicios Web),
//   Email Remite, Nombre Remite, Cuenta y Email CCO. Cada fila se guarda sola ("Registro almacenado con éxito").
// - Hay un correo por Tipo: la prueba usa el primer Tipo que no esté en uso y lo borra al final.
// - La fila de la prueba se identifica por su Email Remite (EMAIL), así nunca toca los correos reales.
// - Ojo: quedó una fila "Administrativo | NuevoCorreoRemitente | NuevoNombreRemitente..." de la prueba anterior;
//   esta prueba no la toca (puede que haya reemplazado el correo real de Administrativo).

const GRID = GRIDS_PARAMETROS.Mensajes;
const EMAIL = 'qa.parametros@prueba.com';
const NOMBRE = 'QA Parametros';
const NOMBRE_EDITADO = 'QA Parametros editado';
const CUENTA = 'QACUENTA';
const EMAIL_CCO = 'qa.cco@prueba.com';

test.describe('Parámetros - Mensajes - Pos Web - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros Mensajes - CRUD de correos - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await editarParametros360(page);
            await abrirPestanaParametros360(page, GRID.pestana);
            await validarColumnasGrid360(page, GRID.grid, GRID.columnas);
            // Restos de una corrida anterior
            await eliminarFilaSiExisteParametros360(page, GRID.grid, EMAIL);

            // Tipo libre
            const usados = await textosColumnaGrid360(page, GRID.grid, 1);
            await agregarFilaGrid360(page, GRID.grid);
            const tipo = await elegirOpcionLibrePopupParametros(page, usados);
            expect(tipo, `Todos los tipos de correo ya están en uso (${usados.join(', ')}): no se puede crear uno de prueba`).toBeTruthy();

            // Crear (el tipo ya quedó elegido)
            await escribirCampoPopupParametros(page, 'StrMailEnvio', EMAIL);
            await escribirCampoPopupParametros(page, 'StrMailEnvioNombre', NOMBRE);
            await escribirCampoPopupParametros(page, 'StrCuentaEnvio', CUENTA);
            await escribirCampoPopupParametros(page, 'StrMailEnvioCCO', EMAIL_CCO);
            await guardarPopupParametros(page);
            const fila = filaGridParametros(page, GRID.grid, EMAIL);
            await expect(fila.first(), 'No aparece el correo creado').toBeAttached({ timeout: 15000 });
            await expect(fila.locator('td').filter({ hasText: textoExacto(tipo) }).first(), `El correo creado no quedó con el Tipo ${tipo}`).toBeAttached();
            await expect(fila.locator('td').filter({ hasText: textoExacto(NOMBRE) }).first(), 'El correo creado no quedó con el Nombre Remite').toBeAttached();

            // Editar
            await editarFilaGrid360(page, GRID.grid, EMAIL);
            await escribirCampoPopupParametros(page, 'StrMailEnvioNombre', NOMBRE_EDITADO);
            await guardarPopupParametros(page);
            await expect(filaGridParametros(page, GRID.grid, EMAIL).locator('td').filter({ hasText: textoExacto(NOMBRE_EDITADO) }).first(), 'No se guardó el Nombre Remite editado').toBeAttached({ timeout: 15000 });

            // Eliminar
            await eliminarFilaGridParametros360(page, GRID.grid, EMAIL);
        });
    });
});
