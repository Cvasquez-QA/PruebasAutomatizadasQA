import { expect } from '@playwright/test';
import { abrirProcesos360, cerrarPestana360 } from './HelpersHgi360PW.js';

// Versión Playwright de HelpersProcesos360.js: recibe `page` en lugar de `t`.
// Pantallas de Procesos (React): abrir la tarjeta del menú ya NO ejecuta el proceso, hay que pulsar
// "Ejecutar proceso". Mientras corre el botón queda deshabilitado y al terminar cambia a "Ejecutar de nuevo".
// Ids validados en test.hgi360.com el 05-nov-2026.
export const BOTON_EJECUTAR_PROCESO = {
    'Cartera': 'ProcesosCarteraContainer_BtnEjecutar',
    'Pedidos': 'ProcesosPedidosContainer_BtnEjecutar',
    'Inventario': 'ProcesosGeneralesContainer_BtnEjecutar',
    'Inventario con saldo inicial': 'ProcesosGeneralesContainer_BtnEjecutar'
};

// "Proceso finalizado con novedades" también es un fin correcto: las novedades son de los datos (saldos negativos).
const FIN_DEL_PROCESO = /Proceso (completado|finalizado)/;

/** Abre el proceso, lo ejecuta, espera a que termine, valida el mensaje final y cierra la pestaña. */
export const ejecutarProceso360 = async (page, nombreProceso, espera = 180000) => {
    const idBoton = BOTON_EJECUTAR_PROCESO[nombreProceso];
    if (!idBoton) {
        throw new Error(`No hay id de botón Ejecutar para el proceso "${nombreProceso}"`);
    }
    const boton = page.locator(`#${idBoton}`).filter({ visible: true });
    const contenedor = page.locator(`#${idBoton.replace(/_BtnEjecutar$/, '')}`).filter({ visible: true });

    await abrirProcesos360(page, nombreProceso);
    await expect(boton.filter({ hasText: 'Ejecutar proceso' }).first(),
        `No apareció el botón "Ejecutar proceso" (#${idBoton}) de ${nombreProceso}`).toBeAttached({ timeout: 15000 });
    await boton.first().click();
    await expect(boton.filter({ hasText: 'Ejecutar de nuevo' }).first(),
        `El proceso ${nombreProceso} no terminó en ${espera / 1000} s`).toBeAttached({ timeout: espera });
    await expect(contenedor.first(), `El proceso ${nombreProceso} no terminó correctamente`).toHaveText(FIN_DEL_PROCESO);
    await cerrarPestana360(page);
};
