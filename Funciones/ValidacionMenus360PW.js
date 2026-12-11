import { expect } from '@playwright/test';
import { existe, textoExacto } from './HelpersHgi360PW.js';

/**
 * Valida el menú estándar de test.hgi360.com (React): por cada módulo del menú lateral, que existan sus
 * opciones en el menú de tarjetas (estén visibles o dentro de un "Ver más").
 * Versión Playwright de ValidacionMenus360.js: recibe `page` en lugar de `t`.
 *
 * menus = [{ modulo: 'Maestros', opciones: ['Sucursales', 'Centro de Costo', ...] }, ...]
 * Los textos se comparan exactos, como los muestra el menú (p. ej. 'Liquidación de Periodo').
 */
export async function validarMenus360(page, menus) {
    const faltantes = [];
    const opcionMenu = opcion => page.locator('#ErpMenuCardGrid .erp-menu-child-text').filter({ hasText: textoExacto(opcion) });
    for (const { modulo, opciones } of menus) {
        const boton = page.locator('#ErpSidebarModulos span').filter({ hasText: textoExacto(modulo) });
        await expect(boton.first(), `No apareció el módulo ${modulo} en el menú lateral`).toBeAttached({ timeout: 30000 });
        await boton.first().click();
        // La primera opción confirma que el menú de tarjetas ya es el del módulo pulsado
        await expect(opcionMenu(opciones[0]).first(), `No cargó el menú de ${modulo} (no aparece "${opciones[0]}")`)
            .toBeAttached({ timeout: 15000 });
        for (const opcion of opciones) {
            if (!await existe(opcionMenu(opcion))) {
                faltantes.push(`${modulo} > ${opcion}`);
            }
        }
    }
    expect(faltantes, `No se visualizan estas opciones del menú: ${faltantes.join(', ')}`).toEqual([]);
}
