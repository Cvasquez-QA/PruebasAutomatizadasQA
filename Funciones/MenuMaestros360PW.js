import { expect } from '@playwright/test';
import { existe, textoExacto } from './HelpersHgi360PW.js';

/**
 * Menú Maestros de test.hgi360.com (React): abre un maestro desplegando antes el "Ver más" correcto.
 * Versión Playwright de MenuMaestros360.js: recibe `page` en lugar de `t`.
 *
 * Las tarjetas del menú no tienen el mismo orden ni los mismos "Ver más" en todos los módulos
 * (revisado el 19-oct-2026). El índice es la posición del botón entre los "Ver más" visibles:
 *
 *   Módulo          Productos  Terceros  Localización  Impuestos y Unidades
 *   Administrativo      0          1           2                3
 *   POS                 0          1       (no tiene)           2
 *   PH                  0          1           2                3
 *
 * Configuración, Otras Aplicaciones y Copropiedades no tienen "Ver más".
 */
export const VER_MAS_POR_MODULO = {
    admin: { productos: 0, terceros: 1, localizacion: 2, impuestos: 3 },
    pos: { productos: 0, terceros: 1, localizacion: null, impuestos: 2 },
    ph: { productos: 0, terceros: 1, localizacion: 2, impuestos: 3 }
};

/** Tarjeta de cada maestro (para las pruebas que llaman sin indicar el grupo). */
const GRUPOS = {
    productos: ['Lineas', 'Grupos', 'Clases', 'Tipos', 'Productos', 'Ensamble', 'Cajas', 'Tallas', 'Colores',
        'Característica', 'Caracteristica', 'Categorias', 'Establecimientos', 'Estaciones',
        'Parametro11', 'Parametro22', 'Parametro33', 'Parametro44', 'Parametro55', 'Parametro66',
        'ParametroPos1', 'ParametroPos2', 'PP1', 'PP2', 'PP3'],
    terceros: ['Tipos Tercero', 'Terceros', 'Vendedores', 'Actividades Eco', 'Categoria Puntos', 'Cargos',
        'Parentesco', 'Subsector', 'PT1', 'PT11', 'PT22', 'PT33', 'PT44', 'PT55'],
    localizacion: ['Bodegas', 'Zonas', 'Ciudades', 'Barrios', 'Ubicaciones', 'Sectores', 'Centro de Costo',
        'Subcentro de Costo', 'Sucursales', 'ParamDoc11', 'Parametro Doc1'],
    impuestos: ['Tarifas de Iva', 'Maestro de Retención', 'Formas de Pago', 'Conceptos Pago', 'Unidades', 'Bancos',
        'Tarifas de Impuesto', 'Tarifas Aut. Retención', 'Denominaciones', 'Monedas', 'Entidades Financieras',
        'Tarifas CREE']
};

const grupoDeMaestro = nombre =>
    Object.keys(GRUPOS).find(grupo => GRUPOS[grupo].includes(nombre)) || null;

/** 'Pos' -> 'pos', 'PH' -> 'ph', 'Administración' -> 'admin'; otro módulo -> null (despliega todos). */
export const moduloDeConfig = config => {
    const modulo = String((config && config.modulo) || '').trim().toLowerCase();
    if (modulo === 'pos') {
        return 'pos';
    }
    if (modulo === 'ph' || modulo === 'propiedad horizontal') {
        return 'ph';
    }
    if (modulo.startsWith('administra')) {
        return 'admin';
    }
    return null;
};

const opcionMaestro = (page, nombre) => page.locator('#ErpMenuCardGrid .erp-menu-child-text')
    .filter({ hasText: textoExacto(nombre), visible: true });
const botonesVerMas = page => page.locator('#ErpMenuCardGrid .erp-menu-card-vermas').filter({ visible: true });

/** Pulsa un "Ver más" solo si la tarjeta está recogida (si ya dice "Ver menos" no lo toca). */
async function desplegar(page, boton) {
    if (!await existe(boton)) {
        return;
    }
    const texto = (await boton.innerText()) || '';
    if (/menos/i.test(texto)) {
        return;
    }
    await boton.click();
    await page.waitForTimeout(1000);
}

/**
 * Abre un maestro del menú Maestros del módulo indicado ('admin' | 'pos' | 'ph' | null).
 * grupo: 'productos' | 'terceros' | 'localizacion' | 'impuestos' (si no se pasa, se deduce del nombre).
 * Con módulo o grupo desconocido despliega todos los "Ver más".
 */
export async function abrirMaestroModulo360(page, modulo, nombreMaestro, grupo = null) {
    const opcion = opcionMaestro(page, nombreMaestro);
    const tarjeta = grupo || grupoDeMaestro(nombreMaestro);
    const mapa = VER_MAS_POR_MODULO[modulo];

    await page.locator('#ErpSidebarModulos span').filter({ hasText: textoExacto('Maestros') }).first().click();
    await expect(page.locator('#ErpMenuCardGrid').filter({ visible: true }).first(), 'No abrió el menú Maestros')
        .toBeAttached({ timeout: 15000 });

    if (!await existe(opcion, 2500)) {
        if (mapa && tarjeta && Object.prototype.hasOwnProperty.call(mapa, tarjeta)) {
            const indice = mapa[tarjeta];
            if (indice !== null) {
                await desplegar(page, botonesVerMas(page).nth(indice));
            }
        } else {
            const total = await botonesVerMas(page).count();
            for (let i = 0; i < total; i++) {
                await desplegar(page, botonesVerMas(page).nth(i));
            }
        }
    }

    await expect(opcion.first(),
        `No se encontró el maestro "${nombreMaestro}" en el menú Maestros (módulo=${modulo || 'otro'}, tarjeta=${tarjeta || 'desconocida'})`)
        .toBeAttached({ timeout: 8000 });
    await opcion.first().click();
    await page.waitForTimeout(1500);
}

/** Igual que abrirMaestroModulo360, tomando el módulo de config.modulo. */
export const abrirMaestroConfig360 = (page, config, nombreMaestro, grupo = null) =>
    abrirMaestroModulo360(page, moduloDeConfig(config), nombreMaestro, grupo);

export const abrirMaestroAdmin360 = (page, nombreMaestro, grupo = null) =>
    abrirMaestroModulo360(page, 'admin', nombreMaestro, grupo);

export const abrirMaestroPos360 = (page, nombreMaestro, grupo = null) =>
    abrirMaestroModulo360(page, 'pos', nombreMaestro, grupo);

export const abrirMaestroPh360 = (page, nombreMaestro, grupo = null) =>
    abrirMaestroModulo360(page, 'ph', nombreMaestro, grupo);
