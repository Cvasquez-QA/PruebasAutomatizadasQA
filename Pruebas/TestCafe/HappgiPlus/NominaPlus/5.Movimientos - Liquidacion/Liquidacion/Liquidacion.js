import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirMovimiento,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi
} from '../../../../../../Funciones/HelpersHappgi.js';

const probarMovimientoLiquidacion = async (t, config, ingresar) => {
    await ingresar(t, config);
    await abrirMovimiento(t, 'LIQUIDACION');
    await t
        .click('#TxtLiquidacionNom_Empleado .dx-lookup-field')
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), config.idEmpleado)
        .wait(2000)
        .click(Selector('div').withText(`${config.idEmpleado} - ${config.nombreEmpleado}`).nth(9))
        .wait(2000)
        .expect(Selector('#gridLiquidacionEmpleado td').exists).ok('no se ha liquidado u ocurrió un error con este usuario')
        ;
    await cerrarSesion(t);
};

fixture('Prueba Movimiento Liquidacion Happgi Nomina - Mi Happgi')
    .page(miHappgiNominaConfig.pagina);

test('Mi Happgi - Prueba Movimiento liquidacion', async t => {
    await probarMovimientoLiquidacion(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture('Prueba Movimiento Liquidacion Happgi Nomina - Test Happgi')
    .page(testHappgiNominaConfig.pagina);

test('Test Happgi - Prueba Movimiento liquidacion', async t => {
    await probarMovimientoLiquidacion(t, testHappgiNominaConfig, ingresarAplicacion);
});
