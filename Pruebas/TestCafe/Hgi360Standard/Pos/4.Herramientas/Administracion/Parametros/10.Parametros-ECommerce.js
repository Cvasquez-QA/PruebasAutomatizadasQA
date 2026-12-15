import {
    CONFIG_PARAMETROS,
    conParametros360 as conParametrosBase360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametros360.js';
import { testPosWeb8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testPosWeb8901Config)
const conParametros360 = (t, cuerpo) => conParametrosBase360(t, cuerpo, testPosWeb8901Config);
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360.js';

// Herramientas > Parámetros > E-Commerce (prueba nueva, 14-dic-2026). test.hgi360.com, AutPos, 8902.
// Valida los 9 parámetros (Datos Documentos, Tienda y Sincronizar Imágenes): nombres, solo lectura sin Editar y clic
// en modo edición sin dejar cambios. No pulsa Sincronizar. Inventario: Funciones/InventarioParametros360(PW).js (clave Ecommerce).

fixture `Parámetros - E-Commerce - Pos Web - Test Hgi360 Standard`
    .page(CONFIG_PARAMETROS.pagina)
    .beforeEach(antesDeCadaParametros)
    .afterEach(despuesDeCadaParametros);

test('Parámetros E-Commerce - nombres y parámetros clickeables - Pos Web - Test Hgi360 Standard', async t => {
    await conParametros360(t, async () => {
        await validarPestanaParametros360(t, 'Ecommerce');
    });
});
