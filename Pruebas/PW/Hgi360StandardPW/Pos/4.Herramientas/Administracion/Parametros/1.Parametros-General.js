import { test } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360 as conParametrosBase360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametros360PW.js';
import { testPosWeb8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testPosWeb8901Config)
const conParametros360 = (page, cuerpo) => conParametrosBase360(page, cuerpo, testPosWeb8901Config);
import { validarPestanaParametros360, cambiarGuardarYRestaurar360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros, pestañas General y Administrativo (Inventarios, Cartera, Documentos).
// test.hgi360.com, AutPos, 8902. Revisado en el navegador el 29-oct-2026.
//  - Nombres: valida que existan todos los parámetros con su etiqueta, sección y opciones; que sin Editar estén en
//    solo lectura y que en modo edición respondan al clic sin dejar cambios (Guardar sigue deshabilitado).
//  - Guardar: cambia algunos parámetros, guarda, valida lo guardado y restaura los valores originales.
// Antes las pruebas usaban ids que ya no existen (#txt_lista_..., iframes, "Sí" del aviso viejo) y restauraban
// valores fijos en vez de los que había. Ya no se cambia el Modo Contable (afecta toda la contabilidad).

test.describe('Parámetros - General y Administrativo - Pos Web - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros General - nombres y parámetros clickeables - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Admin');
        });
    });

    test('Parámetros Administrativo (Inventarios, Cartera, Documentos) - nombres y parámetros clickeables - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Administrativo');
        });
    });

    test('Parámetros General - guardar y restaurar - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await cambiarGuardarYRestaurar360(page, 'Admin', null, [
                { id: 'TxtPrm_General_StrFormatoIValor', tipo: 'texto', valor: 'n1', alterno: 'n3' },
                { id: 'TxtPrm_AdminGeneral_StrFormatoCantidad', tipo: 'texto', valor: 'n2', alterno: 'n4' },
                { id: 'TxtParametrosGenerales_GenMaestros_LogoEnInformes', tipo: 'check' }
            ]);
        });
    });

    test('Parámetros Administrativo > Inventarios - guardar y restaurar - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await cambiarGuardarYRestaurar360(page, 'Administrativo', 'tabs_parametrosAdmin_Inventarios', [
                { id: 'TxtParametrosGenerales_StrNombreLote', tipo: 'texto', valor: 'LoteQA', alterno: 'LoteQA2' },
                { id: 'TxtParametrosGenerales_KardexPorDefecto', tipo: 'check' }
            ]);
        });
    });

    test('Parámetros Administrativo > Cartera - guardar y restaurar - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await cambiarGuardarYRestaurar360(page, 'Administrativo', 'tabs_parametrosAdmin_Cartera', [
                { id: 'TxtParametrosGenerales_DiasBloqueo', tipo: 'texto', valor: '30', alterno: '31' },
                { id: 'TxtParametrosGenerales_ControlDias', tipo: 'radio', valor: 'Alerta', alterno: 'Bloqueo' }
            ]);
        });
    });

    test('Parámetros Administrativo > Documentos - guardar y restaurar - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await cambiarGuardarYRestaurar360(page, 'Administrativo', 'tabs_parametrosAdmin_Documentos', [
                { id: 'TxtParametrosGenerales_StrDescSerie', tipo: 'texto', valor: 'SerieQA', alterno: 'SerieQA2' },
                { id: 'TxtParametrosGenerales_StrDescSerie1', tipo: 'texto', valor: 'Serie1QA', alterno: 'Serie1QA2' },
                { id: 'TxtParametrosGenerales_IntDescLista', tipo: 'check' }
            ]);
        });
    });
});
