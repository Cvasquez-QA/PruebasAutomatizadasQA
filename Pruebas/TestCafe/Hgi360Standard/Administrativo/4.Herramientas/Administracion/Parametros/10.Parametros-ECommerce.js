import {
    CONFIG_PARAMETROS,
    conParametros360 as conParametrosBase360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametros360.js';
import { testAdmin8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testAdmin8901Config)
const conParametros360 = (t, cuerpo) => conParametrosBase360(t, cuerpo, testAdmin8901Config);
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360.js';

// Herramientas > Parámetros > E-Commerce (prueba nueva, 14-dic-2026). test.hgi360.com, AutAdmin, 8901 Standard.
// Valida los 9 parámetros (Datos Documentos, Tienda y Sincronizar Imágenes): nombres, solo lectura sin Editar y clic
// en modo edición sin dejar cambios. No pulsa Sincronizar.

fixture `Parámetros - E-Commerce - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .beforeEach(antesDeCadaParametros)
    .afterEach(despuesDeCadaParametros);

test('Parámetros E-Commerce - nombres y parámetros clickeables - Test Hgi360 Standard', async t => {
    await conParametros360(t, async () => {
        await validarPestanaParametros360(t, 'Ecommerce');
    });
});
