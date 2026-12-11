#!/usr/bin/env node
/**
 * Ajusta las rutas relativas de las pruebas después de reorganizarlas en
 * Pruebas/PW/<Suite> y Pruebas/TestCafe/<Suite> (quedaron uno o más niveles más abajo
 * que antes; Funciones/, ParametrosPruebas/, Planos/ siguen en la raíz). También revisa
 * Inconsistencias/ (InconsistenciasWeb, InconsistenciasLegacy, InconsistenciasPW).
 *
 * Revisa cada .js de esas carpetas y, para cada texto que empiece por ../ o ..\\
 * (imports de Funciones/ParametrosPruebas, archivos de Planos/_uploads_, etc.):
 *   - si la ruta ya existe, no la toca;
 *   - si no existe, prueba agregando 1, 2 o 3 niveles (../) y usa el primero que exista;
 *   - si aun así no existe, prueba quitando 1 o 2 niveles (rutas con un nivel de más).
 * Se puede ejecutar varias veces: lo que ya está bien no se vuelve a cambiar.
 *
 * Uso (desde la carpeta PruebasAutomatizadasQA):
 *   node Ejecutables/scripts/ajustar-rutas.js            -> corrige
 *   node Ejecutables/scripts/ajustar-rutas.js --revisar  -> solo muestra qué cambiaría
 */
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..', '..');
const CARPETAS = ['Pruebas/PW', 'Pruebas/TestCafe', 'Inconsistencias'];
const SOLO_REVISAR = process.argv.includes('--revisar');
const DETALLE = process.argv.includes('--detalle');

function archivosJs(dir) {
    if (!fs.existsSync(dir)) return [];
    const salida = [];
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) {
            if (e.name !== 'node_modules') salida.push(...archivosJs(p));
        } else if (e.name.endsWith('.js')) {
            salida.push(p);
        }
    }
    return salida;
}

/** true si la ruta (relativa al archivo) existe tal cual o como módulo .js */
function existe(base, rel) {
    const limpia = rel.replace(/\\\\/g, '/').replace(/\\/g, '/');
    const destino = path.resolve(base, limpia);
    return fs.existsSync(destino) || fs.existsSync(destino + '.js');
}

let archivosCambiados = 0;
let rutasCambiadas = 0;
const sinResolver = [];

for (const carpeta of CARPETAS) {
    for (const archivo of archivosJs(path.join(RAIZ, carpeta))) {
        const base = path.dirname(archivo);
        const original = fs.readFileSync(archivo, 'utf8');
        let cambios = 0;
        // Textos entre comillas que empiezan por ../ o ..\\ (en el código fuente, ..\\ va escrito con doble barra)
        const nuevo = original.replace(/(['"`])((?:\.\.(?:\/|\\\\))+)([^'"`\n]*)\1/g, (todo, comilla, subidas, resto) => {
            const rel = subidas + resto;
            if (existe(base, rel)) return todo;
            const sep = subidas.includes('\\\\') ? '..\\\\' : '../';
            const niveles = subidas.split(sep).length - 1;
            const candidatas = [];
            for (let n = 1; n <= 3; n++) candidatas.push(sep.repeat(niveles + n) + resto);
            for (let n = 1; n <= 2 && niveles - n >= 1; n++) candidatas.push(sep.repeat(niveles - n) + resto);
            for (const corregida of candidatas) {
                if (existe(base, corregida)) {
                    cambios++;
                    if (DETALLE) console.log(`    ${rel}  ->  ${corregida}`);
                    return comilla + corregida + comilla;
                }
            }
            sinResolver.push(`${path.relative(RAIZ, archivo)}: ${rel}`);
            return todo;
        });
        if (cambios > 0) {
            archivosCambiados++;
            rutasCambiadas += cambios;
            if (!SOLO_REVISAR) fs.writeFileSync(archivo, nuevo, 'utf8');
            console.log(`${SOLO_REVISAR ? '[revisar] ' : ''}${path.relative(RAIZ, archivo)}: ${cambios} ruta(s)`);
        }
    }
}

console.log(`\n${SOLO_REVISAR ? 'Se cambiarían' : 'Se cambiaron'} ${rutasCambiadas} rutas en ${archivosCambiados} archivos.`);
if (sinResolver.length) {
    console.log(`\nRutas que no existen ni agregando/quitando niveles (revisar a mano): ${sinResolver.length}`);
    for (const r of sinResolver) console.log('  - ' + r);
}
