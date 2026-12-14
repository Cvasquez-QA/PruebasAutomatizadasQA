import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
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

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
}

fixture `Prueba Formatos - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Formatos - Test Hgi360', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});

fixture `Prueba Formatos - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Formatos - Hgi360 Admin', async t => {
    await ejecutarPrueba(t, hgiAdminConfig);
});
