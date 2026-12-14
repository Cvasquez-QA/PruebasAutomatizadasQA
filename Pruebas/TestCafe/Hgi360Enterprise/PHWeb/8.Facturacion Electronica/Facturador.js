import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPhConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Facturación Electrónica > Facturador. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Prueba de humo: abre el Facturador y valida transacción, pestañas Envío/Consulta y botones; no consulta ni envía a la DIAN.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Facturación Electrónica",
        "opcion": "Facturador",
        "titulo": "Consulte y envíe sus documentos electrónicos",
        "elementos": [
            "#Documentos_Electronicos_Transaccion",
            "#tabs_documento_Envio",
            "#tabs_documento_Consulta",
            "#BtnConsultarDocumentosElectronicos",
            "#BtnEnvioDian"
        ]
    }
];

fixture `Prueba Facturador PH - Test Hgi360`
    .page(testPhConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Facturador PH - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPhConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
