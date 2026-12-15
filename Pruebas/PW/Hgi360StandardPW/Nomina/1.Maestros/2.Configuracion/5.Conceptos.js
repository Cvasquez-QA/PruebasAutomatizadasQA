import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Conceptos de nómina - test.hgi360.com (Nómina > Maestros > Configuración). Datos de NominaHgi360Legacy.
// Ids del formulario tomados en el navegador el 03-nov-2026. Un concepto de tipo Deducción necesita
// un código DIAN de deducción (en legacy se corregía después del primer guardado).
const MAESTRO = {
    maestro: 'Conceptos',
    grid: 'gridConceptosNom',
    guardar: 'BtnGuardarConceptosNom_btn',
    campoCodigo: 'txtConceptosNom_StrIdConcepto',
    codigo: 'CodigoConceptoNom',
    crear: [
        { id: 'txtConceptosNom_StrDescripcion', valor: 'DescConc' },
        { id: 'txtConceptosNom_StrCodigoDian', tipo: 'lookup', filtro: 'Anticipo', opcion: /^\s*Anticipo - Anticipos de N/ },
        { id: 'txtConceptosNom_IntFormaLiquida', tipo: 'lookup', opcion: 'Salario Básico' },
        { id: 'txt_lista_ConceptosNomTipoConcepto', tipo: 'lookup', opcion: 'Deducción' },
        { id: 'txtConceptosNom_IntPeriodicidad', valor: '1' },
        { id: 'txtConceptosNom_IntPrioridad', valor: '1' },
        { id: 'txtConceptosNom_StrPeriodicidad', tipo: 'lookup', opcion: 'Mensual' },
        { id: 'txtConceptosNom_IntGrupo', tipo: 'lookup', opcion: 'Aportes Salud' },
        { id: 'txtConceptosNom_IntTipoAusentismo', tipo: 'lookup', opcion: 'Enfermedad' },
        { id: 'txtConceptosNom_IntRestaHorasBase', tipo: 'check' }
    ],
    editar: [
        { id: 'txtConceptosNom_StrDescripcion', valor: 'NuevaDescConc' }
    ],
    validarEditado: 'NuevaDescConc'
};

test.describe('Prueba 5.Conceptos Nom Hgi360 Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba Conceptos Nom CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testNomina8901Config, MAESTRO);
    });
});
