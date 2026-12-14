import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parametros Año (Administrativo 360). Grabado en vivo el 14-dic-2026 (8902, AutAdmin).
 * Ver el comentario de la versión PW (AdministrativoWebPW/4.Herramientas/Administracion/ParametrosAñoAdmin.js).
 */
const ANO = '2023';
const MAYORES_QUE_CERO = ['Adm', 'Con', 'SalaMini', 'AuxTransporte', 'ValorUVT', 'Pension', 'Sena', 'Salud', 'Ccf', 'Ibcf', 'PensionE', 'SaludE'];
const EN_CERO = ['Esap', 'MinEdu'];

const numero = texto => Number(String(texto).replace(/[%\s]/g, '').replace(/\./g, '').replace(',', '.'));
const valorCampo = async campo => numero(await Selector(`#txtParametrosAno_${campo} .dx-texteditor-input`).value);

async function validarValoresPorDefecto(t) {
    await t.click(Selector('#BtnCargarParametrosAno_btn').filterVisible());
    const inicio = Date.now();
    while (!(await valorCampo('Adm') > 0) && Date.now() - inicio < 15000) await t.wait(500);
    for (const campo of MAYORES_QUE_CERO) {
        await t.expect(await valorCampo(campo)).gt(0, `${campo} debería ser mayor que 0`);
    }
    for (const campo of EN_CERO) {
        await t.expect(await valorCampo(campo)).eql(0, `${campo} debería estar en 0`);
    }
}

const MAESTRO = {
    modulo: 'Herramientas',
    opcion: 'Parametros Año',
    grid: '#PnlGridParametrosAno',
    btnNuevo: '#BtnNuevoParametrosAno',
    formulario: '#PnlGestionParametrosAno',
    btnGuardar: '#BtnGuardarParametrosAno_btn',
    codigo: ANO,
    crear: [{ id: 'txtParametrosAno_Ano', valor: ANO }],
    antesDeGuardar: validarValoresPorDefecto,
    editar: [{ id: 'txtParametrosAno_ValorUVT', valor: '42413' }],
    textoCreado: ANO,
    textoEditado: ANO
};

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
}

fixture `Prueba ParametrosAño - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba CRUD y valores por defecto ParametrosAño - Test Hgi360', async t => {
    await ejecutarPrueba(t, testAdminConfig);
});

fixture `Prueba ParametrosAño - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba CRUD y valores por defecto ParametrosAño - Hgi360 Admin', async t => {
    await ejecutarPrueba(t, hgiAdminConfig);
});
