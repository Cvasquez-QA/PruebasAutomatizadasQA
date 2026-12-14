import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Herramientas > Perfiles > Cambio Periodo. Revisado en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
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

fixture `Prueba Cambio Periodo Gourmet - Test Hgi360`
    .page(testGourmetConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Cambio Periodo Gourmet - Test Hgi360', async t => {
    await ingresarAplicacion(t, testGourmetConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
