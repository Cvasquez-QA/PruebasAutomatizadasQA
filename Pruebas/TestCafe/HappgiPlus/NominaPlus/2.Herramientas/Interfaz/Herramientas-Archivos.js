import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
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

const MENSAJE_RESULTADO_IMPORTACION = 'El archivo que se descargó contiene el resultado de la importación.';
const TABLA_EMPLEADOS = 'Empleados';
const EMPLEADO_CODIGO = '112233';
const ARCHIVO_EMPLEADOS = '_uploads_\\EstructuraEmpleados.xls';
const ARCHIVO_EMPLEADOS_ACTUALIZADO = '_uploads_\\EstructuraEmpleadosActualizado.xls';
const TABLA_CONCEPTOS_NOM = 'Conceptos Nom';
const CONCEPTO_CODIGO = '51';
const ARCHIVO_CONCEPTOS = '_uploads_\\ConceptosNom.xls';
const ARCHIVO_CONCEPTOS_ACTUALIZADO = '_uploads_\\ConceptosNomActualizado.xls';

async function ejecutarPruebaEmpleados(t, config, ingresar) {
    await ingresar(t, config);
    await abrirHerramientas(t, 'ARCHIVOS');
    await t
        .click('#txtTabla .dx-texteditor-input')
        ;
    await seleccionarOpcion(t, TABLA_EMPLEADOS);
    await t
        .click('#TxtArchivos_Operacion .dx-radiobutton-icon-dot')
        .click(Selector('#BtnRuta1 span').withText('Elija archivo excel'))
        .setFilesToUpload('#BtnRuta1 .dx-fileuploader-input', [ARCHIVO_EMPLEADOS])
        .click('#BtnArchivos_Generar .dx-icon.dx-icon-save')
        .expect((Selector('[class^="swal2-icon swal2-success swal2-animate-success-ico"]')).exists).ok('Ocurrió un error en el procesamiento del archivo plano')
        .click(Selector('button').withText('Aceptar').nth(1))
        .expect(Selector('#swal2-content').innerText).eql(MENSAJE_RESULTADO_IMPORTACION,'Ocurrió un error en la descarga del reporte')
        .click(Selector('button').withText('Aceptar').nth(1))
    await cerrarPestana(t);
    await abrirMaestros(t, 'EMPLEADOS');
    await t
        //Validación creación
        .typeText(Selector('#gridEmpleados .dx-texteditor-input'), EMPLEADO_CODIGO)
        .wait(3000)
        .expect(Selector('#gridEmpleados td').withText(EMPLEADO_CODIGO).exists).ok('No se encuentra el registro importado');
    await cerrarPestana(t);
    await abrirHerramientas(t, 'ARCHIVOS');
    await t
        //Se actualiza
        .click('#txtTabla .dx-texteditor-input')
        ;
    await seleccionarOpcion(t, TABLA_EMPLEADOS);
    await t
        .click('#TxtArchivos_Actualizar .dx-checkbox-icon')
        .click(Selector('#BtnRuta1 span').withText('Elija archivo excel'))
        .setFilesToUpload('#BtnRuta1 .dx-fileuploader-input', [ARCHIVO_EMPLEADOS_ACTUALIZADO])
        .click(Selector('#BtnArchivos_Generar span').withText('Generar'))
        .expect((Selector('[class^="swal2-icon swal2-success swal2-animate-success-ico"]')).exists).ok('Ocurrió un error en el procesamiento del archivo plano para la actualizacion')
        .click(Selector('button').withText('Aceptar').nth(1))
        .expect(Selector('#swal2-content').innerText).eql(MENSAJE_RESULTADO_IMPORTACION,'Ocurrió un error en la descarga del reporte de la actualizacion')
        .click(Selector('button').withText('Aceptar').nth(1))
    await cerrarPestana(t);
    await abrirMaestros(t, 'EMPLEADOS');
    await t
        //Validación actualización
        .typeText(Selector('#gridEmpleados .dx-texteditor-input'), EMPLEADO_CODIGO)
        .wait(3000)
        .expect(Selector('#gridEmpleados td').withText(EMPLEADO_CODIGO).exists).ok('No se encuentra el registro importado');
    await eliminarRegistroDesdeGrid(t, '#gridEmpleados');
    await t
        .wait(2000);
    await cerrarSesion(t);
}


const ejecutarPruebaConceptosNom = async (t, config, ingresar) => {
    await ingresar(t, config);
    await abrirHerramientas(t, 'ARCHIVOS');
    await t
        .click('#txtTabla .dx-texteditor-input')
        ;
    await seleccionarOpcion(t, TABLA_CONCEPTOS_NOM);
    await t
        .setFilesToUpload('#BtnRuta1 .dx-fileuploader-input', [ARCHIVO_CONCEPTOS])
        .click('#BtnArchivos_Generar .dx-icon.dx-icon-save')
        .expect((Selector('[class^="swal2-icon swal2-success swal2-animate-success-ico"]')).exists).ok('Ocurrió un error en el procesamiento del archivo plano')
        .click(Selector('button').withText('Aceptar').nth(1))
        .expect(Selector('#swal2-content').innerText).eql(MENSAJE_RESULTADO_IMPORTACION,'Ocurrió un error en la descarga del reporte')
        .click(Selector('button').withText('Aceptar').nth(1))
    await cerrarPestana(t);
    await abrirMaestros(t, 'CONCEPTOS');
    await t
        //Se valida la inserción
        .typeText('#gridConceptosNom .dx-texteditor-input', CONCEPTO_CODIGO)
        .wait(3000)
        .expect(Selector('#gridConceptosNom td').withText(CONCEPTO_CODIGO).exists).ok('No se encuentra el registro importado');
    await cerrarPestana(t);
    await abrirHerramientas(t, 'ARCHIVOS');
    await t
        //Se actualiza
        .click('#txtTabla .dx-texteditor-input')
        ;
    await seleccionarOpcion(t, TABLA_CONCEPTOS_NOM);
    await t
        .click('#TxtArchivos_Actualizar .dx-checkbox-icon')
        .click(Selector('#BtnRuta1 span').withText('Elija archivo excel'))
        .setFilesToUpload('#BtnRuta1 .dx-fileuploader-input', [ARCHIVO_CONCEPTOS_ACTUALIZADO])
        .click(Selector('#BtnArchivos_Generar span').withText('Generar'))
        .expect((Selector('[class^="swal2-icon swal2-success swal2-animate-success-ico"]')).exists).ok('Ocurrió un error en el procesamiento del archivo plano para la actualizacion')
        .click(Selector('button').withText('Aceptar').nth(1))
        .expect(Selector('#swal2-content').innerText).eql(MENSAJE_RESULTADO_IMPORTACION,'Ocurrió un error en la descarga del reporte de la actualizacion')
        .click(Selector('button').withText('Aceptar').nth(1))
    await cerrarPestana(t);
    await abrirMaestros(t, 'CONCEPTOS');
    await t
        //Se valida la actualización
        .typeText('#gridConceptosNom .dx-texteditor-input', CONCEPTO_CODIGO)
        .wait(3000)
        .expect(Selector('#gridConceptosNom td').withText(CONCEPTO_CODIGO).exists).ok('No se encuentra el registro importado');
    //Se elimina
    await eliminarRegistroDesdeGrid(t, '#gridConceptosNom');
    await t
        .wait(1000);
    await cerrarSesion(t);
};

fixture('Herramientas Archivos Happgi Nómina - Mi Happgi')
    .page(miHappgiNominaConfig.pagina);

test('Mi Happgi - Prueba archivos Empleados', async t => {
    await ejecutarPruebaEmpleados(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

test('Mi Happgi - Prueba Archivos ConceptosNom', async t => {
    await ejecutarPruebaConceptosNom(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture('Herramientas Archivos Happgi Nómina - Test Happgi')
    .page(testHappgiNominaConfig.pagina);

test('Test Happgi - Prueba archivos Empleados', async t => {
    await ejecutarPruebaEmpleados(t, testHappgiNominaConfig, ingresarAplicacion);
});

test('Test Happgi - Prueba Archivos ConceptosNom', async t => {
    await ejecutarPruebaConceptosNom(t, testHappgiNominaConfig, ingresarAplicacion);
});
