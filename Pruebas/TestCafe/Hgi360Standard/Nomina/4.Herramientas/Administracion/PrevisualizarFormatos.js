import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Herramientas > Administración > Previsualizar Formatos. Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Herramientas", "opcion": "Previsualizar Formatos", "titulo": "Genere una vista previa del formato", "elementos": ["#txtPrevisualizarFormatos_TipoFormato", "#txtPrevisualizarFormatos_Formato", "#BtnPrevisualizarFormatos_Ver"]}
];

fixture `Prueba Previsualizar Formatos Nomina - Test Hgi360 Standard`
    .page(testNomina8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Previsualizar Formatos Nomina - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testNomina8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
