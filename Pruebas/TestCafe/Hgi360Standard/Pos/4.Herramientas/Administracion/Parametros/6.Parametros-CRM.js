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

// Herramientas > Parámetros > CRM (prueba nueva, 29-oct-2026). test.hgi360.com, AutPos, 8902.
// Valida los 24 parámetros (Oportunidades, Agenda, Casos y Parámetros por defecto): que existan con su nombre,
// que sin Editar estén en solo lectura y que en modo edición respondan al clic sin dejar cambios.
// Las descripciones de Fecha 1..4 no tienen etiqueta propia (van al lado de cada casilla Fecha N).

fixture `Parámetros - CRM - Pos Web - Test Hgi360 Standard`
    .page(CONFIG_PARAMETROS.pagina)
    .beforeEach(antesDeCadaParametros)
    .afterEach(despuesDeCadaParametros);

test('Parámetros CRM - nombres y parámetros clickeables - Pos Web - Test Hgi360 Standard', async t => {
    await conParametros360(t, async () => {
        await validarPestanaParametros360(t, 'CRM');
    });
});
