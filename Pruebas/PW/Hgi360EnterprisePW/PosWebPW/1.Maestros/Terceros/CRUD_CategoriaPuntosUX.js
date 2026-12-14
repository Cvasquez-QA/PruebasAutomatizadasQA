import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Terceros > Categoria Puntos. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPos): crea la categoría QA, edita la descripción y la elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en POS.
 */
const MAESTRO = {
    "opcion": "Categoria Puntos",
    "grid": "#PnlGridCategoriaPuntos",
    "btnNuevo": "#BtnNuevoCategoriaPuntos",
    "formulario": "#PnlGestionCategoriaPuntos",
    "btnGuardar": "#BtnGuardarCategoriaPuntos_btn",
    "codigo": "QA CATEGORIA PRUEBA",
    "crear": [
        {
            "id": "txtCategoriaPuntos_StrIdCategoriaPuntos",
            "valor": "QA"
        },
        {
            "id": "txtCategoriaPuntos_StrDescripcion",
            "valor": "QA CATEGORIA PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtCategoriaPuntos_StrDescripcion",
            "valor": "QA CATEGORIA PRUEBA EDITADA"
        }
    ],
    "textoCreado": "QA CATEGORIA PRUEBA",
    "textoEditado": "QA CATEGORIA PRUEBA EDITADA"
};

test.describe('Prueba Categoria Puntos Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Categoria Puntos Pos CRUD - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
