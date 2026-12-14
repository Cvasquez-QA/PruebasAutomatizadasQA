import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


/**
 * Contable > Herramientas > Archivos (test.happgi.com, empresa 8902, AutContable). Portada de AdministrativoPlus
 * el 14-dic-2026. En Contable la lista de tablas trae Terceros y PlanContable (no Productos), así que la prueba de
 * Productos se cambió por Plan de Cuentas (archivo NIIF, la empresa 8902 está en modo NIIF; cuenta 1106).
 * Hallazgos del 14-dic-2026: el grid de Terceros muestra "System.Web.Http.HttpError" y el de Plan de Cuentas
 * "Método no encontrado ...ConsultaInactivos()", así que la validación posterior a la importación falla
 * mientras el ERP tenga esos errores. El filtro del grid del plan (columna Cuenta) no se pudo revisar en vivo por ese error.
 */
const TABLA_TERCEROS = 'Terceros';
const TABLA_PLAN = 'PlanContable';
const ARCHIVO_TERCEROS = '_uploads_\\PruebaEstructuraTerceros.xls';
const ARCHIVO_TERCEROS_ACTUALIZADO = '_uploads_\\PruebaEstructuraTercerosActualizado.xls';
const TERCERO_CODIGO_1 = '112233';
const TERCERO_CODIGO_2 = '123123';
const ARCHIVO_PLAN = '_uploads_\\PruebaEstructuraPlandeCuentasNIIF.xls';
const ARCHIVO_PLAN_ACTUALIZADO = '_uploads_\\PruebaEstructuraPlandeCuentasNIIFActualizado.xls';
const CUENTA = '1106';
const CUENTA_DESCRIPCION_ACTUALIZADA = 'PruebaPlanCuentaNIIFActualizado';
const MENSAJE_IMPORTACION = 'El archivo que se descargó contiene el resultado de la importación.';

const filtroTerceros = Selector('#gridTerceros .dx-texteditor-input').nth(1);
const btnAceptar = Selector('button').withText('Aceptar');
const iconoExito = Selector('[class^="swal2-icon swal2-success swal2-animate-success-ico"]');

async function importarArchivo(t, tabla, archivo, actualizar = false) {
    await abrirHerramientas(t, 'ARCHIVOS');
    await t
        .click('#txtTabla .dx-texteditor-input')
        ;
    await seleccionarOpcion(t, tabla);

    if (actualizar) {
        await t.click('#TxtArchivos_Actualizar .dx-checkbox-icon');
    }

    await t
        .click(Selector('#BtnRuta1 span').withText('Elija archivo excel'))
        .setFilesToUpload('#BtnRuta1 .dx-fileuploader-input', [archivo])
        .click(Selector('#BtnArchivos_Generar span').withText('Generar'))
        .expect(iconoExito.exists)
        .ok(actualizar
            ? 'Ocurrió un error en el procesamiento del archivo plano para la actualizacion'
            : 'Ocurrió un error en el procesamiento del archivo plano')
        .click(btnAceptar)
        .expect(Selector('#swal2-content').innerText)
        .eql(
            MENSAJE_IMPORTACION,
            actualizar
                ? 'Ocurrió un error en la descarga del reporte de la actualizacion'
                : 'Ocurrió un error en la descarga del reporte'
        )
        .click(btnAceptar);
}

async function filtrarYValidarTercero(t, codigo) {
    await t
        .click(filtroTerceros)
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(filtroTerceros, codigo)
        .wait(3000)
        .expect(Selector('#gridTerceros td').withText(codigo).exists)
        .ok(`No se encuentra el registro importado ${codigo}`);
}

async function ejecutarPruebaTerceros(t, config, ingresar) {
    await ingresar(t, config);

    await importarArchivo(t, TABLA_TERCEROS, ARCHIVO_TERCEROS);
    await cerrarPestana(t);

    await abrirMaestros(t, 'TERCEROS');
    await filtrarYValidarTercero(t, TERCERO_CODIGO_1);
    await filtrarYValidarTercero(t, TERCERO_CODIGO_2);
    await cerrarPestana(t);

    await importarArchivo(t, TABLA_TERCEROS, ARCHIVO_TERCEROS_ACTUALIZADO, true);
    await cerrarPestana(t);

    await abrirMaestros(t, 'TERCEROS');
    await filtrarYValidarTercero(t, TERCERO_CODIGO_1);
    await eliminarRegistroDesdeGrid(t, '#gridTerceros');
    await t.wait(3000);
    await filtrarYValidarTercero(t, TERCERO_CODIGO_2);
    await eliminarRegistroDesdeGrid(t, '#gridTerceros');
    await t.wait(2000);

    await cerrarPestana(t);
    await cerrarSesion(t);
}

async function validarCuenta(t, texto) {
    await abrirMaestros(t, 'Plan de Cuentas');
    await t
        .typeText(Selector('#gridPlanContable .dx-texteditor-input').nth(0), CUENTA, { replace: true })
        .wait(3000)
        .expect(Selector('#gridPlanContable tr.dx-data-row').withText(CUENTA).withText(texto).with({ timeout: 15000 }).exists)
        .ok(`No se encuentra la cuenta importada ${CUENTA} (${texto})`);
}

async function ejecutarPruebaPlanCuentas(t, config, ingresar) {
    await ingresar(t, config);

    await importarArchivo(t, TABLA_PLAN, ARCHIVO_PLAN);
    await cerrarPestana(t);
    await validarCuenta(t, CUENTA);
    await cerrarPestana(t);

    await importarArchivo(t, TABLA_PLAN, ARCHIVO_PLAN_ACTUALIZADO, true);
    await cerrarPestana(t);
    await validarCuenta(t, CUENTA_DESCRIPCION_ACTUALIZADA);
    await eliminarRegistroDesdeGrid(t, '#gridPlanContable');
    await t.wait(2000);

    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture `Prueba Archivos - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Prueba Archivos Terceros - Test Happgi', async t => {
    await ejecutarPruebaTerceros(t, testHappgiContableConfig, ingresarAplicacion);
});

test('Prueba Archivos Plan de Cuentas - Test Happgi', async t => {
    await ejecutarPruebaPlanCuentas(t, testHappgiContableConfig, ingresarAplicacion);
});

// fixture `Prueba Archivos - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Archivos Terceros - MiHappgi', async t => {
//     await ejecutarPruebaTerceros(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });

