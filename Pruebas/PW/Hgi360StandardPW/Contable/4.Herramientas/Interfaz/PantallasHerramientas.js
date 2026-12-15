import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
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

test.describe('Prueba Pantallas Herramientas Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Pantallas Herramientas Contable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
