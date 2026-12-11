import { test, expect } from '@playwright/test';
import {
    ejecutarCrudMaestro,
    llenarCampos,
    elegirOpcion
} from '../../../../../../Funciones/HelpersMaestros360PW.js';
import {
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPopup360,
    eliminarFilaGrid360,
    escribirCampoPopup360,
    filaGrid360,
    popupEdicion360,
    existe,
    textoExacto
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/*
 * Terceros - test.hgi360.com (Maestros > terceros). Selectores validados en el navegador el 17-nov-2026.
 *
 * Crear:  diligencia todos los campos de Datos Generales, Condiciones comerciales, Información Tributaria y
 *         Parámetros (las pestañas que tiene el formulario nuevo).
 * Editar: cambia campos de varias pestañas y diligencia Puntos (pestaña que solo aparece en edición).
 * Grids:  solo existen en edición. Se crean los registros, se cierra el tercero, se vuelve a abrir en edición
 *         y ahí se editan y se eliminan:
 *           Información Tributaria: Otras Responsabilidades, Otras Actividades Económicas
 *           Contactos: Contactos, Cargos del contacto, Referencias del contacto
 *           Precios: Precios del tercero
 *           Otros: Terceros vinculados (dependencias), Teléfonos
 *         Movimiento y Puntos son de consulta: se valida que carguen.
 * Pendiente: no se encontró en la aplicación una opción de impresión de Habeas Data (ni en el formulario, ni al
 *            marcar las casillas, ni al guardar, ni en "Ver"); solo se diligencian las casillas.
 */

const CODIGO = '1010101099';
const DIRECCION_EDIT = 'Calle 1 QA Edit';
const OPCION_CERO = /^\s*0 - /; // listas de terceros y parámetros: se elige el registro 0

const pestana = id => ({ id, tipo: 'pestana' });

const GENERAL = [
    pestana('tabs_tercero_General'),
    { id: 'txtTercero_Tipo_Id', tipo: 'lookup', opcion: 'CC - Cedula de Ciudadania' },
    { id: 'txtTercero_Tipo_Persona', tipo: 'lookup', opcion: 'Natural' },
    { id: 'txtTercero_PApellido', valor: 'PruebaQA' },
    { id: 'txtTercero_SApellido', valor: 'Automatica' },
    { id: 'txtTercero_PNombre', valor: 'Tercero' },
    { id: 'txtTercero_SNombre', valor: 'QA' },
    { id: 'txtTercero_NombreComercial', valor: 'Comercial QA' },
    { id: 'txtTercero_FechaIng', valor: '2026-11-17' },
    { id: 'txtTercero_CodigoAux', valor: 'AUXQA1' },
    { id: 'txtTercero_Celular', valor: '3001112233' },
    { id: 'txtTercero_Email', valor: 'terceroqa@gmail.com' },
    { id: 'txtTercero_Telefono', valor: '6041234567' },
    { id: 'txtTercero_Fax', valor: '6047654321' },
    { id: 'txtTercero_EmailFE', valor: 'facturaqa@gmail.com' },
    { id: 'txtTercero_Web', valor: 'www.terceroqa.com' },
    { id: 'txtTercero_TipoTercero', tipo: 'lookup', opcion: '2 - Clientes' },
    { id: 'txtTercero_Direccion', valor: 'Calle 1 QA' },
    { id: 'txtTercero_Ciudad', tipo: 'lookup', opcion: 'MEDELLIN' },
    { id: 'txtTercero_Sector', tipo: 'lookup', opcion: 'INDUSTRIAL' },
    { id: 'txtTercero_Sucursal', tipo: 'lookup', opcion: 'MEDELLIN' },
    { id: 'txtTercero_Barrio', tipo: 'lookup', opcion: '0' },
    { id: 'txtTercero_Vendedor', tipo: 'lookup', opcion: '0' },
    { id: 'txtTercero_LineaNegocio', valor: 'Linea QA' },
    { id: 'txtTercero_CodigoPostalDIAN', tipo: 'lookup', opcion: '050001' },
    { id: 'txtTercero_Direccion2', valor: 'Carrera 2 QA' },
    { id: 'txtTercero_Estado', tipo: 'lookup', opcion: '1 - Activo' },
    { id: 'txtTercero_Marcado', tipo: 'check' },
    // Habeas Data
    { id: 'txtTercero_SmsHabeasData', tipo: 'check' },
    { id: 'txtTercero_EmailHabeasData', tipo: 'check' },
    { id: 'txtTercero_TelefonoHabeasData', tipo: 'check' },
    { id: 'txtTercero_DireccionHabeasData', tipo: 'check' }
];

const CONDICIONES = [
    pestana('tabs_tercero_Condiciones'),
    { id: 'txtTercero_Descuento', valor: '5' },
    { id: 'txtTercero_DocumentoAuxiliar', valor: '1' },
    { id: 'txtTercero_Plazo', valor: '30' },
    { id: 'txtTercero_DiasGracia', valor: '5' },
    { id: 'txtTercero_Cupo', valor: '1000000' },
    { id: 'txtTercero_BloqueaCupo', tipo: 'check' }
];

const TRIBUTARIA = [
    pestana('tabs_tercero_Tributaria'),
    { id: 'txtTercero_Regimen_Ventas', tipo: 'lookup', opcion: '2 - 48 - Impuesto sobre las ventas - IVA' },
    { id: 'txtTercero_Resp05', tipo: 'check' },
    { id: 'txtTercero_Resp07', tipo: 'check' },
    { id: 'txtTercero_Resp09', tipo: 'check' },
    { id: 'txtTercero_Resp13', tipo: 'check' },
    { id: 'txtTercero_Resp15', tipo: 'check' },
    { id: 'txtTercero_Resp35', tipo: 'check' },
    { id: 'txtTercero_Actividad_Economica', tipo: 'lookup', opcion: '01 - General' },
    { id: 'txtTercero_RetenedorIca', tipo: 'check' },
    { id: 'txtTercero_NoManejaBaseReteIva', tipo: 'check' },
    { id: 'txtTercero_NoManejaBaseReteFte', tipo: 'check' },
    { id: 'txtTercero_ContratoEstabilidadJuridica', tipo: 'check' },
    { id: 'txtTercero_ImpuestoSaludable', tipo: 'check' },
    { id: 'txtTercero_TipoContrato', tipo: 'lookup', opcion: '0' }
];

const PARAMETROS = [
    pestana('tabs_tercero_Parametros'),
    { id: 'txtTercero_Cuenta', valor: '123456789' },
    { id: 'txtTipo', tipo: 'lookup', opcion: 'Ahorros' },
    { id: 'txtTercero_Entidad', tipo: 'lookup', opcion: 'BANCOLOMBIA' },
    { id: 'txtTercero_CiudadBanco', tipo: 'lookup', opcion: 'MEDELLIN' },
    { id: 'txtTercero_CodigoBanco', valor: '07' },
    { id: 'TxtTerceros_Observaciones', valor: 'Observacion tercero QA', tipo: 'area' },
    { id: 'TxtTerceros_StrDato0', valor: 'Dato0 QA' },
    { id: 'TxtTerceros_StrDato1', valor: 'Dato1 QA' },
    { id: 'TxtTerceros_StrDato2', valor: 'Dato2 QA' },
    { id: 'TxtTerceros_StrDato3', valor: 'Dato3 QA' },
    { id: 'TxtTerceros_StrDato4', valor: 'Dato4 QA' },
    { id: 'TxtTerceros_StrDato5', valor: 'dato5qa@gmail.com' },
    { id: 'TxtTerceros_StrDato6', valor: 'dato6qa@gmail.com' },
    { id: 'TxtTerceros_StrDato7', valor: 'Dato7 QA' },
    { id: 'TxtTerceros_StrContactoTecnico1', valor: 'Contacto1 QA' },
    { id: 'TxtTerceros_StrContactoTecnico2', valor: 'Contacto2 QA' },
    { id: 'TxtTerceros_StrRepLegal', valor: 'Tecnico3 QA' },
    { id: 'TxtTerceros_StrContactoComercal', valor: 'Tecnico4 QA' },
    { id: 'TxtTerceros_StrContactoCartera', valor: 'Tecnico5 QA' },
    { id: 'TxtTerceros_StrEan', valor: '7701234567890' },
    { id: 'TxtTerceros_IntDato1', valor: '1' },
    { id: 'TxtTerceros_IntDato2', valor: '2' },
    { id: 'txtTercero_StrRepresentante', tipo: 'lookup', opcion: OPCION_CERO },
    { id: 'txtTercero_StrProvTecnologico', tipo: 'lookup', opcion: OPCION_CERO },
    { id: 'txtTercero_StrParametro1', tipo: 'lookup', opcion: OPCION_CERO },
    { id: 'txtTercero_StrParametro2', tipo: 'lookup', opcion: OPCION_CERO },
    { id: 'txtTercero_StrParametro3', tipo: 'lookup', opcion: OPCION_CERO },
    { id: 'txtTercero_StrParametro4', tipo: 'lookup', opcion: OPCION_CERO },
    { id: 'txtTercero_StrParametro5', tipo: 'lookup', opcion: OPCION_CERO }
];

const MAESTRO = {
    maestro: 'Terceros',
    grupo: 'terceros',
    grid: 'gridTerceros',
    guardar: 'BtnGuardarTercero_btn',
    campoCodigo: 'txtTercero_Id',
    codigo: CODIGO,
    crear: [...GENERAL, ...CONDICIONES, ...TRIBUTARIA, ...PARAMETROS],
    editar: [
        pestana('tabs_tercero_General'),
        { id: 'txtTercero_Direccion', valor: DIRECCION_EDIT },
        { id: 'txtTercero_CodigoAux', valor: 'AUXQA2' },
        pestana('tabs_tercero_Condiciones'),
        { id: 'txtTercero_Plazo', valor: '45' },
        pestana('tabs_tercero_Tributaria'),
        { id: 'txtTercero_ImpuestoSaludable', tipo: 'check' }, // se desmarca
        pestana('tabs_tercero_Puntos'),
        { id: 'txtTercero_StrCategoriaPuntos', tipo: 'lookup', opcion: '0 - GENERAL' }
    ],
    validarEditado: DIRECCION_EDIT,
    // Al guardar la edición de un tercero la aplicación no muestra "Registro actualizado" (17-nov-2026)
    editarSinAviso: true,
    antesDeEliminar: crudGridsTercero
};

/* ---------------------------------------------------------------------------
 * Grids de la edición del tercero (popup "Edit form")
 * -------------------------------------------------------------------------*/

const GRID = {
    responsabilidades: 'gridTercerosResponsabilidades',
    actividades: 'gridTercerosActividadesEco',
    contactos: 'gridContactos',
    cargos: 'gridContactosCargo',
    referencias: 'gridContactosReferencia',
    precios: 'gridTercerosPrecios',
    vinculados: 'gridTercerosVinculados',
    telefonos: 'gridTercerosTelefonos'
};

const RESPONSABILIDAD = '02 - Gravamen a los movimientos financieros';
const RESPONSABILIDAD_EDIT = '03 - Impuesto al patrimonio';
const ACTIVIDAD = '0111 - Cultivo de cereales (excepto arroz), legumbres y semillas oleaginosas';
const ACTIVIDAD_EDIT = '0112 - Cultivo de arroz';
const CONTACTO = 'QACON1';
const CONTACTO_NOMBRE_EDIT = 'NombreQAEdit';
const CARGO = '1 - DP Administrativo';
const REFERENCIA = '1 - HGI Administrativo';
const PRECIO_EN_GRID = '5000,00';
const PRECIO_EDIT_EN_GRID = '6000,00';
const VINCULADO = 'DependenciaQA';
const VINCULADO_EDIT = 'DependenciaQAEdit';
const TELEFONO = '3001234567';
const TELEFONO_EDIT = '3007654321';

const formTercero = page => page.locator('#BtnGuardarTercero_btn').filter({ visible: true });
const toastVisible = page => page.locator('.erp-toast').filter({ visible: true });
// Capa "Cargando datos…" que la app pone sobre los grids al cambiar de pestaña o recargar; tapa los botones
const cargandoDatos = page => page.locator('.erp-page-skeleton-bone').filter({ visible: true });
const lookupPopup = (page, campo) => popupEdicion360(page).locator(`.dx-lookup-field[id$="_${campo}"]`);
const celda = (page, grid, filaTexto, texto) => filaGrid360(page, grid, filaTexto).locator('td').filter({ hasText: textoExacto(String(texto)) });

/** El aviso verde de la aplicación puede tapar el Guardar del popup: se espera a que desaparezca. */
const esperarSinAvisos = async page => {
    await expect(toastVisible(page), 'El aviso de la aplicación no desapareció').toHaveCount(0, { timeout: 15000 });
};

const esperarCarga = async page => {
    await expect(cargandoDatos(page), 'La pantalla no terminó de cargar ("Cargando datos…")').toHaveCount(0, { timeout: 30000 });
};

const abrirPestana = async (page, id) => {
    await llenarCampos(page, [pestana(id)]);
    await esperarCarga(page);
};

const nuevoEnGrid = async (page, grid) => {
    const agregar = page.locator(`#${grid} [aria-label="Agregar una fila"]`).filter({ visible: true });
    await expect(agregar.first(), `No apareció "Agregar una fila" en ${grid}`).toBeAttached({ timeout: 10000 });
    // Si el clic cae mientras el grid se recarga no abre nada: se reintenta
    for (let intento = 0; intento < 3 && !await existe(popupEdicion360(page)); intento++) {
        await esperarCarga(page);
        await agregar.first().click();
        await existe(popupEdicion360(page), 5000);
    }
    await expect(popupEdicion360(page).first(), `No se abrió el popup de ${grid}`).toBeAttached({ timeout: 5000 });
};

/**
 * Abre la edición de la fila y espera a que el popup muestre los datos del registro (listo: función que devuelve
 * true cuando ya cargó). Si se cambia un campo antes, la carga lo sobrescribe, "Guardar" queda deshabilitado
 * y el popup no se cierra (23-nov-2026).
 */
const editarEnGrid = async (page, grid, texto, listo = null) => {
    // 24-nov-2026: si el clic en "Editar" cae mientras el grid se recarga no abre nada: se reintenta
    for (let intento = 0; intento < 3 && !await existe(popupEdicion360(page)); intento++) {
        await esperarCarga(page);
        await accionFilaGrid360(page, grid, texto, 'Editar');
        await existe(popupEdicion360(page), 5000);
    }
    await expect(popupEdicion360(page).first(), `No se abrió el popup para editar "${texto}" en ${grid}`).toBeAttached({ timeout: 5000 });
    if (listo) {
        await expect.poll(listo, { message: `El popup de ${grid} no cargó los datos de "${texto}"`, timeout: 15000 }).toBe(true);
    }
    await page.waitForTimeout(1000);
};

// enLookup / enInput devuelven una función que indica si el popup ya muestra el dato (se usa como "listo")
const enLookup = (page, campo, texto) => () => existe(lookupPopup(page, campo).filter({ hasText: texto }));
const enInput = (page, campo, valor) => () => popupEdicion360(page).locator(`input[id$="_${campo}"]`)
    // El filtro corre en el navegador: "valorBuscado" llega como argumento de evaluateAll
    .evaluateAll((nodos, valorBuscado) => nodos.some(nodo => nodo.value.indexOf(valorBuscado) !== -1), String(valor));

/** true si el elemento tiene la clase indicada (equivale a hasClass de TestCafe). */
const tieneClase = async (locator, clase) =>
    String(await locator.first().getAttribute('class') || '').split(/\s+/).includes(clase);

/**
 * Guardar del popup: espera a que el cambio quede aplicado, pulsa Guardar y, si el popup sigue abierto con el botón
 * habilitado, lo vuelve a pulsar (a veces el primer clic no hace nada). Falla con el mensaje de la aplicación.
 */
const guardarPopupSeguro = async page => {
    const guardar = popupEdicion360(page).locator('.dx-button[aria-label="Guardar"]');
    await esperarSinAvisos(page);
    await page.waitForTimeout(1500);
    for (let intento = 0; intento < 3 && await existe(popupEdicion360(page)); intento++) {
        if (await tieneClase(guardar, 'dx-state-disabled')) {
            break;
        }
        await guardar.first().click();
        const inicio = Date.now();
        while (await existe(popupEdicion360(page)) && Date.now() - inicio < 8000) {
            await page.waitForTimeout(400);
        }
    }
    if (await existe(popupEdicion360(page))) {
        const deshabilitado = await tieneClase(guardar, 'dx-state-disabled');
        const error = page.locator('.erp-toast[data-type="error"], .erp-toast[data-type="warning"]').filter({ visible: true });
        const mensaje = await existe(error) ? await error.first().innerText() : (deshabilitado ? 'Guardar quedó deshabilitado (la app no detectó cambios)' : 'sin mensaje');
        expect(false, `El popup no se cerró al guardar. ${mensaje.replace(/\s+/g, ' ')}`).toBeTruthy();
    }
};

/**
 * Elige la opción en un lookup del popup y verifica que quedó en el campo. Si no quedó (p. ej. Grupo en Precios,
 * cuya lista se recarga al cambiar Línea), lo vuelve a intentar (24-nov-2026).
 */
const elegirEnPopup = async (page, campo, opcion) => {
    const campoSel = lookupPopup(page, campo);
    const quedo = campoSel.filter({ hasText: opcion instanceof RegExp ? opcion : String(opcion) });
    for (let intento = 0; intento < 3; intento++) {
        await page.waitForTimeout(intento === 0 ? 500 : 1500);
        await campoSel.first().click();
        await elegirOpcion(page, opcion);
        if (await existe(quedo, 3000)) {
            return;
        }
    }
    await expect(quedo.first(), `No quedó "${opcion}" en el campo ${campo} del popup`).toBeAttached();
};

const guardarEnGrid = async (page, grid, texto) => {
    await guardarPopupSeguro(page);
    await esperarCarga(page);
    await expect(filaGrid360(page, grid, texto).first(), `No se ve "${texto}" en ${grid} después de guardar`)
        .toBeAttached({ timeout: 15000 });
};

const eliminarEnGrid = async (page, grid, texto) => {
    await esperarSinAvisos(page);
    await esperarCarga(page);
    await eliminarFilaGrid360(page, grid, texto);
};

/** Fecha de hoy desde el calendario del DateBox del popup (formato dd/MM/yyyy, HH:mm). */
const fechaHoyPopup = async (page, campo) => {
    const input = popupEdicion360(page).locator(`input[id$="_${campo}"]`);
    const hoy = page.locator('.dx-calendar').filter({ visible: true }).locator('.dx-calendar-today');
    const ok = page.locator('.dx-overlay-content .dx-button').filter({ visible: true }).filter({ hasText: /^\s*(OK|Aceptar|Listo)\s*$/i });
    // input.parent('.dx-datebox') de TestCafe: el DateBox del popup que contiene el input
    await popupEdicion360(page).locator('.dx-datebox').filter({ has: page.locator(`input[id$="_${campo}"]`) })
        .last().locator('.dx-dropdowneditor-button').first().click();
    await expect(hoy.first(), `No se abrió el calendario de ${campo}`).toBeAttached({ timeout: 5000 });
    await hoy.first().click();
    if (await existe(ok, 1500)) {
        await ok.first().click();
    }
    await expect(input.first(), `No quedó fecha en ${campo}`).not.toHaveValue('');
};

const abrirTercero = async (page, m) => {
    await buscarEnGrid360(page, m.grid, m.codigo);
    await accionFilaGrid360(page, m.grid, m.codigo, 'Editar');
    await expect(formTercero(page).first(), 'No se abrió la edición del tercero').toBeAttached({ timeout: 15000 });
    await esperarCarga(page);
};

const cerrarTercero = async page => {
    await page.locator('#BtnCancelarTercero_btn').filter({ visible: true }).first().click();
    await expect(formTercero(page), 'No se cerró el formulario del tercero').toHaveCount(0, { timeout: 10000 });
};

async function crearRegistrosGrids(page) {
    // Información Tributaria
    await abrirPestana(page, 'tabs_tercero_Tributaria');
    await nuevoEnGrid(page, GRID.responsabilidades);
    await elegirEnPopup(page, 'StrResponsabilidad', RESPONSABILIDAD);
    await guardarEnGrid(page, GRID.responsabilidades, RESPONSABILIDAD);

    await nuevoEnGrid(page, GRID.actividades);
    await elegirEnPopup(page, 'StrActividad', ACTIVIDAD);
    await guardarEnGrid(page, GRID.actividades, ACTIVIDAD);

    // Contactos (los grids de cargos y referencias se habilitan al seleccionar el contacto)
    await abrirPestana(page, 'tabs_tercero_Contactos');
    await nuevoEnGrid(page, GRID.contactos);
    await escribirCampoPopup360(page, 'StrIdContacto', CONTACTO);
    await escribirCampoPopup360(page, 'StrApellidos', 'ApellidoQA');
    await escribirCampoPopup360(page, 'StrNombres', 'NombreQA');
    await escribirCampoPopup360(page, 'StrDireccion', 'Calle 3 QA');
    await escribirCampoPopup360(page, 'StrTelefono', '6040001111');
    await escribirCampoPopup360(page, 'StrCelular', '3000001111');
    await escribirCampoPopup360(page, 'StrMail', 'contactoqa@gmail.com');
    await guardarEnGrid(page, GRID.contactos, CONTACTO);

    await esperarCarga(page);
    await filaGrid360(page, GRID.contactos, CONTACTO).locator('td').filter({ hasText: textoExacto('ApellidoQA') }).first().click();
    await esperarCarga(page);
    await nuevoEnGrid(page, GRID.cargos);
    await elegirEnPopup(page, 'StrCargo', CARGO);
    await guardarEnGrid(page, GRID.cargos, CARGO);

    await nuevoEnGrid(page, GRID.referencias);
    await elegirEnPopup(page, 'StrReferencia', REFERENCIA);
    await escribirCampoPopup360(page, 'IntChequeo1', '1');
    await fechaHoyPopup(page, 'DatFecha1');
    await popupEdicion360(page).locator('input[id$="_IntChequeo2"]').first().click(); // Perfil (SelectBox)
    await elegirOpcion(page, 'Ninguno');
    await guardarEnGrid(page, GRID.referencias, REFERENCIA);

    // Precios
    await abrirPestana(page, 'tabs_tercero_Precios');
    await nuevoEnGrid(page, GRID.precios);
    await elegirEnPopup(page, 'StrLinea', 'GENERAL');
    await elegirEnPopup(page, 'StrGrupo', 'GENERAL');
    await elegirEnPopup(page, 'StrProducto', '1');
    await elegirEnPopup(page, 'StrVinculado', '0');
    await escribirCampoPopup360(page, 'IntPrecio', '5000');
    await escribirCampoPopup360(page, 'IntLista', '1');
    await guardarEnGrid(page, GRID.precios, PRECIO_EN_GRID);

    // Otros
    await abrirPestana(page, 'tabs_tercero_Otros');
    await nuevoEnGrid(page, GRID.vinculados);
    await escribirCampoPopup360(page, 'IntIdVinculado', '1');
    await escribirCampoPopup360(page, 'StrNombre', VINCULADO);
    await escribirCampoPopup360(page, 'StrDireccion', 'Calle 2 QA');
    await escribirCampoPopup360(page, 'StrMail', 'dependenciaqa@gmail.com');
    await escribirCampoPopup360(page, 'StrContacto', 'Contacto dependencia');
    await escribirCampoPopup360(page, 'StrTelefono', '6042223333');
    await guardarEnGrid(page, GRID.vinculados, VINCULADO);

    await nuevoEnGrid(page, GRID.telefonos);
    await escribirCampoPopup360(page, 'StrTelefono', TELEFONO);
    await guardarEnGrid(page, GRID.telefonos, TELEFONO);

    // Pestañas de consulta
    await abrirPestana(page, 'tabs_tercero_Mvto');
    await expect(page.locator('#tabs_tercero_content_Mvto .dx-datagrid').filter({ visible: true }).first(), 'No cargó la pestaña Movimiento')
        .toBeAttached({ timeout: 10000 });
    await abrirPestana(page, 'tabs_tercero_Puntos');
    await expect(page.locator('#txtTercero_PuntosDisponibles').filter({ visible: true }).first(), 'No cargó la pestaña Puntos')
        .toBeAttached({ timeout: 10000 });
}

async function editarYEliminarRegistrosGrids(page) {
    // Información Tributaria
    await abrirPestana(page, 'tabs_tercero_Tributaria');
    await editarEnGrid(page, GRID.responsabilidades, RESPONSABILIDAD, enLookup(page, 'StrResponsabilidad', RESPONSABILIDAD));
    await elegirEnPopup(page, 'StrResponsabilidad', RESPONSABILIDAD_EDIT);
    await guardarEnGrid(page, GRID.responsabilidades, RESPONSABILIDAD_EDIT);
    await eliminarEnGrid(page, GRID.responsabilidades, RESPONSABILIDAD_EDIT);

    await editarEnGrid(page, GRID.actividades, ACTIVIDAD, enLookup(page, 'StrActividad', '0111 - '));
    await elegirEnPopup(page, 'StrActividad', ACTIVIDAD_EDIT);
    await guardarEnGrid(page, GRID.actividades, ACTIVIDAD_EDIT);
    await eliminarEnGrid(page, GRID.actividades, ACTIVIDAD_EDIT);

    // Contactos: primero cargos y referencias del contacto, luego el contacto
    await abrirPestana(page, 'tabs_tercero_Contactos');
    await esperarCarga(page);
    await filaGrid360(page, GRID.contactos, CONTACTO).locator('td').filter({ hasText: textoExacto('ApellidoQA') }).first().click();
    await esperarCarga(page);

    // El cargo es la llave del registro: en edición queda bloqueado, se valida y se cierra sin cambios
    await editarEnGrid(page, GRID.cargos, CARGO, enLookup(page, 'StrCargo', CARGO));
    await cerrarPopup360(page);
    await eliminarEnGrid(page, GRID.cargos, CARGO);

    await editarEnGrid(page, GRID.referencias, REFERENCIA, enLookup(page, 'StrReferencia', REFERENCIA));
    await escribirCampoPopup360(page, 'IntChequeo1', '2');
    await guardarPopupSeguro(page);
    await esperarCarga(page);
    await expect(celda(page, GRID.referencias, REFERENCIA, '2').first(), 'No se ve el Cap editado en las referencias del contacto')
        .toBeAttached({ timeout: 15000 });
    await eliminarEnGrid(page, GRID.referencias, REFERENCIA);

    await editarEnGrid(page, GRID.contactos, CONTACTO, enInput(page, 'StrIdContacto', CONTACTO));
    await escribirCampoPopup360(page, 'StrNombres', CONTACTO_NOMBRE_EDIT);
    await guardarPopupSeguro(page);
    await esperarCarga(page);
    await expect(celda(page, GRID.contactos, CONTACTO, CONTACTO_NOMBRE_EDIT).first(), 'No se ve el nombre editado del contacto')
        .toBeAttached({ timeout: 15000 });
    await eliminarEnGrid(page, GRID.contactos, CONTACTO);

    // Precios (línea, grupo y producto quedan bloqueados en edición)
    await abrirPestana(page, 'tabs_tercero_Precios');
    await editarEnGrid(page, GRID.precios, PRECIO_EN_GRID, enInput(page, 'IntPrecio', '5.000'));
    await escribirCampoPopup360(page, 'IntPrecio', '6000');
    await guardarEnGrid(page, GRID.precios, PRECIO_EDIT_EN_GRID);
    await eliminarEnGrid(page, GRID.precios, PRECIO_EDIT_EN_GRID);

    // Otros
    await abrirPestana(page, 'tabs_tercero_Otros');
    await editarEnGrid(page, GRID.vinculados, VINCULADO, enInput(page, 'StrNombre', VINCULADO));
    await escribirCampoPopup360(page, 'StrNombre', VINCULADO_EDIT);
    await guardarEnGrid(page, GRID.vinculados, VINCULADO_EDIT);
    await eliminarEnGrid(page, GRID.vinculados, VINCULADO_EDIT);

    await editarEnGrid(page, GRID.telefonos, TELEFONO, enInput(page, 'StrTelefono', TELEFONO));
    await escribirCampoPopup360(page, 'StrTelefono', TELEFONO_EDIT);
    await guardarEnGrid(page, GRID.telefonos, TELEFONO_EDIT);
    await eliminarEnGrid(page, GRID.telefonos, TELEFONO_EDIT);
}

/** Crea los registros de los grids, cierra el tercero y en una nueva edición los edita y los elimina. */
async function crudGridsTercero(page, m) {
    await abrirTercero(page, m);
    await crearRegistrosGrids(page);
    await cerrarTercero(page);

    await abrirTercero(page, m);
    await editarYEliminarRegistrosGrids(page);
    await cerrarTercero(page);
}

test.describe('Prueba Terceros - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Terceros CRUD con pestañas y grids - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
