import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirHerramientas,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    rutaArchivo,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const MENSAJE_RESULTADO_IMPORTACION = 'El archivo que se descargó contiene el resultado de la importación.';
const TABLA_EMPLEADOS = 'Empleados';
const EMPLEADO_CODIGO = '112233';
const ARCHIVO_EMPLEADOS = '_uploads_\\EstructuraEmpleados.xls';
const ARCHIVO_EMPLEADOS_ACTUALIZADO = '_uploads_\\EstructuraEmpleadosActualizado.xls';
const TABLA_CONCEPTOS_NOM = 'Conceptos Nom';
const CONCEPTO_CODIGO = '51';
const ARCHIVO_CONCEPTOS = '_uploads_\\ConceptosNom.xls';
const ARCHIVO_CONCEPTOS_ACTUALIZADO = '_uploads_\\ConceptosNomActualizado.xls';

async function ejecutarPruebaEmpleados(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'ARCHIVOS');
    await page.locator('#txtTabla .dx-texteditor-input').first().click();
    await seleccionarOpcion(page, TABLA_EMPLEADOS);
    await page.locator('#TxtArchivos_Operacion .dx-radiobutton-icon-dot').first().click();

    await page
        .locator('#BtnRuta1 span')
        .filter({
            hasText: 'Elija archivo excel'
        })
        .first()
        .click();

    await page
        .locator('#BtnRuta1 .dx-fileuploader-input')
        .first()
        .setInputFiles([rutaArchivo(ARCHIVO_EMPLEADOS)]);
    await page.locator('#BtnArchivos_Generar .dx-icon.dx-icon-save').first().click();

    await expect(
        page.locator('[class^="swal2-icon swal2-success swal2-animate-success-ico"]').first(),
        'Ocurrió un error en el procesamiento del archivo plano'
    ).toBeAttached();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await expect(page.locator('#swal2-content').first(), 'Ocurrió un error en la descarga del reporte').toHaveText(
        MENSAJE_RESULTADO_IMPORTACION
    );

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'EMPLEADOS');

    await escribir(page.locator('#gridEmpleados .dx-texteditor-input'), EMPLEADO_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridEmpleados td')
            .filter({
                hasText: EMPLEADO_CODIGO
            })
            .first(),
        'No se encuentra el registro importado'
    ).toBeAttached();

    await cerrarPestana(page);
    await abrirHerramientas(page, 'ARCHIVOS');
    await page.locator('#txtTabla .dx-texteditor-input').first().click();
    await seleccionarOpcion(page, TABLA_EMPLEADOS);
    await page.locator('#TxtArchivos_Actualizar .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnRuta1 span')
        .filter({
            hasText: 'Elija archivo excel'
        })
        .first()
        .click();

    await page
        .locator('#BtnRuta1 .dx-fileuploader-input')
        .first()
        .setInputFiles([rutaArchivo(ARCHIVO_EMPLEADOS_ACTUALIZADO)]);

    await page
        .locator('#BtnArchivos_Generar span')
        .filter({
            hasText: 'Generar'
        })
        .first()
        .click();

    await expect(
        page.locator('[class^="swal2-icon swal2-success swal2-animate-success-ico"]').first(),
        'Ocurrió un error en el procesamiento del archivo plano para la actualizacion'
    ).toBeAttached();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await expect(
        page.locator('#swal2-content').first(),
        'Ocurrió un error en la descarga del reporte de la actualizacion'
    ).toHaveText(MENSAJE_RESULTADO_IMPORTACION);

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'EMPLEADOS');

    await escribir(page.locator('#gridEmpleados .dx-texteditor-input'), EMPLEADO_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridEmpleados td')
            .filter({
                hasText: EMPLEADO_CODIGO
            })
            .first(),
        'No se encuentra el registro importado'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridEmpleados');
    await page.waitForTimeout(2000);
    await cerrarSesion(page);
}

const ejecutarPruebaConceptosNom = async (page, config, ingresar) => {
    await ingresar(page, config);
    await abrirHerramientas(page, 'ARCHIVOS');
    await page.locator('#txtTabla .dx-texteditor-input').first().click();
    await seleccionarOpcion(page, TABLA_CONCEPTOS_NOM);
    await page
        .locator('#BtnRuta1 .dx-fileuploader-input')
        .first()
        .setInputFiles([rutaArchivo(ARCHIVO_CONCEPTOS)]);
    await page.locator('#BtnArchivos_Generar .dx-icon.dx-icon-save').first().click();

    await expect(
        page.locator('[class^="swal2-icon swal2-success swal2-animate-success-ico"]').first(),
        'Ocurrió un error en el procesamiento del archivo plano'
    ).toBeAttached();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await expect(page.locator('#swal2-content').first(), 'Ocurrió un error en la descarga del reporte').toHaveText(
        MENSAJE_RESULTADO_IMPORTACION
    );

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'CONCEPTOS');

    await escribir(page.locator('#gridConceptosNom .dx-texteditor-input'), CONCEPTO_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridConceptosNom td')
            .filter({
                hasText: CONCEPTO_CODIGO
            })
            .first(),
        'No se encuentra el registro importado'
    ).toBeAttached();

    await cerrarPestana(page);
    await abrirHerramientas(page, 'ARCHIVOS');
    await page.locator('#txtTabla .dx-texteditor-input').first().click();
    await seleccionarOpcion(page, TABLA_CONCEPTOS_NOM);
    await page.locator('#TxtArchivos_Actualizar .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnRuta1 span')
        .filter({
            hasText: 'Elija archivo excel'
        })
        .first()
        .click();

    await page
        .locator('#BtnRuta1 .dx-fileuploader-input')
        .first()
        .setInputFiles([rutaArchivo(ARCHIVO_CONCEPTOS_ACTUALIZADO)]);

    await page
        .locator('#BtnArchivos_Generar span')
        .filter({
            hasText: 'Generar'
        })
        .first()
        .click();

    await expect(
        page.locator('[class^="swal2-icon swal2-success swal2-animate-success-ico"]').first(),
        'Ocurrió un error en el procesamiento del archivo plano para la actualizacion'
    ).toBeAttached();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await expect(
        page.locator('#swal2-content').first(),
        'Ocurrió un error en la descarga del reporte de la actualizacion'
    ).toHaveText(MENSAJE_RESULTADO_IMPORTACION);

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'CONCEPTOS');

    await escribir(page.locator('#gridConceptosNom .dx-texteditor-input'), CONCEPTO_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridConceptosNom td')
            .filter({
                hasText: CONCEPTO_CODIGO
            })
            .first(),
        'No se encuentra el registro importado'
    ).toBeAttached();

    //Se elimina
    await eliminarRegistroDesdeGrid(page, '#gridConceptosNom');
    await page.waitForTimeout(1000);
    await cerrarSesion(page);
};

test.describe('Herramientas Archivos Happgi Nómina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba archivos Empleados', async ({ page }) => {
        await ejecutarPruebaEmpleados(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });

    test('Mi Happgi - Prueba Archivos ConceptosNom', async ({ page }) => {
        await ejecutarPruebaConceptosNom(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Herramientas Archivos Happgi Nómina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba archivos Empleados', async ({ page }) => {
        await ejecutarPruebaEmpleados(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });

    test('Test HappgiLite - Prueba Archivos ConceptosNom', async ({ page }) => {
        await ejecutarPruebaConceptosNom(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
