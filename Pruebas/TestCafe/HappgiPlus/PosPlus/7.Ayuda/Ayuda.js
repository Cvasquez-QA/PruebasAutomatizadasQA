import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Menú Ayuda de Happgi Plus POS. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos): Canal YouTube, Soporte Remoto y
 * Documentación son enlaces externos (target _blank). Valida que existan y apunten a la dirección correcta.
 * Reemplaza la versión anterior, que buscaba ids (#LinkManualUsuarioApp2/3) que ya no existen.
 */
// Opciones del menú Ayuda y su destino (se abren en otra pestaña del navegador; no se visitan)
const ENLACES = [
    ['Canal YouTube', 'https://www.youtube.com/channel/UCeHqR2JPESYPk_zCy2EmlGw'],
    ['Soporte Remoto', 'https://www.happgi.com/conexion-remota/'],
    ['Documentación', 'https://ayuda.happgi.com/']
];

fixture `Ayuda POS - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Ayuda enlaces - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiPosConfig);
    await t.click(Selector('#MenuPrincipal a.dropdown-toggle').withText('Ayuda'));
    for (const [opcion, url] of ENLACES) {
        const enlace = Selector('#MenuPrincipal a.dropdown-item').withText(opcion);
        await t
            .expect(enlace.exists).ok(`No existe ${opcion} en Ayuda`)
            .expect(enlace.getAttribute('href')).eql(url, `${opcion} no apunta a ${url}`)
            .expect(enlace.getAttribute('target')).eql('_blank');
    }
    await cerrarSesion(t);
});
