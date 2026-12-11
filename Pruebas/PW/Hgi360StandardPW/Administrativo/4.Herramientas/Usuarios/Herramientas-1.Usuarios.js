import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    eliminarRegistroSiExiste,
    filaGrid360,
    ingresarAplicacion,
    nuevoRegistroGrid360,
    seleccionarOpcion,
    textoExacto,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/*
 * 17-nov-2026: ajustada contra test.hgi360.com (versión React).
 * - El grid ya no tiene id="gridUsuarios": tiene data-testid="gridUsuarios" (id PnlGridUsuarios).
 *   Se usan los helpers de grid (buscarEnGrid360, filaGrid360, accionFilaGrid360), que lo resuelven.
 * - Los campos cambiaron de id: Código = #txtUsuarios_StrIdUsuario, Nombre = #txtUsuarios_StrNombre,
 *   Clave = #txtUsuarios_StrClave (todos contenedores DevExtreme, se escribe en su .dx-texteditor-input).
 * - La clave debe tener al menos 12 caracteres, con mayúscula, minúscula y número ("123" ya no se acepta).
 * - Al crear, sale el aviso "Registro guardado ¿Deseas llenar la información adicional?": se responde "No".
 * - El campo Vendedor muestra solo el nombre ("GENERAL"), no "0 - GENERAL".
 * - Se validan Envío Email, Información Remitente y Tipo Lectura de Ticket (validarCamposAdicionales).
 * - El usuario NO se elimina al final: Herramientas-2.PermisosXUsuario.js lo necesita.
 */

const CODIGO_USUARIO = 'MiUsuarioQA';
const NOMBRE = 'NombreMiUsuarioQA';
const CORREO = 'MICORREO@gmail.COM';
const CORREO_SUFIJO_EDIT = '.co';
const CORREO_EDITADO = CORREO + CORREO_SUFIJO_EDIT;
const VENDEDOR = '0 - GENERAL';
const VENDEDOR_EN_CAMPO = 'GENERAL';
// Clave de prueba que cumple la política de claves de HGI360
const CLAVE = 'ClaveQaUsuario2026';

const GRID = '#gridUsuarios';
const campo = (page, contenedor) => page.locator(`${contenedor} .dx-texteditor-input`).filter({ visible: true });
const formUsuario = page => page.locator('#frmUsuarios');
const btnGuardar = page => page.locator('#BtnGuardarUsuario_btn').filter({ visible: true });
const avisoNo = page => page.locator('button.swal2-cancel').filter({ visible: true }).filter({ hasText: 'No' });

const TIPOS_LECTURA_TICKET = ['Servicio Balanza', 'Solo Ticket'];
const NOMBRE_REMITENTE = 'Remitente QA';
const EMAIL_RESPUESTA = 'remitente.qa@gmail.com';

const chkEnvioEmail = page => page.locator('#txtUsuarios_IntEnvioEmail');
const txtNombreRemitente = '#txtUsuarios_StrNombreRemitente';
const txtEmailRespuesta = '#txtUsuarios_StrEmailRemitente';
const lkpTipoLecturaTicket = '#txtUsuarios_IntTipoLecturaTicket';

const etiquetaForm = (page, texto) => formUsuario(page).locator('.dx-texteditor-label, .dx-checkbox-text, label, .erp-form-section-title, h1, h2, h3, h4, span').filter({ hasText: textoExacto(texto) }).filter({ visible: true });
// hasClass se reintenta dentro de expect mientras el campo cambia de estado
const soloLectura = (page, contenedor) => page.locator(contenedor).first();
const CLASE_SOLO_LECTURA = /(^|s)dx-state-readonly(s|$)/;

const marcarEnvioEmail = async (page, marcar) => {
    if ((await chkEnvioEmail(page).first().getAttribute('aria-checked') === 'true') !== marcar) {
        await chkEnvioEmail(page).locator('.dx-checkbox-icon').first().click();
    }
    await expect(chkEnvioEmail(page).first(), `Envío Email no quedó ${marcar ? 'marcado' : 'desmarcado'}`).toHaveAttribute('aria-checked', String(marcar));
};

/**
 * Valida que Envío Email, Información Remitente (Nombre Remitente, Email Respuesta) y
 * Tipo Lectura de Ticket (Servicio Balanza, Solo Ticket) sean visibles y se puedan usar.
 * Los campos del remitente solo se habilitan con Envío Email marcado.
 * Al terminar se limpian el remitente y se desmarca Envío Email para no cambiar los datos que guarda la prueba.
 */
async function validarCamposAdicionales(page) {
    // Envío Email
    await expect(chkEnvioEmail(page).first(), 'No se ve el check Envío Email').toBeVisible();
    await expect(etiquetaForm(page, 'Envío Email').first(), 'No se ve la etiqueta Envío Email').toBeAttached();

    // Información Remitente
    await expect(etiquetaForm(page, 'Información Remitente').first(), 'No se ve la sección Información Remitente').toBeAttached();
    await expect(etiquetaForm(page, 'Nombre Remitente').first(), 'No se ve la etiqueta Nombre Remitente').toBeAttached();
    await expect(etiquetaForm(page, 'Email Respuesta').first(), 'No se ve la etiqueta Email Respuesta').toBeAttached();
    await expect(page.locator(txtNombreRemitente).first(), 'No se ve el campo Nombre Remitente').toBeVisible();
    await expect(page.locator(txtEmailRespuesta).first(), 'No se ve el campo Email Respuesta').toBeVisible();

    await marcarEnvioEmail(page, false);
    await expect(soloLectura(page, txtNombreRemitente), 'Nombre Remitente debería estar bloqueado sin Envío Email').toHaveClass(CLASE_SOLO_LECTURA);
    await expect(soloLectura(page, txtEmailRespuesta), 'Email Respuesta debería estar bloqueado sin Envío Email').toHaveClass(CLASE_SOLO_LECTURA);

    await marcarEnvioEmail(page, true);
    await expect(soloLectura(page, txtNombreRemitente), 'Nombre Remitente no se habilitó con Envío Email').not.toHaveClass(CLASE_SOLO_LECTURA);
    await expect(soloLectura(page, txtEmailRespuesta), 'Email Respuesta no se habilitó con Envío Email').not.toHaveClass(CLASE_SOLO_LECTURA);
    await escribir(campo(page, txtNombreRemitente), NOMBRE_REMITENTE);
    await expect(campo(page, txtNombreRemitente).first(), 'No se pudo escribir en Nombre Remitente').toHaveValue(String(NOMBRE_REMITENTE));
    await escribir(campo(page, txtEmailRespuesta), EMAIL_RESPUESTA);
    await expect(campo(page, txtEmailRespuesta).first(), 'No se pudo escribir en Email Respuesta').toHaveValue(String(EMAIL_RESPUESTA));

    // Se deja como estaba
    await campo(page, txtNombreRemitente).first().selectText();
    await page.keyboard.press('Delete');
    await campo(page, txtEmailRespuesta).first().selectText();
    await page.keyboard.press('Delete');
    await marcarEnvioEmail(page, false);

    // Tipo Lectura de Ticket
    await expect(etiquetaForm(page, 'Tipo Lectura de Ticket').first(), 'No se ve la etiqueta Tipo Lectura de Ticket').toBeAttached();
    await expect(page.locator(lkpTipoLecturaTicket).first(), 'No se ve el campo Tipo Lectura de Ticket').toBeVisible();
    for (const tipo of TIPOS_LECTURA_TICKET) {
        await page.locator(`${lkpTipoLecturaTicket} .dx-lookup-field`).first().click();
        const opcion = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').filter({ hasText: textoExacto(tipo) });
        await expect(opcion.first(), `No aparece la opción "${tipo}" en Tipo Lectura de Ticket`).toBeVisible({ timeout: 10000 });
        await opcion.first().click();
        await expect(page.locator(`${lkpTipoLecturaTicket} .dx-lookup-field`).filter({ hasText: textoExacto(tipo) }).first(), `No quedó seleccionado "${tipo}" en Tipo Lectura de Ticket`).toBeAttached({ timeout: 5000 });
    }
}

async function guardarUsuario(page) {
    await btnGuardar(page).first().click();
    // Solo al crear aparece la pregunta de información adicional
    if (await existe(avisoNo(page), 8000)) {
        await avisoNo(page).first().click();
    }
    await expect(formUsuario(page).filter({ visible: true }), 'El formulario de usuario no se cerró después de guardar').toHaveCount(0, { timeout: 15000 });
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);

    // Crear
    await abrirHerramientas360(page, 'Usuarios');
    await eliminarRegistroSiExiste(page, GRID, CODIGO_USUARIO);
    await nuevoRegistroGrid360(page, GRID);
    await expect(formUsuario(page).filter({ visible: true }).first(), 'No se abrió el formulario de usuario').toBeAttached({ timeout: 15000 });
    await escribir(campo(page, '#txtUsuarios_StrIdUsuario'), CODIGO_USUARIO);
    await escribir(campo(page, '#txtUsuarios_StrNombre'), NOMBRE);
    await escribir(campo(page, '#txtUsuarios_StrMail'), CORREO);
    if (await page.locator('#txtUsuario_Activo').first().getAttribute('aria-checked') !== 'true') {
        await page.locator('#txtUsuario_Activo .dx-checkbox-icon').first().click();
    }
    await page.locator('#Usuarios_Vendedor .dx-lookup-field').first().click();
    await seleccionarOpcion(page, VENDEDOR);
    await expect(page.locator('#Usuarios_Vendedor .dx-lookup-field').filter({ hasText: VENDEDOR_EN_CAMPO }).first(), `No quedó el vendedor ${VENDEDOR}`).toBeAttached({ timeout: 10000 });
    await escribir(campo(page, '#txtUsuarios_StrClave'), CLAVE);
    await validarCamposAdicionales(page);
    await guardarUsuario(page);
    await cerrarPestana360(page);

    // Validar y editar el correo
    await abrirHerramientas360(page, 'Usuarios');
    await buscarEnGrid360(page, GRID, CODIGO_USUARIO);
    await expect(filaGrid360(page, GRID, CODIGO_USUARIO).first(), `No se creó el usuario ${CODIGO_USUARIO}`).toBeAttached({ timeout: 10000 });
    await accionFilaGrid360(page, GRID, CODIGO_USUARIO, 'Editar');
    await expect(campo(page, '#txtUsuarios_StrMail').first(), 'El correo cargado no es el esperado').toHaveValue(String(CORREO), { timeout: 15000 });
    // El campo es type="email": TestCafe no puede ubicar el cursor al final, así que se escribe el correo completo
    await escribir(campo(page, '#txtUsuarios_StrMail'), CORREO_EDITADO);
    await expect(campo(page, '#txtUsuarios_StrMail').first(), 'No quedó escrito el correo editado').toHaveValue(String(CORREO_EDITADO));
    await guardarUsuario(page);
    // Al guardar, el grid se recarga y borra el buscador: se reabre la opción antes de validar
    await cerrarPestana360(page);

    await abrirHerramientas360(page, 'Usuarios');
    await buscarEnGrid360(page, GRID, CODIGO_USUARIO);
    const fila = filaGrid360(page, GRID, CODIGO_USUARIO);
    await expect(fila.first(), `No apareció ${CODIGO_USUARIO} al validar la edición`).toBeAttached({ timeout: 10000 });
    const textoFila = (await fila.first().innerText()).replace(/\s+/g, ' ').trim();
    expect(textoFila, `No quedó guardado el correo editado. Fila: "${textoFila}"`).toContain(CORREO_EDITADO);

    /* No se elimina: Herramientas-2.PermisosXUsuario.js usa este usuario.
    await eliminarFilaGrid360(page, GRID, CODIGO_USUARIO);
    */
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Usuarios - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Usuarios - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testAdmin8901Config, ingresarAplicacion);
    });
});
