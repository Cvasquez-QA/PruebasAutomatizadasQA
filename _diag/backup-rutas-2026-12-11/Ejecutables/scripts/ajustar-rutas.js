#!/usr/bin/env node
/**
 * Ajusta las rutas relativas de las pruebas después de reorganizarlas en
 * Hgi360Enterprise/, Hgi360Legacy/ y Hgi360Standard/ (quedaron un nivel más abajo).
 *
 * Revisa cada .js de esas carpetas y, para cada texto que empiece por ../ o ..\\
 * (imports de Funciones/ParametrosPruebas, archivos de Planos/_uploads_, etc.):
 *   - si la ruta ya existe, no la toca;
 *   - si no existe pero agregando un nivel más (../) sí existe, la corrige.
 * Se puede ejecutar varias veces: lo que ya está bien no se vuelve a cambiar.
 *
 * Uso (desde la carpeta PruebasAutomatizadasQA):
 *   node Ejecutables/scripts/ajustar-rutas.js            -> corrige
 *   node Ejecutables/scripts/ajustar-rutas.js --revisar  -> solo muestra qué cambiaría
 */
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..', '..');
const CARPETAS = ['Hgi360Enterprise', 'Hgi360Legacy', 'Hgi360Standard'];
const SOLO_REVISAR = process.argv.includes('--revisar');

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
            const corregida = sep + rel;
            if (existe(base, corregida)) {
                cambios++;
                return comilla + corregida + comilla;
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
    console.log(`\nRutas que no existen ni subiendo un nivel (revisar a mano): ${sinResolver.length}`);
    for (const r of sinResolver) console.log('  - ' + r);
}
