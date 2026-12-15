import { test } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360 as conParametrosBase360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametros360PW.js';
import { testPosWeb8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testPosWeb8901Config)
const conParametros360 = (page, cuerpo) => conParametrosBase360(page, cuerpo, testPosWeb8901Config);
import { validarPestanaParametros360, cambiarGuardarYRestaurar360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > Defecto (valores por defecto de terceros, productos y pagos).
// test.hgi360.com, AutPos, 8902. Revisado en el navegador el 29-oct-2026.
// Los lookups ahora tienen ids txtPG_<Campo> (antes #txt_lista_PG_<Campo>, que ya no existen).

test.describe('Parámetros - Defecto - Pos Web - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros Defecto - nombres y parámetros clickeables - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Defecto');
        });
    });

    test('Parámetros Defecto - guardar y restaurar - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await cambiarGuardarYRestaurar360(page, 'Defecto', null, [
                { id: 'PG_DireccionDef', tipo: 'texto', valor: 'CALLE QA 1', alterno: 'CALLE QA 2' },
                { id: 'PG_TelefonoDef', tipo: 'texto', valor: '6040000001', alterno: '6040000002' }
            ]);
        });
    });
});
