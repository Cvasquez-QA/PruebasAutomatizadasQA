import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Menú Ayuda de Happgi Plus. Revisado en vivo el 14-dic-2026 (empresa 8902; portada a Contable el 14-dic-2026, AutContable): Canal YouTube, Soporte Remoto y
 * Documentación son enlaces externos (target _blank). Valida que existan y apunten a la dirección correcta.
 */
// Opciones del menú Ayuda y su destino (se abren en otra pestaña del navegador; no se visitan)
const ENLACES = [
    ['Canal YouTube', 'https://www.youtube.com/channel/UCeHqR2JPESYPk_zCy2EmlGw'],
    ['Soporte Remoto', 'https://www.happgi.com/conexion-remota/'],
    ['Documentación', 'https://ayuda.happgi.com/']
];

fixture `Ayuda Contable - Test Happgi`
    .page(testHappgiContableConfig.pagina);

test('Ayuda enlaces - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiContableConfig);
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
