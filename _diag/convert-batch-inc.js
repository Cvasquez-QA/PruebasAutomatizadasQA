const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DIR = path.join(__dirname, '..', 'Inconsistencias', 'InconsistenciasPW');
const BACKUP = path.join(__dirname, 'InconsistenciasPW-backup');
const CONV = path.join(__dirname, 'convertir-inconsistencias-pw.js');

const files = [
    'INC001-BotonDian.js', 'INC002-CupoTerceroPv.js', 'INC003-DescargaPedidosPos.js',
    'INC005-GuardarTemporal.js', 'INC006-BancoFPago.js', 'INC007-TxDuplicada.js',
    'INC008-IndiceEncabezadoTx.js', 'INC009-NotaCreditoEnsamble.js',
    'INC010-NotaCreditoDescargaMensaje.js', 'INC011-ControlCorreoFE.js',
    'INC013-PagoNotaValorCambio.js', 'INC014-PagoNotaValorCambioTeclaF8.js',
    'INC015-TemporalNoAsignado.js', 'INC016-TxBloqueoProductoSinKardex.js',
    'INC017-RenovacionContratoCRM.js'
];

function fixImports(text) {
    return text
        .replace(/from '\.\.\/ParametrosPruebas/g, "from '../../ParametrosPruebas")
        .replace(/from '\.\.\/Funciones/g, "from '../../Funciones");
}

let convSrc = fs.readFileSync(CONV, 'utf8');
convSrc = convSrc.replace(/const files = fs\.readdirSync[\s\S]*$/, 'module.exports = { convertFile };');
const sandbox = { module: { exports: {} }, exports: {}, require, __dirname, __filename: CONV, console, fs, path };
vm.runInNewContext(convSrc, sandbox);
const { convertFile } = sandbox.module.exports;

for (const f of files) {
    const backupPath = path.join(BACKUP, f);
    const targetPath = path.join(DIR, f);
    if (fs.existsSync(backupPath)) {
        fs.writeFileSync(targetPath, fixImports(fs.readFileSync(backupPath, 'utf8')));
    }
    const r = convertFile(targetPath);
    console.log(r.skipped ? 'skip ' + f : 'ok ' + f);
}