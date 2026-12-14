import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Formatos (Administrativo 360). Probado en vivo el 14-dic-2026 (8902, AutAdmin): crea el formato 1973
 * (1 - Documentos), cambia la descripción y lo elimina. Al guardar sale "Registro almacenado/actualizado con éxito" y
 * la pregunta "¿Deseas editar el diseño del formato?" (se responde Cancelar).
 * El formulario cambió: ya no tiene Imprime anexo, Tipo anexo, Transacción ni Documento de prueba, y el código es
 * #txtFormato_Id (antes #txtIntIdFormato). Las acciones de la fila son por aria-label (Ver/Editar Diseño/Editar/Eliminar).
 */
const MAESTRO = {
    modulo: 'Herramientas',
    opcion: 'Formatos',
    grid: '#PnlGridFormatos',
    btnNuevo: '#PnlGridFormatos .dx-icon-add',
    formulario: '#PnlGestionFormatos',
    btnGuardar: '#BtnGuardarFormato',
    codigo: '1973',
    crear: [
        { id: 'txtFormato_Id', valor: '1973' },
        { id: 'txtFormato_TipoFormato', lookup: '1' }, // 1 - Documentos
        { id: 'txtFormato_Descripcion', valor: 'midesc' }
    ],
    editar: [
        { id: 'txtFormato_Descripcion', valor: 'minuevadesc' }
    ],
    textoCreado: 'midesc',
    textoEditado: 'minuevadesc'
};

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await ejecutarCrudMaestroContable360(page, MAESTRO);
    await cerrarSesion360(page);
}

test.describe('Prueba Formatos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Formatos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba Formatos - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Formatos - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig);
    });
});
