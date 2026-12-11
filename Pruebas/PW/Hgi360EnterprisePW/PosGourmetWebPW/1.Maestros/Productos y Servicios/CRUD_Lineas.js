import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Lineas - test.hgi360.com (Maestros > productos).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360PW.js.
const MAESTRO = {
    maestro: 'Líneas', // en POS Gourmet el menú lo muestra con tilde
    grupo: 'productos',
    grid: 'gridLineas',
    guardar: 'BtnGuardarLinea_btn',
    campoCodigo: 'txtIdLinea',
    codigo: 'QALIN1',
    crear: [
        { id: 'txtLineas_Descripcion', valor: 'MiDescripciónLinea' },
        { id: 'chkLineas_VendedorDetalle', tipo: 'check' },
        { id: 'chkLineas_VerGrupo', tipo: 'check' },
        { id: 'txtLineas_Imagen', tipo: 'imagen', archivo: '_uploads_/ImagenQA.png', vistaPrevia: '#PnlImagenLinea img' }
    ],
    editar: [
        { id: 'txtLineas_Descripcion', valor: 'MiNuevaDescripciónLinea' }
    ],
    validarEditado: 'MiNuevaDescripciónLinea'
};

test.describe('Prueba Lineas - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Líneas Test Hgi360 - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
