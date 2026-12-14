import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    seleccionarOpcion,
    cerrarPestana,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Formatos - General
const FORMATO_I_VALOR = 'n1';
const FORMATO_I_CANTIDAD = 'n2';
const FORMATO_I_PRECIO = 'n3';
const FORMATO_VALOR = 'n4';
const FORMATO_VALOR_D = 'n5';
const FORMATO_PRECIO = 'n6';
const FORMATO_CANTIDAD = 'n7';
const FORMATO_PORCENTAJE = 'n8';
const DECIMALES_ADM = 'n9';
const DECIMALES_ADM_D = '123456';
const DECIMALES_CANTIDAD = '03';
const DECIMALES_PORCENTAJE = '.2';
// 8901 trabaja en modo Mixto (opciones: 0 Solo PCGA, 1 Solo NIIF, 2 Mixto). En Plus (8902) es Solo NIIF.
// La prueba guarda el modo y lo deja igual, para no cambiar el modo contable de la empresa.
const MODO_CONTABLE_INDICE = 2;
const MODO_CONTABLE_ESPERADO = 'Mixto';
const FORMATO_PORCENTAJE_GUARDADO = 'p8';
const DECIMALES_ADM_GUARDADO = '9';
const DECIMALES_ADM_D_GUARDADO = '10';
const DECIMALES_PRECIO_GUARDADO = '0';
const DECIMALES_CANTIDAD_GUARDADO = '3';
const DECIMALES_PORCENTAJE_GUARDADO = '0';
const MENSAJE_GUARDADO = 'Registro almacenado correctamente.';
const FORMATO_I_VALOR_RESTAURAR = 'n2';
const FORMATO_PRECIO_RESTAURAR = 'n0';
const FORMATO_CANTIDAD_RESTAURAR = 'n0';
const FORMATO_PORCENTAJE_RESTAURAR = 'p2';
const DECIMALES_ADM_RESTAURAR = '0';
const DECIMALES_CANTIDAD_RESTAURAR = '0';
const DECIMALES_PORCENTAJE_RESTAURAR = '2';
// Inventario
const VALUACION_ESPERADA = 'Promedio ponderado';
const COSTEO_ESPERADO = 'Desactivo';
// Cartera
const DIAS_BLOQUEO = '30';
const CARTERA_FORMA_ESPERADA = 'Tipo';
const CONTROL_DIAS_ESPERADO = 'Bloqueo';
// Documentos
const DESC_SERIE = 'seriee';
const DESC_SERIE1 = 'seriee1';
const DESC_SERIE2 = 'seriee2';
const DESC_SERIE3 = 'seriee3';
const IVA_GENERAL = '19%';
const DESC_SERIE_RESTAURAR = 'Serie';
const DESC_SERIE1_RESTAURAR = 'Serie1';
const DESC_SERIE2_RESTAURAR = 'Serie2';
const DESC_SERIE3_RESTAURAR = 'Serie3';
const IVA_SIN = 'Sin Iva';

async function ejecutarPruebaParametrosGeneralGeneral(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.waitForTimeout(2000);

    await page
        .locator('#BtnEditar span')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.locator('#TxtPrm_General_IntModoGral .dx-radiobutton-icon').nth(MODO_CONTABLE_INDICE).click();
    await page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input'), FORMATO_I_VALOR, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input'), FORMATO_I_CANTIDAD, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input'), FORMATO_I_PRECIO, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Control+A');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input'), FORMATO_VALOR, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input'), FORMATO_VALOR_D, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input'), FORMATO_PRECIO, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input'), FORMATO_CANTIDAD, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input'), FORMATO_PORCENTAJE, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input'), DECIMALES_ADM, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input'), DECIMALES_ADM_D, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input'), DECIMALES_CANTIDAD, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input'),
        DECIMALES_PORCENTAJE,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminPos_Banco .dx-checkbox-icon').first().click();
    await page.locator('#TxtParametrosGenerales_Pos_IntCreaMaestroPV .dx-checkbox-icon').first().click();
    await page.locator('#TxtPrm_AdminGeneral_IntFormatoTerceroPuntos .dx-lookup-field').first().click();

    await page
        .locator('#BtnGuardar span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await expect(page.locator('#swal2-content').first()).toHaveText(MENSAJE_GUARDADO);

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(2000);

    //'Validacion Parametros General - General
    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await abrirHerramientas(page, 'PARÁMETROS');

    await page
        .locator('#BtnEditar span')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    const modoContable = page.locator(
        '#TxtPrm_General_IntModoGral [class^="dx-item dx-item-selected dx-radiobutton-checked dx"]'
    );
    // Obtener el texto actual
    const textoActual = await modoContable.first().innerText();
    // Quitar un carácter específico (por ejemplo, eliminar un espacio)
    const textoModificado = textoActual.replace('\t\n', '');

    await page.waitForTimeout(2000);
    //.expect(Selector('#TxtPrm_AdminPos_Banco').getAttribute('aria-checked')).eql('true','El sistema no guardó el cambio');

    await expect(textoModificado, 'El sistema no guardó los cambios').toEqual(MODO_CONTABLE_ESPERADO);

    await expect(
        page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(FORMATO_I_VALOR);

    await expect(
        page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(FORMATO_I_CANTIDAD);

    await expect(
        page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(FORMATO_I_PRECIO);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(FORMATO_VALOR);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(FORMATO_VALOR_D);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(FORMATO_PRECIO);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(FORMATO_CANTIDAD);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(FORMATO_PORCENTAJE_GUARDADO);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DECIMALES_ADM_GUARDADO);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DECIMALES_ADM_D_GUARDADO);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesPrecio .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DECIMALES_PRECIO_GUARDADO);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DECIMALES_CANTIDAD_GUARDADO);

    await expect(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DECIMALES_PORCENTAJE_GUARDADO);

    //'Restaurar Parametros General - General (Por defecto)'

    await cerrarPestana(page);
    await abrirHerramientas(page, 'PARÁMETROS');

    await page
        .locator('#BtnEditar span')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.locator('#TxtPrm_General_IntModoGral .dx-radiobutton-icon').nth(MODO_CONTABLE_INDICE).click();
    await page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoIValor .dx-texteditor-input'), FORMATO_I_VALOR_RESTAURAR, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoICantidad .dx-texteditor-input'), FORMATO_I_CANTIDAD, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_General_StrFormatoIPrecio .dx-texteditor-input'), FORMATO_I_VALOR_RESTAURAR, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Control+A');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoValor .dx-texteditor-input'),
        FORMATO_I_VALOR_RESTAURAR,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoValorD .dx-texteditor-input'),
        FORMATO_I_VALOR_RESTAURAR,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoPrecio .dx-texteditor-input'),
        FORMATO_PRECIO_RESTAURAR,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoCantidad .dx-texteditor-input'),
        FORMATO_CANTIDAD_RESTAURAR,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_StrFormatoPorcentaje .dx-texteditor-input'),
        FORMATO_PORCENTAJE_RESTAURAR,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdm .dx-texteditor-input'), DECIMALES_ADM_RESTAURAR, {
        reemplazar: false
    });

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesAdmD .dx-texteditor-input'),
        DECIMALES_ADM_RESTAURAR,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesPrecio .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesCan .dx-texteditor-input'),
        DECIMALES_CANTIDAD_RESTAURAR,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#TxtPrm_AdminGeneral_IntDecimalesPorcentaje .dx-texteditor-input'),
        DECIMALES_PORCENTAJE_RESTAURAR,
        {
            reemplazar: false
        }
    );

    await page.locator('#TxtPrm_AdminPos_Banco .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnGuardar span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await expect(page.locator('#swal2-content').first()).toHaveText(MENSAJE_GUARDADO);

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

async function ejecutarPruebaParametrosGeneralesInventario(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.waitForTimeout(2000);
    await page.locator('#tabs_parametrosAdmin_Inventarios').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#BtnEditar .dx-icon.dx-icon-edit').first().click();
    await page.waitForTimeout(4000);

    const kardex = page.locator('#TxtParametrosGenerales_KardexPorDefecto');
    const kardexIsChecked = await kardex.first().getAttribute('aria-checked');

    if (kardexIsChecked === 'false') {
        await kardex.first().click();
    }

    const entradas = page.locator('#TxtParametrosGenerales_PrimeroEntradas');
    const entradasIsChecked = await entradas.first().getAttribute('aria-checked');

    if (entradasIsChecked === 'false') {
        await entradas.first().click();
    }

    await page.locator('#TxtParametrosGenerales_Valuacion .dx-radiobutton-icon').first().click();
    await page.locator('#TxtParametrosGenerales_Costeo .dx-radiobutton-icon').first().click();

    const descuento = page.locator('#TxtParametrosGenerales_IncluyeDescuento');
    const descuentoIsChecked = await descuento.first().getAttribute('aria-checked');

    if (descuentoIsChecked === 'false') {
        await descuento.first().click();
    }

    await page.waitForTimeout(3000);

    await page
        .locator('#BtnGuardar div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.locator('#tabs_parametrosAdmin_Inventarios').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#BtnEditar .dx-icon.dx-icon-edit').first().click();
    await page.waitForTimeout(2000);

    await expect(
        page.locator('#TxtParametrosGenerales_KardexPorDefecto').first(),
        'El sistema no guardó el cambio'
    ).toHaveAttribute('aria-checked', 'true');

    await expect(
        page.locator('#TxtParametrosGenerales_PrimeroEntradas').first(),
        'El sistema no guardó el cambio'
    ).toHaveAttribute('aria-checked', 'true');

    const valuacion = page.locator(
        '#TxtParametrosGenerales_Valuacion [class^="dx-item dx-item-selected dx-radiobutton-checked dx"]'
    );
    const textoActual = await valuacion.first().innerText();
    const textoModificado = textoActual.replace('\t\n', '');
    await expect(textoModificado, 'El sistema no guardó los cambios').toEqual(VALUACION_ESPERADA);

    const costeo = page.locator(
        '#TxtParametrosGenerales_Costeo [class^="dx-item dx-item-selected dx-radiobutton-checked dx"]'
    );
    const textoActualCosteo = await costeo.first().innerText();
    const textoModificadoCosteo = textoActualCosteo.replace('\t\n', '');
    await expect(textoModificadoCosteo, 'El sistema no guardó los cambios').toEqual(COSTEO_ESPERADO);

    await expect(
        page.locator('#TxtParametrosGenerales_IncluyeDescuento').first(),
        'El sistema no guardó el cambio'
    ).toHaveAttribute('aria-checked', 'true');

    await cerrarPestana(page);
    await cerrarSesion(page);
}

async function ejecutarPruebaParMetrosGeneralesCartera(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.locator('#tabs_parametros_Admin').first().click();
    await page.locator('#tabs_parametrosAdmin_Cartera').first().click();

    await page
        .locator('#BtnEditar div')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxC .dx-radiobutton-icon').first().click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxC .dx-radiobutton-icon').nth(1).click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxC .dx-radio-value-container').nth(2).click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxC .dx-radiobutton-icon').nth(3).click();
    await page.locator('#TxtParametrosGenerales_ControlDias .dx-radiobutton-icon').first().click();
    await page.locator('#TxtParametrosGenerales_ControlDias .dx-radiobutton-icon').nth(1).click();
    await page.locator('#TxtParametrosGenerales_ControlDias .dx-radiobutton-icon').nth(2).click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxP .dx-radiobutton-icon').first().click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxP .dx-radiobutton-icon').nth(1).click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxP .dx-radiobutton-icon').nth(2).click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxP .dx-radiobutton-icon').nth(3).click();
    await page.locator('#TxtParametrosGenerales_DiasBloqueo .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtParametrosGenerales_DiasBloqueo .dx-texteditor-input'), DIAS_BLOQUEO, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardar span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(2000);
    //Validacion

    await cerrarPestana(page);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.locator('#tabs_parametros_Admin').first().click();
    await page.locator('#tabs_parametrosAdmin_Cartera').first().click();

    await page
        .locator('#BtnEditar div')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('[class^="dx-item dx-item-selected dx-radiobutton-checked dx"]')
            .nth(3)
            .locator('.dx-item-content')
            .first(),
        'no guardó'
    ).toHaveText(CARTERA_FORMA_ESPERADA);

    await expect(
        page
            .locator('[class^="dx-item dx-item-selected dx-radiobutton-checked dx"]')
            .nth(4)
            .locator('.dx-item-content')
            .first(),
        'no guardó'
    ).toHaveText(CARTERA_FORMA_ESPERADA);

    await expect(
        page
            .locator('[class^="dx-item dx-item-selected dx-radiobutton-checked dx"]')
            .nth(5)
            .locator('.dx-item-content')
            .first(),
        'no guardó'
    ).toHaveText(CONTROL_DIAS_ESPERADO);

    await expect(
        page.locator('#TxtParametrosGenerales_DiasBloqueo .dx-texteditor-input').first(),
        'No guardó'
    ).toHaveValue(DIAS_BLOQUEO);

    await page.locator('#tabs_parametros_Admin').first().click();
    await page.locator('#tabs_parametrosAdmin_Cartera').first().click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxC .dx-radiobutton-icon').nth(1).click();
    await page.locator('#TxtParametrosGenerales_CarteraFormaCxP .dx-radiobutton-icon').first().click();
    await page.locator('#TxtParametrosGenerales_ControlDias .dx-radiobutton-icon').first().click();
    await page.locator('#TxtParametrosGenerales_DiasBloqueo .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtParametrosGenerales_DiasBloqueo .dx-texteditor-input'), DIAS_BLOQUEO, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardar span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}
async function ejecutarPruebaParMetrosGeneralesDocumentos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PARÁMETROS');

    await page.locator('#tabs_parametros_Admin').first().click();
    //;

    await page.locator('#tabs_parametrosAdmin_Documentos').first().click();

    await page
        .locator('#BtnEditar div')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#TxtParametrosGenerales_IntDescLista .dx-checkbox-icon').first().click();
    await page.locator('#TxtParametrosGenerales_StrDescSerie .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtParametrosGenerales_StrDescSerie .dx-texteditor-input'), DESC_SERIE, {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_StrDescSerie1 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtParametrosGenerales_StrDescSerie1 .dx-texteditor-input'), DESC_SERIE1, {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_StrDescSerie2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Control+A');

    await escribir(page.locator('#TxtParametrosGenerales_StrDescSerie2 .dx-texteditor-input'), DESC_SERIE2, {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_StrDescSerie3 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtParametrosGenerales_StrDescSerie3 .dx-texteditor-input'), DESC_SERIE3, {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_StrIvaGeneral .dx-lookup-field').first().click();

    await page
        .locator('.dx-overlay-content .dx-list-item')
        .filter({
            hasText: IVA_GENERAL
        })
        .nth(0)
        .click();

    await seleccionarOpcion(page, '0 - EXCLUIDA');

    await page
        .locator('#BtnGuardar span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(2000);
    //'Validar Parametros Generales - Documentos'

    await cerrarPestana(page);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.locator('#tabs_parametros_Admin').first().click();
    await page.locator('#tabs_parametrosAdmin_Documentos').first().click();

    await page
        .locator('#BtnEditar div')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page.locator('#TxtParametrosGenerales_StrDescSerie .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DESC_SERIE);

    await expect(
        page.locator('#TxtParametrosGenerales_StrDescSerie1 .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DESC_SERIE1);

    await expect(
        page.locator('#TxtParametrosGenerales_StrDescSerie2 .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DESC_SERIE2);

    await expect(
        page.locator('#TxtParametrosGenerales_StrDescSerie3 .dx-texteditor-input').first(),
        'El sistema no guardó el cambio'
    ).toHaveValue(DESC_SERIE3);

    await page.locator('#tabs_parametros_Admin').first().click();
    await page.locator('#tabs_parametrosAdmin_Documentos').first().click();
    await page.locator('#TxtParametrosGenerales_IntDescLista .dx-checkbox-icon').first().click();
    await page.locator('#TxtParametrosGenerales_StrDescSerie .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtParametrosGenerales_StrDescSerie .dx-texteditor-input'), DESC_SERIE_RESTAURAR, {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_StrDescSerie1 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtParametrosGenerales_StrDescSerie1 .dx-texteditor-input'), DESC_SERIE1_RESTAURAR, {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_StrDescSerie2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Control+A');

    await escribir(page.locator('#TxtParametrosGenerales_StrDescSerie2 .dx-texteditor-input'), DESC_SERIE2_RESTAURAR, {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_StrDescSerie3 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtParametrosGenerales_StrDescSerie3 .dx-texteditor-input'), DESC_SERIE3_RESTAURAR, {
        reemplazar: false
    });

    await page.locator('#TxtParametrosGenerales_StrIvaGeneral .dx-lookup-field').first().click();

    await page
        .locator('.dx-overlay-content .dx-list-item')
        .filter({
            hasText: IVA_SIN
        })
        .nth(0)
        .click();

    await page
        .locator('#BtnGuardar span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Parametros Generales - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Parametros General - General - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaParametrosGeneralGeneral(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    test('Prueba Parametros Generales - Inventario - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaParametrosGeneralesInventario(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    test('Prueba Parámetros Generales - Cartera - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaParMetrosGeneralesCartera(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    test('Prueba Parámetros Generales - Documentos - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaParMetrosGeneralesDocumentos(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Parametros Generales - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiContableConfig.pagina);
    });

    test('Prueba Parametros General - General - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametrosGeneralGeneral(page, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    });

    test('Prueba Parametros Generales - Inventario - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametrosGeneralesInventario(page, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    });

    test('Prueba Parámetros Generales - Cartera - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParMetrosGeneralesCartera(page, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    });

    test('Prueba Parámetros Generales - Documentos - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParMetrosGeneralesDocumentos(page, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    });
});
