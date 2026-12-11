import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirMaestros,
    filtrarPorEnModal,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    localizar,
    escribir,
    existe,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const TIPO_IDENTIFICACION = 'CC - Cedula de Ciudadania';
const DIRECCION_INICIAL = 'cra48·77c-06';
const DIRECCION_EDITADA = 'NuevaCasa';
const CORREO = 'correoprueba@hotmail.com';
const TURNO = 'GENERAL';
const CODIGO_CIUDAD = '05001';
const CIUDAD = '05001 - MEDELLÍN';
const HORAS_DIARIAS = '5';
const HORAS_DIARIAS_EDITADAS = '7';
const TIPO_SALARIO = 'F';
const CONTRATO_INICIAL = 'contrat1452214';
const SUBTIPO_COTIZANTE = 'Independiente pensionado por vejez activo';
const SUBTIPO_COTIZANTE_EDITADO = 'Afiliado al ahorro programado de largo plazo y';
const FORMA_PAGO = 'Transferencia';
const NUMERO_CUENTA = '2400000001';
const TIPO_CUENTA = 'Ahorros';
const TIPO_CUENTA_EDITADO = 'Corriente';
const ENTIDAD_FINANCIERA = 'BANCOLOMBIA';
const CODIGO_CONTRATO = '1A';
const TIPO_CONTRATO = 'Fijo';
const TIPO_COTIZANTE = 'Independiente';
const TIPO_VINCULACION = 'Contrato Laboral';
const SALARIO = '2000000';
const FECHA_INGRESO = '2026-01-01';
const FECHA_VENCE_CONTRATO = '2026-12-12';
const FECHA_RETIRO = '2026-12-13';
const MOTIVO_RETIRO = 'PruebaQA';
const MENSAJE_NO_ELIMINAR_EMPLEADO = 'No se puede eliminar el registro porque existe una';

// TestCafe: Selector('[id]').withAttribute('id', new RegExp(`^dx_dx-.*_${sufijo}$`))
const campoPorSufijoId = (page, sufijo) => page.locator(`[id^="dx_dx-"][id$="_${sufijo}"]`).first();
const botonEditarEmpleado = page =>
    page.locator('#gridEmpleados [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1);
const botonEditarEmpleadoFiltrado = page =>
    page.locator('#gridEmpleados [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(0);
const filtroEmpleados = page => page.locator('#gridEmpleados .dx-texteditor-input').nth(0);
const filtroContratos = page =>
    page.locator('#gridEmpleadosContratos .dx-datagrid-filter-row .dx-texteditor-input').nth(0);
const mensajeNoEliminarEmpleado = page =>
    page.locator('.swal2-content div').filter({
        hasText: MENSAJE_NO_ELIMINAR_EMPLEADO
    });
const gridContratosSinDatos = page =>
    page.locator('#gridEmpleadosContratos span').filter({
        hasText: 'Sin datos'
    });
const btnEliminarContratoGrid = page =>
    page.locator('#gridEmpleadosContratos .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon');

async function limpiarYEscribir(page, selector, valor) {
    await localizar(page, selector).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(localizar(page, selector), valor, {
        reemplazar: false
    });
}

async function crearContratoEmpleado(page) {
    const campoContrato = campoPorSufijoId(page, 'IntContrato');
    const campoSalario = campoPorSufijoId(page, 'IntSalarioActual');
    const campoFechaIngreso = campoPorSufijoId(page, 'datFecIngreso');
    const campoFechaVence = campoPorSufijoId(page, 'DatVenceContrato');
    const campoFechaRetiro = campoPorSufijoId(page, 'DatFecRetiro');
    const campoMotivoRetiro = campoPorSufijoId(page, 'StrMotivoRetiro');

    await page.locator('#tabs_Empleado_Laboral').first().click();
    await page.locator('#gridEmpleadosContratos .dx-icon.dx-icon-edit-button-addrow').first().click();

    await limpiarYEscribir(page, campoContrato, CODIGO_CONTRATO);

    await page.locator('#gridEmpleadosContratos_IntTipoContrato_lookup_host .dx-lookup-field').first().click();
    await filtrarPorEnModal(page, TIPO_CONTRATO);
    await seleccionarOpcion(page, TIPO_CONTRATO);

    await page.locator('#gridEmpleadosContratos_StrTipoCotizante_lookup_host .dx-lookup-field').first().click();
    await filtrarPorEnModal(page, TIPO_COTIZANTE);
    await seleccionarOpcion(page, TIPO_COTIZANTE);

    await page.locator('#gridEmpleadosContratos_StrTipoVinculacion_lookup_host .dx-lookup-field').first().click();
    await filtrarPorEnModal(page, TIPO_VINCULACION);
    await seleccionarOpcion(page, TIPO_VINCULACION);

    await limpiarYEscribir(page, campoSalario, SALARIO);

    await campoFechaIngreso.first().click();

    await escribir(campoFechaIngreso, FECHA_INGRESO, {
        reemplazar: false
    });

    await campoFechaVence.first().click();

    await escribir(campoFechaVence, FECHA_VENCE_CONTRATO, {
        reemplazar: false
    });

    await campoFechaRetiro.first().click();

    await escribir(campoFechaRetiro, FECHA_RETIRO, {
        reemplazar: false
    });

    await campoMotivoRetiro.first().click();

    await escribir(campoMotivoRetiro, MOTIVO_RETIRO, {
        reemplazar: false
    });

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#gridEmpleadosContratos .dx-icon.dx-icon-refresh').first().click();
}

async function eliminarContratoEmpleado(page) {
    await filtroContratos(page).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(filtroContratos(page), CODIGO_CONTRATO, {
        reemplazar: false
    });

    await page.waitForTimeout(5000);
    await page.locator('.dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();

    await page
        .locator('span')
        .filter({
            hasText: 'Sí'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'EMPLEADOS');
    await eliminarRegistroSiExiste(page, '#gridEmpleados', config.idEmpleado);

    await page.locator('#gridEmpleados .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtEmpleado_Id .dx-texteditor-input'), config.idEmpleado, {
        reemplazar: false
    });

    await page.locator('#txtEmpleado_TipoId .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_IDENTIFICACION);

    await escribir(page.locator('#txtEmpleado_PNombre .dx-texteditor-input'), config.nombEmpleado, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEmpleado_PApellido .dx-texteditor-input'), config.apellido1Empleado, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEmpleado_SApellido .dx-texteditor-input'), config.apellido2Empleado, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEmpleado_Direccion .dx-texteditor-input'), DIRECCION_INICIAL, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEmpleados_Mail .dx-texteditor-input'), CORREO, {
        reemplazar: false
    });

    await page.locator('#txtEmpleado_Sexo .dx-radiobutton-icon').first().click();
    await page.locator('.dx-radiobutton-icon').nth(2).click();
    await page.locator('#tabs_Empleado_Laboral').first().click();
    await page.locator('#txtEmpleado_Turno .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TURNO);
    await page.locator('#txtEmpleado_Ciudad .dx-lookup-field').first().click();

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        CODIGO_CIUDAD,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, CIUDAD);

    await escribir(page.locator('#txtEmpleado_Horas_Diaras .dx-texteditor-input'), HORAS_DIARIAS, {
        reemplazar: false
    });

    await page.locator('#txtEmpleado_TipoSalario .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_SALARIO);

    await escribir(page.locator('#txtEmpleado_ContratoActual .dx-texteditor-input'), CONTRATO_INICIAL, {
        reemplazar: false
    });

    await page.locator('#txtEmpleado_SubTipoCotizante .dx-lookup-field').first().click();
    await seleccionarOpcion(page, SUBTIPO_COTIZANTE);
    await page.locator('#txtEmpleado_SalarioIntegral .dx-checkbox-icon').first().click();
    await page.locator('#txtEmpleado_SubsidioTransporte .dx-checkbox-icon').first().click();

    await page
        .locator('#txtEmpleado_RiesgoAFP span')
        .filter({
            hasText: 'Riesgo AFP'
        })
        .first()
        .click();

    await page.locator('#tabs_Empleado_Nomina').first().click();
    await page.locator('#txtEmpleado_FormaPago .dx-lookup-field').first().click();
    await seleccionarOpcion(page, FORMA_PAGO);

    await escribir(page.locator('#txtEmpleado_Cuenta .dx-texteditor-input'), NUMERO_CUENTA, {
        reemplazar: false
    });

    await page.locator('#txtEmpleado_TipoCuenta .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_CUENTA);
    await page.locator('#txtEmpleado_EntidadFinanciera .dx-lookup-field').first().click();
    await seleccionarOpcion(page, ENTIDAD_FINANCIERA);

    await page
        .locator('#BtnGuardarEmpleado span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(1000);

    await page
        .locator('#BtnGuardarEmpleado span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await expect(
        page
            .locator('#gridEmpleados td')
            .filter({
                hasText: config.idEmpleado
            })
            .first()
    ).toBeAttached();

    await page.waitForTimeout(2000);
    await botonEditarEmpleado(page).first().click();
    await page.locator('#txtEmpleado_Direccion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtEmpleado_Direccion .dx-texteditor-input'), DIRECCION_EDITADA, {
        reemplazar: false
    });

    await page.locator('#tabs_Empleado_Laboral').first().click();
    await page.locator('#txtEmpleado_Horas_Diaras .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtEmpleado_Horas_Diaras .dx-texteditor-input'), HORAS_DIARIAS_EDITADAS, {
        reemplazar: false
    });

    await page.locator('#txtEmpleado_RiesgoAFP .dx-checkbox-icon').first().click();
    await page.locator('#txtEmpleado_SubTipoCotizante .dx-lookup-field').first().click();
    await seleccionarOpcion(page, SUBTIPO_COTIZANTE_EDITADO);
    await page.locator('#tabs_Empleado_Nomina').first().click();
    await page.locator('#txtEmpleado_TipoCuenta .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_CUENTA_EDITADO);

    await page
        .locator('#BtnGuardarEmpleado div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await botonEditarEmpleado(page).first().click();

    await crearContratoEmpleado(page);
    await eliminarContratoEmpleado(page);

    await page.locator('#BtnCancelarEmpleado .dx-icon.dx-icon-close').first().click();
    await page.locator('[class^="dx-button-mode-contained dx-eliminar-gestion dx-li"]').first().click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Empleados Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Empleados - Mi Happgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Empleados Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Empleados - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
