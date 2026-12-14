import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Standard (8901): creada el 14-dic-2026 a partir de la versión de POS/PH; pantalla e ids revisados en vivo en 8901 (AutAdmin).
 * POS > Herramientas > Perfiles > Cambio Periodo. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre Cambio Periodo y valida perfil, año, periodo, modo y empresa. No guarda (cambiar el periodo afecta a los demás usuarios del perfil).
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Cambio Periodo",
        "titulo": "Registre o modifique la información del periodo",
        "elementos": [
            "#TxtCambioPeriodoPerfil_Perfil",
            "#TxtCambioPeriodoPerfil_Anyo",
            "#TxtCambioPeriodoPerfil_Periodo",
            "#TxtCambioPeriodoPerfil_ModoCon",
            "#TxtCambioPeriodoPerfil_Empresa",
            "#BtnGuardarCambioPeriodoPerfil"
        ]
    }
];

fixture `Prueba Cambio Periodo Admin - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Cambio Periodo Admin - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testAdmin8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
