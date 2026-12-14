import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Contable (14-dic-2026): las opciones del árbol de permisos son 24 (Contabilidad) y 24201-24206 (Maestros); en
// Administrativo eran 23/231xx. Revisado en vivo con el perfil 0001. La lista de usuarios falla con
// "Método no encontrado ...ConsultaInactivos()" (hallazgo del ERP), así que Permisos x Usuario falla mientras siga.
// Se busca por el código: la descripción depende de si la prueba de Perfiles alcanzó a editarla
const PERFIL = '0001 - ';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'PERMISOS X PERFIL');
        await t
            .wait(3000)
            .click('#PermisosPerfil_Perfil .dx-lookup-field')
            ;
    await seleccionarOpcion(t, PERFIL);
    await t
            .wait(3000)
            .click(Selector('#treeListOpcionesPermisosPerfil .dx-treelist-empty-space.dx-treelist-collapsed'))
            .click('#Consultar_Perfil_24 .dx-checkbox-icon')
            .click('#Editar_Perfil_24201 .dx-checkbox-icon')
            .click('#Crear_Perfil_24202 .dx-checkbox-icon')
            .click('#Eliminar_Perfil_24203 .dx-checkbox-icon')
            .click('#Anular_Perfil_24204 .dx-checkbox-icon')
            .click('#Imprimir_Perfil_24205 .dx-checkbox-icon')
            .click('#Gestion_Perfil_24206 .dx-checkbox-icon')
            .click('#Servicios_Perfil_24201 .dx-checkbox-icon')
            .click(Selector('#BtnGuardarPermisosPerfil span').withText('Guardar'))
            .click(Selector('button').withText('Aceptar'))
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Herramientas Permisos - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Prueba Herramientas - Permisos x Perfil - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiContableConfig, ingresarAplicacion);
});

// fixture `Prueba Herramientas Permisos - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Herramientas - Permisos x Perfil - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
