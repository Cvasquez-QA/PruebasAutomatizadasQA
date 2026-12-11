import { Selector } from 'testcafe';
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
    ingresarAplicacion
} from './HelpersHgi360Web.js';
import { abrirMaestroConfig360 } from './MenuMaestros360.js';

/**
 * CRUD genérico para los maestros de test.hgi360.com (React).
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

const toastExito = texto => Selector('.erp-toast[data-type="success"]').withText(texto).filterVisible();
const toastProblema = Selector('.erp-toast[data-type="error"], .erp-toast[data-type="warning"]').filterVisible();
const avisoVisible = Selector('.swal2-container:not(.swal2-backdrop-hide) .swal2-popup').filterVisible();
// Solo opciones visibles: al elegir en varias listas seguidas, la anterior puede seguir en el DOM cerrándose
// 25-nov-2026: solo los elementos de la lista (.dx-list-item-content). Con .dx-item-content también entraban los campos
// del popup de edición, y una opción parcial como "GENERAL" coincidía con otro campo ya lleno (p. ej. Línea en Precios).
const opciones = Selector('.dx-overlay-content').filterVisible().find('.dx-list-item-content').filterVisible();

const escaparRegex = texto => String(texto).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Ejecuta una promesa con límite de tiempo; si no responde, sigue sin bloquear la prueba. */
const conLimite = (promesa, ms) => Promise.race([promesa, new Promise(resolve => setTimeout(resolve, ms))]);

/**
 * Deja el navegador limpio antes de cada prueba: borra caché, cookies y almacenamiento
 * (localStorage, sessionStorage, IndexedDB, Cache Storage, service workers) de la app y del API,
 * y vuelve a cargar la página de inicio. Así la app no restaura pestañas ni sesión de la prueba anterior.
 * Cada llamada al navegador tiene límite de 10 s para que la limpieza nunca deje la prueba pegada.
 */
export async function prepararNavegador360(t, url) {
    try {
        const client = await conLimite(t.getCurrentCDPSession(), 10000);
        if (client) {
            await conLimite(client.Network.enable(), 10000);
            await conLimite(client.Network.clearBrowserCache(), 10000);
            await conLimite(client.Network.clearBrowserCookies(), 10000);
            const origenes = new Set([new URL(url).origin, 'https://srvtest.hgi360.com']);
            for (const origin of origenes) {
                await conLimite(client.Storage.clearDataForOrigin({ origin, storageTypes: 'all' }), 10000);
            }
        }
    } catch (e) {
        // Sin CDP (p. ej. --disable-native-automation): se continúa con la recarga
    }
    await t.navigateTo(url);
}

/** Borra la caché del navegador al terminar la prueba (con límite de tiempo, nunca bloquea). */
export async function limpiarCache360(t) {
    try {
        const client = await conLimite(t.getCurrentCDPSession(), 10000);
        if (client) {
            await conLimite(client.Network.enable(), 10000);
            await conLimite(client.Network.clearBrowserCache(), 10000);
        }
    } catch (e) {
        // sin CDP: nada que limpiar
    }
}

const CREADO = /almacenad|guardad|cread/i;
const ACTUALIZADO = /actualizad/i;

/**
 * Abre un maestro del menú Maestros sin depender del orden de las tarjetas
 * (en POS las tarjetas y sus "ver más" no están en el mismo orden que en Administrativo).
 */
export async function abrirMaestroMenu360(t, nombreMaestro) {
    const opcion = Selector('#ErpMenuCardGrid .erp-menu-child-text').withExactText(nombreMaestro).filterVisible();
    const verMas = Selector('#ErpMenuCardGrid .erp-menu-card-vermas').filterVisible();

    await t.click(Selector('#ErpSidebarModulos span').withExactText('Maestros'));
    if (!await opcion.with({ timeout: 3000 }).exists) {
        const total = await verMas.count;
        for (let i = 0; i < total; i++) {
            await t.click(verMas.nth(i));
        }
    }
    await t
        .expect(opcion.with({ timeout: 8000 }).exists).ok(`No se encontró el maestro "${nombreMaestro}" en el menú`)
        .click(opcion)
        .wait(1500);
}

/** Elige una opción del lookup abierto. */
export async function elegirOpcion(t, opcion) {
    let candidata;
    if (opcion instanceof RegExp) {
        candidata = opciones.withText(opcion);
    } else if (await opciones.withExactText(String(opcion)).with({ timeout: 3000 }).exists) {
        candidata = opciones.withExactText(String(opcion));
    } else if (await opciones.withText(new RegExp(`^\\s*${escaparRegex(opcion)}`)).with({ timeout: 1000 }).exists) {
        candidata = opciones.withText(new RegExp(`^\\s*${escaparRegex(opcion)}`));
    } else {
        candidata = opciones.withText(String(opcion));
    }
    const listaAbierta = Selector('.dx-overlay-content[aria-label="Dropdown"]').filterVisible();
    await t.expect(candidata.with({ timeout: 10000 }).exists).ok(`No apareció la opción "${opcion}" en la lista`);
    // 23-nov-2026: si la lista todavía está cargando sus datos el clic se pierde y la lista sigue abierta:
    // se reintenta hasta 3 veces y se espera a que se cierre para que la siguiente lista no tome opciones de esta
    for (let intento = 0; intento < 3; intento++) {
        if (intento > 0 && !await candidata.exists) {
            break;
        }
        await t.wait(intento === 0 ? 300 : 1000).click(candidata.nth(0));
        const inicio = Date.now();
        while (await listaAbierta.exists && Date.now() - inicio < 3000) {
            await t.wait(300);
        }
        if (!await listaAbierta.exists) {
            break;
        }
    }
    await t.expect(listaAbierta.exists).notOk(`No se cerró la lista después de elegir "${opcion}"`, { timeout: 5000 });
}

/** Llena los campos del formulario abierto. */
export async function llenarCampos(t, campos = []) {
    for (const campo of campos) {
        const raiz = `#${campo.id}`;
        await t.expect(Selector(raiz).filterVisible().with({ timeout: 10000 }).exists)
            .ok(`No apareció el campo ${campo.id} en el formulario`);

        switch (campo.tipo) {
            case 'check':
                await t.click(`${raiz} .dx-checkbox-icon`);
                break;
            case 'pestana': // clic en una pestaña del formulario, p. ej. tabs_bodegas_Precios
                // Con muchas pestañas (Terceros en edición) las últimas quedan fuera de la barra
                await t.scrollIntoView(raiz).click(raiz).wait(500);
                // Al cambiar de pestaña la app pone una capa "Cargando datos…" encima de los grids hasta que cargan
                await t.expect(Selector('.erp-page-skeleton-bone').filterVisible().exists)
                    .notOk(`La pestaña ${campo.id} no terminó de cargar`, { timeout: 30000 });
                break;
            case 'radio': { // opción de un RadioGroup por su texto
                const radio = Selector(`${raiz} .dx-radiobutton`).withExactText(String(campo.opcion));
                await t
                    .click(radio)
                    .expect(radio.hasClass('dx-radiobutton-checked')).ok(`No quedó marcada la opción "${campo.opcion}" en ${campo.id}`);
                break;
            }
            case 'imagen': // archivo en el uploader de imagen; la ruta es relativa a la carpeta de la prueba
                await t.setFilesToUpload(`${raiz} input[type="file"]`, campo.archivo);
                if (campo.vistaPrevia) {
                    await t.expect(Selector(campo.vistaPrevia).filterVisible().with({ timeout: 10000 }).exists)
                        .ok(`No se mostró la imagen cargada en ${campo.id}`);
                }
                break;
            case 'lookup':
                await t.click(`${raiz} .dx-lookup-field`);
                if (campo.filtro) {
                    await filtrarPor(t, campo.filtro);
                }
                await elegirOpcion(t, campo.opcion);
                break;
            default: // texto, número y área
                await t
                    .typeText(`${raiz} .dx-texteditor-input`, String(campo.valor), { replace: true })
                    .pressKey('tab');
        }
    }
}

/**
 * Pulsa Guardar y espera la confirmación. Se da por guardado si aparece el toast/aviso de éxito o,
 * como en POS Gourmet (que no muestra toast), si el formulario se cierra sin aviso de error.
 * Si nada de eso pasa, falla mostrando el mensaje de la aplicación.
 */
export async function guardarYConfirmar(t, idGuardar, textoExito, accion) {
    const guardar = Selector(`#${idGuardar}`).filterVisible();
    await t.click(guardar);

    // Terceros y Establecimientos preguntan con un diálogo si se quiere llenar la información adicional
    const infoAdicional = avisoVisible.withText(/informaci[oó]n adicional/i);
    const exito = Selector('.erp-toast, .swal2-container:not(.swal2-backdrop-hide) .swal2-popup')
        .filterVisible()
        .withText(textoExito);
    // 25-nov-2026: en POS Gourmet no hay toast de éxito; el formulario simplemente se cierra
    const formularioCerrado = async () => {
        if (await guardar.exists || await avisoVisible.exists) {
            return false;
        }
        await t.wait(1000);
        return !await guardar.exists && !await toastProblema.exists;
    };
    // Se consulta en ciclo: en Terceros la respuesta llega unos segundos después y `exists` no siempre espera el timeout
    const inicio = Date.now();
    let guardado = false;
    while (Date.now() - inicio < 60000) {
        if (await exito.exists || await infoAdicional.exists || await formularioCerrado()) {
            guardado = true;
            break;
        }
        if (await toastProblema.exists) {
            break;
        }
        await t.wait(500);
    }
    if (guardado) {
        const inicioInfo = Date.now();
        while (!await infoAdicional.exists && Date.now() - inicioInfo < 3000) {
            await t.wait(500);
        }
        if (await infoAdicional.exists) {
            await t.click(infoAdicional.find('button').withExactText('No'));
        }
        await t.wait(1000);
        return;
    }
    let mensaje = 'sin mensaje en pantalla';
    if (await toastProblema.exists) {
        mensaje = await toastProblema.innerText;
    } else if (await avisoVisible.exists) {
        mensaje = await avisoVisible.innerText;
    }
    await t.expect(false).ok(`${accion}: la aplicación no confirmó el guardado. Mensaje: ${mensaje.replace(/\s+/g, ' ')}`);
}

/**
 * Busca en el grid y, si la fila no aparece, pulsa "Actualizar" (#BtnRefresh...) y vuelve a buscar.
 * 25-nov-2026: en POS Gourmet (Cajas, Establecimientos, Ensamble) el grid no se refresca solo al guardar.
 */
export async function buscarConRefresco360(t, gridId, buscar, textoFila = buscar) {
    await buscarEnGrid360(t, gridId, buscar);
    if (await filaGrid360(gridId, textoFila).with({ timeout: 5000 }).exists) {
        return;
    }
    const actualizar = Selector('[id^="BtnRefresh"]').filterVisible();
    if (await actualizar.exists) {
        await t.click(actualizar.nth(0)).wait(2000);
        await buscarEnGrid360(t, gridId, buscar);
    }
}

/**
 * Guardar de un formulario que al guardar no muestra aviso de éxito (p. ej. la edición de Terceros):
 * se da por guardado cuando el formulario se cierra sin aviso de error.
 */
export async function guardarSinAviso(t, idGuardar, accion) {
    const guardar = Selector(`#${idGuardar}`).filterVisible();
    await t.click(guardar);
    const inicio = Date.now();
    while (await guardar.exists && !await toastProblema.exists && Date.now() - inicio < 60000) {
        await t.wait(500);
    }
    if (await toastProblema.exists || await guardar.exists) {
        let mensaje = 'el formulario no se cerró';
        if (await toastProblema.exists) {
            mensaje = await toastProblema.innerText;
        } else if (await avisoVisible.exists) {
            mensaje = await avisoVisible.innerText;
        }
        await t.expect(false).ok(`${accion}: no se pudo guardar. Mensaje: ${mensaje.replace(/\s+/g, ' ')}`);
    }
    await t.wait(1000);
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
 *   antesDeGuardar,            // opcional: async (t, m) => {...} se ejecuta al crear, después de llenar los campos y antes de Guardar
 *   antesDeEliminar,           // opcional: async (t, m) => {...} se ejecuta antes de eliminar el registro
 *   editarSinAviso             // opcional: true si al guardar la edición la aplicación no muestra aviso (Terceros)
 * }
 */
export async function ejecutarCrudMaestro(t, config, m) {
    await ingresarAplicacion(t, config);
    // Despliega el "Ver más" de la tarjeta según el módulo del usuario (config.modulo): ver MenuMaestros360.js
    await abrirMaestroConfig360(t, config, m.maestro, m.grupo);
    await minimizarMenu360(t);
    await eliminarFilaSiExiste360(t, m.grid, m.codigo);

    // Crear
    await nuevoRegistroGrid360(t, m.grid);
    await llenarCampos(t, [{ id: m.campoCodigo, valor: m.codigo }, ...(m.crear || [])]);
    // Validaciones propias del maestro sobre el formulario de creación (p. ej. pestañas E-Commerce de Productos)
    if (m.antesDeGuardar) {
        await m.antesDeGuardar(t, m);
    }
    await guardarYConfirmar(t, m.guardar, CREADO, `Crear ${m.maestro} ${m.codigo}`);
    await buscarConRefresco360(t, m.grid, m.codigo);
    await t
        .expect(filaGrid360(m.grid, m.codigo).with({ timeout: 15000 }).exists)
        .ok(`No se encontró ${m.codigo} en ${m.maestro} después de crearlo`);

    // Editar
    await accionFilaGrid360(t, m.grid, m.codigo, 'Editar');
    await t.expect(Selector(`#${m.guardar}`).filterVisible().with({ timeout: 15000 }).exists)
        .ok(`No se abrió el formulario de edición de ${m.maestro}`);
    await llenarCampos(t, m.editar || []);
    if (m.editarSinAviso) {
        await guardarSinAviso(t, m.guardar, `Editar ${m.maestro} ${m.codigo}`);
    } else {
        await guardarYConfirmar(t, m.guardar, ACTUALIZADO, `Editar ${m.maestro} ${m.codigo}`);
    }
    await buscarConRefresco360(t, m.grid, m.codigo, m.validarEditado !== undefined ? m.validarEditado : m.codigo);
    if (m.validarEditado !== undefined) {
        await t
            .expect(filaGrid360(m.grid, m.validarEditado).with({ timeout: 15000 }).exists)
            .ok(`No se ve "${m.validarEditado}" en ${m.maestro} después de editar ${m.codigo}`);
    }

    // Pasos propios del maestro antes de eliminar (p. ej. el grid de precios de Bodegas)
    if (m.antesDeEliminar) {
        await m.antesDeEliminar(t, m);
        await buscarEnGrid360(t, m.grid, m.codigo);
    }

    // Eliminar
    await eliminarFilaGrid360(t, m.grid, m.codigo);
    await cerrarPestana360(t);
    await cerrarSesion360(t);
}

/**
 * Inserción de duplicados: crea el registro de prueba, intenta crearlo otra vez con el mismo código y
 * valida que la aplicación lo rechace ("Ya existe un registro..."); al final borra el registro.
 * No inicia ni cierra sesión (para encadenar varios maestros en una prueba). Usa la misma definición
 * `m` que ejecutarCrudMaestro; `config` indica el módulo para desplegar el "Ver más" correcto.
 */
export async function probarDuplicadoMaestro360(t, m, config = null) {
    await abrirMaestroConfig360(t, config, m.maestro, m.grupo);
    await eliminarFilaSiExiste360(t, m.grid, m.codigo);
    const campos = [{ id: m.campoCodigo, valor: m.codigo }, ...(m.crear || [])];

    // Registro original
    await nuevoRegistroGrid360(t, m.grid);
    await llenarCampos(t, campos);
    await guardarYConfirmar(t, m.guardar, CREADO, `Crear ${m.maestro} ${m.codigo}`);
    await cerrarPestana360(t);

    // Duplicado
    await t.expect(toastExito(CREADO).exists).notOk('El toast de creación no se cerró', { timeout: 20000 });
    await abrirMaestroConfig360(t, config, m.maestro, m.grupo);
    await nuevoRegistroGrid360(t, m.grid);
    await llenarCampos(t, campos);
    await t.click(Selector(`#${m.guardar}`).filterVisible());
    const rechazo = Selector('.erp-toast, .swal2-popup, div, span, p')
        .filterVisible()
        .withText(/ya existe|existe un registro/i);
    const creado = await toastExito(CREADO).with({ timeout: 3000 }).exists;
    await t
        .expect(creado).notOk(`${m.maestro}: la aplicación dejó crear el código duplicado ${m.codigo}`)
        .expect(rechazo.with({ timeout: 15000 }).exists)
        .ok(`${m.maestro}: no se mostró el mensaje de registro existente para el código ${m.codigo}`);
    if (await Selector('button.swal2-confirm').filterVisible().exists) {
        await t.click(Selector('button.swal2-confirm').filterVisible());
    }
    await cerrarPestana360(t);

    // Limpieza
    await abrirMaestroConfig360(t, config, m.maestro, m.grupo);
    await eliminarFilaSiExiste360(t, m.grid, m.codigo);
    await cerrarPestana360(t);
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

const pestanaFormulario = texto => Selector('.dx-tab, [role="tab"]').filterVisible().withText(texto);
const editorPorEtiqueta = etiqueta => Selector('.dx-texteditor-label').filterVisible().withText(etiqueta)
    .parent('.dx-texteditor');
const checkPorTexto = texto => Selector('.dx-checkbox').filterVisible().withText(texto);
const tituloSeccion = texto => Selector('div, span, label, p, h1, h2, h3, h4, h5, h6, legend')
    .filterVisible()
    .withText(texto)
    .filter(nodo => !nodo.querySelector('.dx-texteditor'));

async function abrirPestanaFormulario(t, texto, nombre) {
    const pestana = pestanaFormulario(texto).nth(0);
    await t
        .expect(pestana.with({ timeout: 10000 }).exists).ok(`No existe la pestaña "${nombre}" en el formulario de Productos`)
        // La barra de pestañas tiene flechas: las últimas pueden quedar fuera de la vista
        .scrollIntoView(pestana)
        .click(pestana)
        .wait(500)
        .expect(Selector('.erp-page-skeleton-bone').filterVisible().exists)
        .notOk(`La pestaña "${nombre}" no terminó de cargar`, { timeout: 30000 });
}

const arriba = async selector => (await selector.boundingClientRect).top;

export async function validarPestanaECommerceProducto360(t) {
    await abrirPestanaFormulario(t, /^\s*E-?\s?Commerce\s*$/i, 'E-Commerce');

    const visibilidad = editorPorEtiqueta(/^\s*Visibilidad\s*\*?\s*$/i).nth(0);
    await t.expect(visibilidad.with({ timeout: 10000 }).exists).ok('E-Commerce: no existe el campo Visibilidad');
    await t.expect(visibilidad.getAttribute('class')).match(/dx-selectbox|dx-lookup|dx-dropdowneditor/,
        'E-Commerce: Visibilidad no es una lista de selección');

    const campos = [
        [/^\s*Cantidad M[aá]xima\s*\*?\s*$/i, 'Cantidad Máxima'],
        [/^\s*Cantidad M[ií]nima\s*\*?\s*$/i, 'Cantidad Mínima'],
        [/^\s*Descripci[oó]n Url\s*\*?\s*$/i, 'Descripción Url']
    ];
    for (const [etiqueta, nombre] of campos) {
        const editor = editorPorEtiqueta(etiqueta).nth(0);
        await t
            .expect(editor.with({ timeout: 10000 }).exists).ok(`E-Commerce: no existe el campo ${nombre}`)
            .expect(editor.find('.dx-texteditor-input').exists).ok(`E-Commerce: el campo ${nombre} no tiene caja de texto`);
    }

    // Producto Habilitado y Producto Nuevo: cada sección con sus fechas Desde y Hasta, en ese orden en pantalla
    const habilitado = tituloSeccion(/^\s*Producto Habilitado\s*$/i).nth(-1);
    const nuevo = tituloSeccion(/^\s*Producto Nuevo\s*$/i).nth(-1);
    await t
        .expect(habilitado.exists).ok('E-Commerce: no existe la sección Producto Habilitado')
        .expect(nuevo.exists).ok('E-Commerce: no existe la sección Producto Nuevo');
    const desde = editorPorEtiqueta(/^\s*Desde\s*\*?\s*$/i);
    const hasta = editorPorEtiqueta(/^\s*Hasta\s*\*?\s*$/i);
    await t
        .expect(desde.count).gte(2, 'E-Commerce: deben existir 2 fechas "Desde" (Producto Habilitado y Producto Nuevo)')
        .expect(hasta.count).gte(2, 'E-Commerce: deben existir 2 fechas "Hasta" (Producto Habilitado y Producto Nuevo)');
    for (const editor of [desde.nth(0), desde.nth(1), hasta.nth(0), hasta.nth(1)]) {
        await t.expect(editor.hasClass('dx-datebox')).ok('E-Commerce: un campo Desde/Hasta no es de fecha');
    }
    const yHabilitado = await arriba(habilitado);
    const yNuevo = await arriba(nuevo);
    const yDesde1 = await arriba(desde.nth(0));
    const yHasta1 = await arriba(hasta.nth(0));
    const yDesde2 = await arriba(desde.nth(1));
    const yHasta2 = await arriba(hasta.nth(1));
    await t
        .expect(yHabilitado < yDesde1 && yDesde1 < yHasta1 && yHasta1 < yNuevo).ok('E-Commerce: Producto Habilitado no tiene sus fechas Desde y Hasta')
        .expect(yNuevo < yDesde2 && yDesde2 < yHasta2).ok('E-Commerce: Producto Nuevo no tiene sus fechas Desde y Hasta');

    // Checks
    await t
        .expect(checkPorTexto(/^\s*Habilitar Producto\s*$/i).exists).ok('E-Commerce: no existe el check Habilitar Producto')
        .expect(checkPorTexto(/^\s*Bajo Pedido\s*$/i).exists).ok('E-Commerce: no existe el check Bajo Pedido');
}

export async function validarPestanaDescripcionCortaProducto360(t, texto = TEXTO_DESCRIPCION_CORTA) {
    await abrirPestanaFormulario(t, /^\s*Descripci[oó]n Corta\s*$/i, 'Descripción Corta');

    const editor = Selector('.dx-htmleditor').filterVisible().nth(0);
    const contenido = editor.find('.ql-editor, [contenteditable]').nth(0);
    await t
        .expect(editor.with({ timeout: 10000 }).exists).ok('Descripción Corta: no existe el editor de texto')
        .expect(editor.find('.dx-htmleditor-toolbar, .ql-toolbar, [role="toolbar"]').filterVisible().exists)
        .ok('Descripción Corta: el editor no tiene la barra de formato')
        .expect(contenido.getAttribute('contenteditable')).eql('true', 'Descripción Corta: el editor no es editable')
        .click(contenido)
        .typeText(contenido, texto, { replace: true })
        .expect(contenido.innerText).contains(texto, 'Descripción Corta: no se pudo escribir en el editor');
}

/** Las dos validaciones anteriores; firma de los ganchos de ejecutarCrudMaestro: (t, m). */
export async function validarPestanasProducto360(t) {
    await validarPestanaECommerceProducto360(t);
    await validarPestanaDescripcionCortaProducto360(t);
}
