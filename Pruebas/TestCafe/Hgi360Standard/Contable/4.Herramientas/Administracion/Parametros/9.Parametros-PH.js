import {
    CONFIG_PARAMETROS,
    conParametros360 as conParametrosBase360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametros360.js';
import { testContable8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testContable8901Config)
const conParametros360 = (t, cuerpo) => conParametrosBase360(t, cuerpo, testContable8901Config);
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360.js';

// Herramientas > Parámetros > PH (Propiedad Horizontal; prueba nueva, 29-oct-2026). test.hgi360.com, AutContable, 8901 (Standard Contable).
// Valida los 16 parámetros (Ph, Documentos, Incentivos y Decimales): nombres, solo lectura sin Editar y clic en
// modo edición sin dejar cambios.

fixture `Parámetros - PH - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .beforeEach(antesDeCadaParametros)
    .afterEach(despuesDeCadaParametros);

test('Parámetros PH - nombres y parámetros clickeables - Test Hgi360 Standard', async t => {
    await conParametros360(t, async () => {
        await validarPestanaParametros360(t, 'PH');
    });
});
