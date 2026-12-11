import { test } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametrosPos360PW.js';
import { validarPestanaParametros360, cambiarGuardarYRestaurar360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > Contable (test.hgi360.com, AutPos, 8902). Revisado en el navegador el 29-oct-2026.
// 1) Nombres de los 20 parámetros, solo lectura sin Editar y clic en cada uno en modo edición sin dejar cambios.
// 2) Cambia Parámetro 1 de Activos Fijos, Decimales y "Pasa Valor Cero", guarda, valida y restaura los valores
//    que había (se leen antes de cambiar; ya no se restauran valores fijos).

test.describe('Parámetros - Contable - Pos Web - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros Contable - nombres y parámetros clickeables - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Contable');
        });
    });

    test('Parámetros Contable - guardar y restaurar - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await cambiarGuardarYRestaurar360(page, 'Contable', null, [
                { id: 'TxtParametrosGenerales_Params_StrNombreActParametro1', tipo: 'texto', valor: 'ParamQA', alterno: 'ParamQA2' },
                { id: 'TxtPrm_Contable_IntDecimalesCon', tipo: 'texto', valor: '3', alterno: '2' },
                { id: 'TxtPrm_Contable_IntPasaValorCero', tipo: 'check' }
            ]);
        });
    });
});
