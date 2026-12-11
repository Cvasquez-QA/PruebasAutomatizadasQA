import { expect } from '@playwright/test';
import {
    nuevoRegistroGrid360,
    buscarEnGrid360,
    filaGrid360,
    accionFilaGrid360,
    eliminarFilaGrid360,
    eliminarFilaSiExiste360,
    filtrarPor,
    minimizarMenu360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    escaparRegex,
    textoExacto,
    existe,
    escribir,
    rutaArchivo
} from './HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from './MenuMaestros360PW.js';

/**
 * CRUD genérico (Playwright) para los maestros de hgi360 (React). Equivale a HelpersMaestros360.js.
 *
 * Validado en el navegador (16-oct-2026):
 *  - grid [data-testid="grid..."] con buscador "Buscar..." (los grids están paginados)
 *  - botón Nuevo  #BtnNuevo<Maestro>
 *  - formulario con campos #<id> (TextBox, NumberBox, Lookup, CheckBox) y botón Guardar #<id>_btn
 *  - al guardar aparece un toast .erp-toast[data-type="success"] (en POS Gourmet no: el formulario solo se cierra):
 *      "Registro almacenado con éxito" (crear) / "Registro actualizado con éxito" (editar)
 *  - acciones de fila por aria-label (Ver | Editar | Eliminar) y confirmación button.swal2-confirm
 *
 * Definición de un campo:
 *  { id: 'txtZona_Codigo', valor: 'QAZONA' }                          texto o número (por defecto)
 *  { id: 'txtCargos_TxtFunciones', valor: 'x', tipo: 'area' }         área de texto
 *  { id: 'txtSucursales_IntEstado', tipo: 'check' }                   clic en el checkbox
 *  { id: 'tabs_bodegas_Precios', tipo: 'pestana' }                    clic en una pestaña del formulario
 *  { id: 'rgTiposTerceros_ModoValor', tipo: 'radio', opcion: 'Por Rango' }  opción de un RadioGroup
 *  { id: 'txtLineas_Imagen', tipo: 'imagen', archivo: '_uploads_/ImagenQA.png', vistaPrevia: '#PnlImagenLinea img' }
 *  { id: 'txtBodega_ListaPrecios', tipo: 'lookup', opcion: 'Precio 1' }
 *  { id: 'FormasPago_Banco', tipo: 'lookup', filtro: 'GENERAL', opcion: /^0 - GENERAL/ }
 *     - opcion string: primero texto exacto, luego "empieza por", luego "contiene"
 *     - opcion RegExp: se usa tal cual
 */

const toastExito = (page, texto) => page.locator('.erp-toast[data-type="success"]')
    .filter({ hasText: texto, visible: true });
const toastProblema = page => page.locator('.erp-toast[data-type="error"], .erp-toast[data-type="warning"]')
    .filter({ visible: true });
const avisoVisible = page => page.locator('.swal2-container:not(.swal2-backdrop-hide) .swal2-popup')
    .filter({ visible: true });
// Solo opciones visibles: al elegir en varias listas seguidas, la anterior puede seguir en el DOM cerrándose
// 25-nov-2026: solo los elementos de la lista (.dx-list-item-content). Con .dx-item-content también entraban los campos
// del popup de edición, y una opción parcial como "GENERAL" coincidía con otro campo ya lleno (p. ej. Línea en Precios).
const opciones = page => page.locator('.dx-overlay-content').filter({ visible: true })
    .locator('.dx-list-item-content').filter({ visible: true });

/**
 * En TestCafe borraba caché, cookies y almacenamiento por CDP y recargaba la página de inicio.
 * En Playwright cada prueba ya arranca con un contexto limpio: solo navega a la url.
 */
export async function prepararNavegador360(page, url) {
    await page.goto(url);
}

/** En TestCafe borraba la caché al terminar la prueba. En Playwright no hace falta: se deja por compatibilidad. */
export async function limpiarCache360(page) {
    // no-op
}

const CREADO = /almacenad|guardad|cread/i;
const ACTUALIZADO = /actualizad/i;

/**
 * Abre un maestro del menú Maestros sin depender del orden de las tarjetas
 * (en POS las tarjetas y sus "ver más" no están en el mismo orden que en Administrativo).
 */
export async function abrirMaestroMenu360(page, nombreMaestro) {
    const opcion = page.locator('#ErpMenuCardGrid .erp-menu-child-text').filter({ hasText: textoExacto(nombreMaestro), visible: true });
    const verMas = page.locator('#ErpMenuCardGrid .erp-menu-card-vermas').filter({ visible: true });

    await page.locator('#ErpSidebarModulos span').filter({ hasText: textoExacto('Maestros') }).first().click();
    if (!await existe(opcion, 3000)) {
        const total = await verMas.count();
        for (let i = 0; i < total; i++) {
            await verMas.nth(i).click();
        }
    }
    await expect(opcion.first(), `No se encontró el maestro "${nombreMaestro}" en el menú`).toBeAttached({ timeout: 8000 });
    await opcion.first().click();
    await page.waitForTimeout(1500);
}

/** Elige una opción del lookup abierto. */
export async function elegirOpcion(page, opcion) {
    let candidata;
    if (opcion instanceof RegExp) {
        candidata = opciones(page).filter({ hasText: opcion });
    } else if (await existe(opciones(page).filter({ hasText: textoExacto(opcion) }), 3000)) {
        candidata = opciones(page).filter({ hasText: textoExacto(opcion) });
    } else if (await existe(opciones(page).filter({ hasText: new RegExp(`^\\s*${escaparRegex(opcion)}`) }), 1000)) {
        candidata = opciones(page).filter({ hasText: new RegExp(`^\\s*${escaparRegex(opcion)}`) });
    } else {
        candidata = opciones(page).filter({ hasText: String(opcion) });
    }
    const listaAbierta = page.locator('.dx-overlay-content[aria-label="Dropdown"]').filter({ visible: true });
    await expect(candidata.first(), `No apareció la opción "${opcion}" en la lista`).toBeAttached({ timeout: 10000 });
    // 23-nov-2026: si la lista todavía está cargando sus datos el clic se pierde y la lista sigue abierta:
    // se reintenta hasta 3 veces y se espera a que se cierre para que la siguiente lista no tome opciones de esta
    for (let intento = 0; intento < 3; intento++) {
        if (intento > 0 && !await existe(candidata)) {
            break;
        }
        await page.waitForTimeout(intento === 0 ? 300 : 1000);
        await candidata.first().click();
        const inicio = Date.now();
        while (await existe(listaAbierta) && Date.now() - inicio < 3000) {
            await page.waitForTimeout(300);
        }
        if (!await existe(listaAbierta)) {
            break;
        }
    }
    await expect(listaAbierta, `No se cerró la lista después de elegir "${opcion}"`).toHaveCount(0, { timeout: 5000 });
}

/** Llena los campos del formulario abierto. */
export async function llenarCampos(page, campos = []) {
    for (const campo of campos) {
        const raiz = `#${campo.id}`;
        await expect(page.locator(raiz).filter({ visible: true }).first(),
            `No apareció el campo ${campo.id} en el formulario`).toBeAttached({ timeout: 10000 });

        switch (campo.tipo) {
            case 'check':
                await page.locator(`${raiz} .dx-checkbox-icon`).first().click();
                break;
            case 'pestana': // clic en una pestaña del formulario, p. ej. tabs_bodegas_Precios
                // Con muchas pestañas (Terceros en edición) las últimas quedan fuera de la barra
                await page.locator(raiz).first().scrollIntoViewIfNeeded();
                await page.locator(raiz).first().click();
                await page.waitForTimeout(500);
                // Al cambiar de pestaña la app pone una capa "Cargando datos…" encima de los grids hasta que cargan
                await expect(page.locator('.erp-page-skeleton-bone').filter({ visible: true }),
                    `La pestaña ${campo.id} no terminó de cargar`).toHaveCount(0, { timeout: 30000 });
                break;
            case 'radio': { // opción de un RadioGroup por su texto
                const radio = page.locator(`${raiz} .dx-radiobutton`).filter({ hasText: textoExacto(campo.opcion) }).first();
                await radio.click();
                await expect(radio, `No quedó marcada la opción "${campo.opcion}" en ${campo.id}`)
                    .toHaveClass(/(^|\s)dx-radiobutton-checked(\s|$)/);
                break;
            }
            case 'imagen': // archivo en el uploader de imagen; la ruta es relativa a la carpeta de la prueba
                await page.locator(`${raiz} input[type="file"]`).first().setInputFiles(rutaArchivo(campo.archivo));
                if (campo.vistaPrevia) {
                    await expect(page.locator(campo.vistaPrevia).filter({ visible: true }).first(),
                        `No se mostró la imagen cargada en ${campo.id}`).toBeAttached({ timeout: 10000 });
                }
                break;
            case 'lookup':
                await page.locator(`${raiz} .dx-lookup-field`).first().click();
                if (campo.filtro) {
                    await filtrarPor(page, campo.filtro);
                }
                await elegirOpcion(page, campo.opcion);
                break;
            default: { // texto, número y área
                const input = page.locator(`${raiz} .dx-texteditor-input`).first();
                await escribir(input, campo.valor);
                await input.press('Tab');
            }
        }
    }
}

/**
 * Pulsa Guardar y espera la confirmación. Se da por guardado si aparece el toast/aviso de éxito o,
 * como en POS Gourmet (que no muestra toast), si el formulario se cierra sin aviso de error.
 * Si nada de eso pasa, falla mostrando el mensaje de la aplicación.
 */
export async function guardarYConfirmar(page, idGuardar, textoExito, accion) {
    const guardar = page.locator(`#${idGuardar}`).filter({ visible: true });
    await guardar.first().click();

    // Terceros y Establecimientos preguntan con un diálogo si se quiere llenar la información adicional
    const infoAdicional = avisoVisible(page).filter({ hasText: /informaci[oó]n adicional/i });
    const exito = page.locator('.erp-toast, .swal2-container:not(.swal2-backdrop-hide) .swal2-popup')
        .filter({ visible: true })
        .filter({ hasText: textoExito });
    // 25-nov-2026: en POS Gourmet no hay toast de éxito; el formulario simplemente se cierra
    const formularioCerrado = async () => {
        if (await existe(guardar) || await existe(avisoVisible(page))) {
            return false;
        }
        await page.waitForTimeout(1000);
        return !await existe(guardar) && !await existe(toastProblema(page));
    };
    // Se consulta en ciclo: en Terceros la respuesta llega unos segundos después
    const inicio = Date.now();
    let guardado = false;
    while (Date.now() - inicio < 60000) {
        if (await existe(exito) || await existe(infoAdicional) || await formularioCerrado()) {
            guardado = true;
            break;
        }
        if (await existe(toastProblema(page))) {
            break;
        }
        await page.waitForTimeout(500);
    }
    if (guardado) {
        const inicioInfo = Date.now();
        while (!await existe(infoAdicional) && Date.now() - inicioInfo < 3000) {
            await page.waitForTimeout(500);
        }
        if (await existe(infoAdicional)) {
            await infoAdicional.locator('button').filter({ hasText: textoExacto('No') }).first().click();
        }
        await page.waitForTimeout(1000);
        return;
    }
    let mensaje = 'sin mensaje en pantalla';
    if (await existe(toastProblema(page))) {
        mensaje = await toastProblema(page).first().innerText();
    } else if (await existe(avisoVisible(page))) {
        mensaje = await avisoVisible(page).first().innerText();
    }
    expect(false, `${accion}: la aplicación no confirmó el guardado. Mensaje: ${mensaje.replace(/\s+/g, ' ')}`).toBeTruthy();
}

/**
 * Busca en el grid y, si la fila no aparece, pulsa "Actualizar" (#BtnRefresh...) y vuelve a buscar.
 * 25-nov-2026: en POS Gourmet (Cajas, Establecimientos, Ensamble) el grid no se refresca solo al guardar.
 */
export async function buscarConRefresco360(page, gridId, buscar, textoFila = buscar) {
    await buscarEnGrid360(page, gridId, buscar);
    if (await existe(filaGrid360(page, gridId, textoFila), 5000)) {
        return;
    }
    const actualizar = page.locator('[id^="BtnRefresh"]').filter({ visible: true });
    if (await existe(actualizar)) {
        await actualizar.first().click();
        await page.waitForTimeout(2000);
        await buscarEnGrid360(page, gridId, buscar);
    }
}

/**
 * Guardar de un formulario que al guardar no muestra aviso de éxito (p. ej. la edición de Terceros):
 * se da por guardado cuando el formulario se cierra sin aviso de error.
 */
export async function guardarSinAviso(page, idGuardar, accion) {
    const guardar = page.locator(`#${idGuardar}`).filter({ visible: true });
    await guardar.first().click();
    const inicio = Date.now();
    while (await existe(guardar) && !await existe(toastProblema(page)) && Date.now() - inicio < 60000) {
        await page.waitForTimeout(500);
    }
    if (await existe(toastProblema(page)) || await existe(guardar)) {
        let mensaje = 'el formulario no se cerró';
        if (await existe(toastProblema(page))) {
            mensaje = await toastProblema(page).first().innerText();
        } else if (await existe(avisoVisible(page))) {
            mensaje = await avisoVisible(page).first().innerText();
        }
        expect(false, `${accion}: no se pudo guardar. Mensaje: ${mensaje.replace(/\s+/g, ' ')}`).toBeTruthy();
    }
    await page.waitForTimeout(1000);
}

/**
 * Crear -> buscar -> editar -> buscar -> eliminar.
 *
 * m = {
 *   maestro, grupo,            // menú Maestros (abrirMaestros360)
 *   grid,                      // data-testid del grid, p. ej. 'gridZonas'
 *   guardar,                   // id del botón Guardar, p. ej. 'BtnActualizarZona_btn'
 *   campoCodigo, codigo,       // campo del código y valor de prueba
 *   crear: [campos],           // campos adicionales al crear
 *   editar: [campos],          // campos a cambiar al editar
 *   validarEditado,            // texto que debe verse en la fila después de editar
 *   antesDeGuardar,            // opcional: async (page, m) => {...} se ejecuta al crear, después de llenar los campos y antes de Guardar
 *   antesDeEliminar,           // opcional: async (page, m) => {...} se ejecuta antes de eliminar el registro
 *   editarSinAviso             // opcional: true si al guardar la edición la aplicación no muestra aviso (Terceros)
 * }
 */
export async function ejecutarCrudMaestro(page, config, m) {
    await ingresarAplicacion(page, config);
    // Despliega el "Ver más" de la tarjeta según el módulo del usuario (config.modulo): ver MenuMaestros360PW.js
    await abrirMaestroConfig360(page, config, m.maestro, m.grupo);
    await minimizarMenu360(page);
    await eliminarFilaSiExiste360(page, m.grid, m.codigo);

    // Crear
    await nuevoRegistroGrid360(page, m.grid);
    await llenarCampos(page, [{ id: m.campoCodigo, valor: m.codigo }, ...(m.crear || [])]);
    // Validaciones propias del maestro sobre el formulario de creación (p. ej. pestañas E-Commerce de Productos)
    if (m.antesDeGuardar) {
        await m.antesDeGuardar(page, m);
    }
    await guardarYConfirmar(page, m.guardar, CREADO, `Crear ${m.maestro} ${m.codigo}`);
    await buscarConRefresco360(page, m.grid, m.codigo);
    await expect(filaGrid360(page, m.grid, m.codigo).first(),
        `No se encontró ${m.codigo} en ${m.maestro} después de crearlo`).toBeAttached({ timeout: 15000 });

    // Editar
    await accionFilaGrid360(page, m.grid, m.codigo, 'Editar');
    await expect(page.locator(`#${m.guardar}`).filter({ visible: true }).first(),
        `No se abrió el formulario de edición de ${m.maestro}`).toBeAttached({ timeout: 15000 });
    await llenarCampos(page, m.editar || []);
    if (m.editarSinAviso) {
        await guardarSinAviso(page, m.guardar, `Editar ${m.maestro} ${m.codigo}`);
    } else {
        await guardarYConfirmar(page, m.guardar, ACTUALIZADO, `Editar ${m.maestro} ${m.codigo}`);
    }
    await buscarConRefresco360(page, m.grid, m.codigo, m.validarEditado !== undefined ? m.validarEditado : m.codigo);
    if (m.validarEditado !== undefined) {
        await expect(filaGrid360(page, m.grid, m.validarEditado).first(),
            `No se ve "${m.validarEditado}" en ${m.maestro} después de editar ${m.codigo}`).toBeAttached({ timeout: 15000 });
    }

    // Pasos propios del maestro antes de eliminar (p. ej. el grid de precios de Bodegas)
    if (m.antesDeEliminar) {
        await m.antesDeEliminar(page, m);
        await buscarEnGrid360(page, m.grid, m.codigo);
    }

    // Eliminar
    await eliminarFilaGrid360(page, m.grid, m.codigo);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

/**
 * Inserción de duplicados: crea el registro de prueba, intenta crearlo otra vez con el mismo código y
 * valida que la aplicación lo rechace ("Ya existe un registro..."); al final borra el registro.
 * No inicia ni cierra sesión (para encadenar varios maestros en una prueba). Usa la misma definición
 * `m` que ejecutarCrudMaestro; `config` indica el módulo para desplegar el "Ver más" correcto.
 */
export async function probarDuplicadoMaestro360(page, m, config = null) {
    await abrirMaestroConfig360(page, config, m.maestro, m.grupo);
    await eliminarFilaSiExiste360(page, m.grid, m.codigo);
    const campos = [{ id: m.campoCodigo, valor: m.codigo }, ...(m.crear || [])];

    // Registro original
    await nuevoRegistroGrid360(page, m.grid);
    await llenarCampos(page, campos);
    await guardarYConfirmar(page, m.guardar, CREADO, `Crear ${m.maestro} ${m.codigo}`);
    await cerrarPestana360(page);

    // Duplicado
    await expect(toastExito(page, CREADO), 'El toast de creación no se cerró').toHaveCount(0, { timeout: 20000 });
    await abrirMaestroConfig360(page, config, m.maestro, m.grupo);
    await nuevoRegistroGrid360(page, m.grid);
    await llenarCampos(page, campos);
    await page.locator(`#${m.guardar}`).filter({ visible: true }).first().click();
    const rechazo = page.locator('.erp-toast, .swal2-popup, div, span, p')
        .filter({ visible: true })
        .filter({ hasText: /ya existe|existe un registro/i });
    const creado = await existe(toastExito(page, CREADO), 3000);
    expect(creado, `${m.maestro}: la aplicación dejó crear el código duplicado ${m.codigo}`).toBeFalsy();
    await expect(rechazo.first(), `${m.maestro}: no se mostró el mensaje de registro existente para el código ${m.codigo}`)
        .toBeAttached({ timeout: 15000 });
    if (await existe(page.locator('button.swal2-confirm').filter({ visible: true }))) {
        await page.locator('button.swal2-confirm').filter({ visible: true }).first().click();
    }
    await cerrarPestana360(page);

    // Limpieza
    await abrirMaestroConfig360(page, config, m.maestro, m.grupo);
    await eliminarFilaSiExiste360(page, m.grid, m.codigo);
    await cerrarPestana360(page);
}

/**
 * Productos (hgi360 Standard y Enterprise): valida en el formulario abierto (crear) que existan
 *  - la pestaña E-Commerce con: Visibilidad (lista de selección), Cantidad Máxima, Cantidad Mínima, Descripción Url,
 *    Producto Habilitado Desde/Hasta, Producto Nuevo Desde/Hasta y los checks Habilitar Producto y Bajo Pedido
 *  - la pestaña Descripción Corta con su editor de texto enriquecido, y que se pueda escribir en él.
 * 10-dic-2026: los campos se ubican por el texto de su etiqueta (captura de test.hgi360.com), no por id:
 * los ids de estos campos no se han validado en el navegador.
 * Se usa en los MAESTRO de Productos como `antesDeGuardar: validarPestanasProducto360`.
 */
export const TEXTO_DESCRIPCION_CORTA = 'Descripcion corta QA';

const pestanaFormulario = (page, texto) => page.locator('.dx-tab, [role="tab"]')
    .filter({ hasText: texto, visible: true });
const editorPorEtiqueta = (page, etiqueta) => page.locator('.dx-texteditor')
    .filter({ visible: true })
    .filter({ has: page.locator('.dx-texteditor-label').filter({ hasText: etiqueta }) });
const checkPorTexto = (page, texto) => page.locator('.dx-checkbox').filter({ hasText: texto, visible: true });
const tituloSeccion = (page, texto) => page.getByText(texto).filter({ visible: true });

async function abrirPestanaFormulario(page, texto, nombre) {
    const pestana = pestanaFormulario(page, texto).first();
    await expect(pestana, `No existe la pestaña "${nombre}" en el formulario de Productos`).toBeAttached({ timeout: 10000 });
    // La barra de pestañas tiene flechas: las últimas pueden quedar fuera de la vista
    await pestana.scrollIntoViewIfNeeded();
    await pestana.click();
    await page.waitForTimeout(500);
    await expect(page.locator('.erp-page-skeleton-bone').filter({ visible: true }),
        `La pestaña "${nombre}" no terminó de cargar`).toHaveCount(0, { timeout: 30000 });
}

/** Arriba (px) del primer elemento del locator. */
const arriba = async locator => (await locator.first().boundingBox()).y;

export async function validarPestanaECommerceProducto360(page) {
    await abrirPestanaFormulario(page, /^\s*E-?\s?Commerce\s*$/i, 'E-Commerce');

    const visibilidad = editorPorEtiqueta(page, /^\s*Visibilidad\s*\*?\s*$/i);
    await expect(visibilidad.first(), 'E-Commerce: no existe el campo Visibilidad').toBeVisible({ timeout: 10000 });
    await expect(visibilidad.first(), 'E-Commerce: Visibilidad no es una lista de selección')
        .toHaveClass(/dx-selectbox|dx-lookup|dx-dropdowneditor/);

    const campos = [
        [/^\s*Cantidad M[aá]xima\s*\*?\s*$/i, 'Cantidad Máxima'],
        [/^\s*Cantidad M[ií]nima\s*\*?\s*$/i, 'Cantidad Mínima'],
        [/^\s*Descripci[oó]n Url\s*\*?\s*$/i, 'Descripción Url']
    ];
    for (const [etiqueta, nombre] of campos) {
        const editor = editorPorEtiqueta(page, etiqueta);
        await expect(editor.first(), `E-Commerce: no existe el campo ${nombre}`).toBeVisible({ timeout: 10000 });
        await expect(editor.locator('.dx-texteditor-input').first(), `E-Commerce: el campo ${nombre} no tiene caja de texto`)
            .toBeAttached();
    }

    // Producto Habilitado y Producto Nuevo: cada sección con sus fechas Desde y Hasta, en ese orden en pantalla
    const habilitado = tituloSeccion(page, /^\s*Producto Habilitado\s*$/i);
    const nuevo = tituloSeccion(page, /^\s*Producto Nuevo\s*$/i);
    await expect(habilitado.first(), 'E-Commerce: no existe la sección Producto Habilitado').toBeVisible();
    await expect(nuevo.first(), 'E-Commerce: no existe la sección Producto Nuevo').toBeVisible();
    const desde = editorPorEtiqueta(page, /^\s*Desde\s*\*?\s*$/i).filter({ has: page.locator('.dx-texteditor-input') });
    const hasta = editorPorEtiqueta(page, /^\s*Hasta\s*\*?\s*$/i).filter({ has: page.locator('.dx-texteditor-input') });
    expect(await desde.count(), 'E-Commerce: deben existir 2 fechas "Desde" (Producto Habilitado y Producto Nuevo)')
        .toBeGreaterThanOrEqual(2);
    expect(await hasta.count(), 'E-Commerce: deben existir 2 fechas "Hasta" (Producto Habilitado y Producto Nuevo)')
        .toBeGreaterThanOrEqual(2);
    for (const editor of [desde.nth(0), desde.nth(1), hasta.nth(0), hasta.nth(1)]) {
        await expect(editor, 'E-Commerce: un campo Desde/Hasta no es de fecha').toHaveClass(/dx-datebox/);
    }
    const yHabilitado = await arriba(habilitado);
    const yNuevo = await arriba(nuevo);
    const yDesde1 = (await desde.nth(0).boundingBox()).y;
    const yHasta1 = (await hasta.nth(0).boundingBox()).y;
    const yDesde2 = (await desde.nth(1).boundingBox()).y;
    const yHasta2 = (await hasta.nth(1).boundingBox()).y;
    expect(yHabilitado < yDesde1 && yDesde1 < yHasta1 && yHasta1 < yNuevo,
        'E-Commerce: Producto Habilitado no tiene sus fechas Desde y Hasta').toBeTruthy();
    expect(yNuevo < yDesde2 && yDesde2 < yHasta2,
        'E-Commerce: Producto Nuevo no tiene sus fechas Desde y Hasta').toBeTruthy();

    // Checks
    await expect(checkPorTexto(page, /^\s*Habilitar Producto\s*$/i).first(),
        'E-Commerce: no existe el check Habilitar Producto').toBeVisible();
    await expect(checkPorTexto(page, /^\s*Bajo Pedido\s*$/i).first(),
        'E-Commerce: no existe el check Bajo Pedido').toBeVisible();
}

export async function validarPestanaDescripcionCortaProducto360(page, texto = TEXTO_DESCRIPCION_CORTA) {
    await abrirPestanaFormulario(page, /^\s*Descripci[oó]n Corta\s*$/i, 'Descripción Corta');

    const editor = page.locator('.dx-htmleditor').filter({ visible: true });
    await expect(editor.first(), 'Descripción Corta: no existe el editor de texto').toBeVisible({ timeout: 10000 });
    await expect(editor.first().locator('.dx-htmleditor-toolbar, .ql-toolbar, [role="toolbar"]').first(),
        'Descripción Corta: el editor no tiene la barra de formato').toBeVisible();
    const contenido = editor.first().locator('.ql-editor, [contenteditable]').first();
    await expect(contenido, 'Descripción Corta: el editor no es editable').toHaveAttribute('contenteditable', 'true');
    await contenido.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.type(texto);
    await expect(contenido, 'Descripción Corta: no se pudo escribir en el editor').toContainText(texto);
}

/** Las dos validaciones anteriores; firma de los ganchos de ejecutarCrudMaestro: (page, m). */
export async function validarPestanasProducto360(page) {
    await validarPestanaECommerceProducto360(page);
    await validarPestanaDescripcionCortaProducto360(page);
}
