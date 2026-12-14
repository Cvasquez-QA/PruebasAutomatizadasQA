import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirNominaE,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi
} from '../../../../../Funciones/HelpersHappgi.js';

const AMBIENTE_HABILITACION = '2 - Habilitación';
const ID_SET_ENVIO = '1';
const ID_SET_CONSULTA = '2';

const probarEnvioNominaE = async (t, config, ingresar) => {
    await ingresar(t, config);
    await abrirNominaE(t, 'ENVIO');
    await t
        .click('#Documentos_Electronicos_Ambiente .dx-lookup-field')
        .click(Selector('div').withText(AMBIENTE_HABILITACION).nth(9))
        .typeText('#Documentos_NominaElectronica_IdSetDian_Cursor', ID_SET_ENVIO)
        .click(Selector('#DocumentosNominaElectronicaConsultaController div').withText('Cargar').nth(5))
        .wait(2000)
        .typeText('#ListagridDocumentosNominaElectronica .dx-texteditor-input', config.idEmpleado)
        .wait(2000)
        .click(Selector('#ListagridDocumentosNominaElectronica .dx-checkbox-icon'))
        .click(Selector('#BtnEnvioDianEnvios div').withText('Enviar'))
        .wait(3000);
    await cerrarPestana(t);
    await abrirNominaE(t, 'ENVIO');
    await t
        .wait(2000)
        .click('#tabs_documento_Consulta')
        .click('#Documentos_Electronicos_Ambiente .dx-lookup-field')
        .click(Selector('div').withText(AMBIENTE_HABILITACION).nth(9))
        .typeText(Selector('#Documentos_NominaElectronica_IdSetDian_Cursor'), ID_SET_CONSULTA)
        .click(Selector('#DocumentosNominaElectronicaConsultaController div').withText('Cargar').nth(5))
        .wait(2000)
        .typeText(Selector('#ListagridDocumentosNominaElectronicaEnviados .dx-texteditor-input'), config.idEmpleado)
        .wait(2000)
        .expect((Selector('#ListagridDocumentosNominaElectronicaEnviados td').withText(config.idEmpleado)).exists).ok('No se envió correctamente')
        ;
    await cerrarSesion(t);
};

fixture('Prueba Nomina E Happgi Nomina - Mi Happgi')
    .page(miHappgiNominaConfig.pagina);

test('Mi Happgi - Prueba Enviar NominaE', async t => {
    await probarEnvioNominaE(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture('Prueba Nomina E Happgi Nomina - Test HappgiLite')
    .page(testHappgiLiteNominaConfig.pagina);

test('Test HappgiLite - Prueba Enviar NominaE', async t => {
    await probarEnvioNominaE(t, testHappgiLiteNominaConfig, ingresarAplicacion);
});
