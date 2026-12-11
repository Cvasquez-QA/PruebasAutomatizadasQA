import { Selector } from 'testcafe';
import { abrirMovimientos360, abrirTransaccion, cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../Funciones/HelpersHgi360Web.js';
import { hgiAdminConfig, hgiPosConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const TX = '0101';

const ejecutarPrueba = async (t, config) => {
    await ingresarAplicacion(t, config);
    await abrirMovimientos360(t, 'Documentos');

    await t.click('#ListagridDocumentos .dx-icon.dx-icon-add');
    await abrirTransaccion(t, TX);

    await t
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
        .expect(Selector('#Documento_ModalValidacionDIAN h5').withText('Validación Tercero').visible).ok('No está saliendo el control del tercero')
        .click(Selector('#Documento_ModalValidacionDIAN_BtnCancelar span').withText('Cancelar'))
        .wait(2000)
        .expect(Selector('.swal2-content div').withText('Tercero 222222222222 no existe, debe crearlo.').visible).ok('no salió el mensaje de 22222 no existe')
        .click(Selector('button').withText('Aceptar'))
        .wait(3000);

    await cerrarSesion360(t);
};

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `Prueba INC073 Mensaje Consumidor Final no Existe HGI360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('Prueba INC073 Mensaje Consumidor Final no Existe', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `Prueba INC073 Mensaje Consumidor Final no Existe HGI360 Pos`
//     .page(hgiPosConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('Prueba INC073 Mensaje Consumidor Final no Existe', async t => {
//     await ejecutarPrueba(t, hgiPosConfig);
// });

// [02-nov-2026] Esta inconsistencia solo tenía pruebas en ambientes que no son de test (hgi360.com / mi): quedaron comentadas arriba.
// Para que TestCafe no falle por "archivo sin pruebas" se deja este fixture desactivado.
fixture.skip `INC073-MensajeConsumidorFinalNoExiste - sin pruebas en ambientes de test`;

test('INC073-MensajeConsumidorFinalNoExiste - sin pruebas en ambientes de test', async () => {});
