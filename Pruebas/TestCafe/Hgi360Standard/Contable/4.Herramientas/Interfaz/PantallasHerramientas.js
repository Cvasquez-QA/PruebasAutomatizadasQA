import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Herramientas (Datos Externos: Importar/Exportar, Interfaz Cloud; Generales: Generador de Reportes; Interfaces: Nómina, Parámetros Nómina). Controles leídos en vivo el 14-dic-2026 (8901, AutContable). No importa, no conecta ni genera.
 * Prueba de humo (nueva, 14-dic-2026, HGI360 Standard 8901): abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Importar/Exportar",
        "titulo": "Importe o exporte datos contables",
        "elementos": [
            "#RgrTipoOperacion",
            "#BtnGenerar"
        ]
    },
    {
        "modulo": "Herramientas",
        "opcion": "Interfaz Cloud",
        "titulo": "Conecte con el servicio cloud",
        "elementos": [
            "#frmInterfazCloudCon",
            "#txtInterfazCloud_Usuario",
            "#btnInterfazCloud_Conectar"
        ]
    },
    {
        "modulo": "Herramientas",
        "opcion": "Generador de Reportes",
        "elementos": [
            "#gridGenRep_Informes",
            "#BtnNuevoGenRep"
        ]
    },
    {
        "modulo": "Herramientas",
        "opcion": "Nómina",
        "tarjeta": "Interfaces",
        "titulo": "interfaz contable de nómina",
        "elementos": [
            "#frmAdmInterfazNomina",
            "#txtAdmInterfazNomina_Tipo",
            "#txtAdmInterfazNomina_Comprobante"
        ]
    },
    {
        "modulo": "Herramientas",
        "opcion": "Parámetros Nómina",
        "titulo": "parámetros contables de nómina",
        "elementos": [
            "#txtIPrmNomina_Tipo",
            "#gridIPrmNomina"
        ]
    }
];

fixture `Prueba Pantallas Herramientas Contable - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Pantallas Herramientas Contable - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testContable8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
