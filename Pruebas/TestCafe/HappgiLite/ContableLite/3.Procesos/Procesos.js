import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion,
    abrirProcesos
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Procesos. Revisado en vivo el 14-dic-2026 (empresa 8901, AutContable).
 * Actualiza Movimiento se ejecuta al hacer clic en el menú (no abre pestaña ni pide confirmación) y responde
 * "Proceso realizado con éxito.". Cierre Anual abre una pantalla: solo se validan sus controles, no se genera el cierre.
 * Reemplaza TodosProcesos.js, que ejecutaba procesos de Administrativo (Cartera, Pedidos, Inventario) que Contable no tiene.
 */

fixture `Procesos Contable - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Procesos Actualiza Movimiento - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await abrirProcesos(t, 'Actualiza Movimiento');
    await t.switchToMainWindow();
    const aviso = Selector('.swal2-popup').filterVisible();
    await t
        .expect(aviso.with({ timeout: 60000 }).exists).ok('Actualiza Movimiento no mostró el aviso de resultado')
        .expect(aviso.innerText).match(/realizado con [eé]xito/i, 'Actualiza Movimiento no terminó con éxito')
        .click(aviso.find('button.swal2-confirm'));
    await cerrarSesion(t);
});

test('Procesos Cierre Anual - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await validarPantallaHappgi(t, { modulo: 'Procesos', opcion: 'Cierre Anual', elementos: ['#gridCierreAnual', '#txt_lista_CierreAnualGrupo', '#txt_lista_CierreAnualComprobante', '#txtCierreAnual_Documento', '#txtCierreAnual_Fecha', '#txt_lista_CierreAnualTercero', '#BtnGenerarCierreAnual'] });
    await cerrarSesion(t);
});
