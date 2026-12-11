import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    escribir,
    salirIframe,
    existe,
    localizar
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { ingresarParametrosAno, cerrarSwalSiVisible } from './HelpersNomina.js';

const ANIO_PRUEBA = '2023';
const VALORES_INICIALES = {
    administrativo: '01',
    contable: '02',
    salarioMinimo: '800000',
    auxilioTransporte: '1000',
    uvt: '50000',
    pension: '10',
    salud: '7',
    cajaCompensacion: '1',
    ibcf: '9825',
    sena: '78',
    esap: '99',
    ministerioEducacion: '55',
    pensionEmpleador: '78',
    saludEmpleador: '54'
};
const VALORES_EDITADOS = {
    administrativo: '12',
    contable: '13'
};

const eliminarAnioSiExiste = async page => {
    await escribir(page.locator('#gridParametrosAno .dx-texteditor-input'), ANIO_PRUEBA, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    if (
        await existe(
            page.locator('#gridParametrosAno td').filter({
                hasText: ANIO_PRUEBA
            })
        )
    ) {
        await page
            .locator('#gridParametrosAno [class^="dx-button-mode-contained dx-link dx-link-delete dx"]')
            .first()
            .click();

        await page.waitForTimeout(1000);
        await cerrarSwalSiVisible(page);
        await page.waitForTimeout(2000);
    }
    await cerrarSwalSiVisible(page);
};

const crearAnio = async page => {
    await cerrarSwalSiVisible(page);
    await page.locator('#gridParametrosAno .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtParametrosAno_Año').nth(1), ANIO_PRUEBA, {
        reemplazar: false
    });

    await page
        .locator('#BtnCargarParametrosAno div')
        .filter({
            hasText: 'Cargar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    if (await existe(page.locator('.swal2-content div'))) {
        const mensaje = await page.locator('.swal2-content div').first().innerText();
        if (mensaje === 'Ya existe un registro con el código ingresado.') {
            await page
                .locator('.swal2-actions button')
                .filter({
                    hasText: 'Aceptar'
                })
                .first()
                .click();

            await page.waitForTimeout(2000);
            await eliminarAnioSiExiste(page);
            await crearAnio(page);
        }
    }
};

const validarMonedaPositiva = async (page, selector) => {
    const valorCampo = (await localizar(page, selector).first().inputValue()).replace(/\./g, '').replace(',', '.');
    await expect(Number(valorCampo), `El valor de ${selector} es menor o igual a 0`).toBeGreaterThan(0);
};

const validarPorcentajePositivo = async (page, selector) => {
    const valorCampo = (await localizar(page, selector).first().inputValue()).replace('%', '').replace(',', '.');
    await expect(parseFloat(valorCampo), `El valor de ${selector} es menor o igual a 0`).toBeGreaterThan(0);
};

const validarPorcentajeCero = async (page, selector) => {
    const valorCampo = (await localizar(page, selector).first().inputValue()).replace('%', '').replace(',', '.');
    await expect(parseFloat(valorCampo), `El valor de ${selector} debería ser 0`).toEqual(0);
};

const validarValoresPorDefecto = async page => {
    await validarMonedaPositiva(page, '#txtParametrosAno_Adm .dx-texteditor-input');
    await validarMonedaPositiva(page, '#txtParametrosAno_Con .dx-texteditor-input');
    await validarMonedaPositiva(page, '#txtParametrosAno_SalaMini .dx-texteditor-input');
    await validarMonedaPositiva(page, '#txtParametrosAno_AuxTransporte .dx-texteditor-input');
    await validarMonedaPositiva(page, '#txtParametrosAno_ValorUVT .dx-texteditor-input');

    await validarPorcentajePositivo(page, '#txtParametrosAno_Pension .dx-texteditor-input');
    await validarPorcentajePositivo(page, '#txtParametrosAno_Salud .dx-texteditor-input');
    await validarPorcentajePositivo(page, '#txtParametrosAno_Ccf .dx-texteditor-input');
    await validarPorcentajePositivo(page, '#txtParametrosAno_Ibcf .dx-texteditor-input');
    await validarPorcentajePositivo(page, '#txtParametrosAno_Sena .dx-texteditor-input');
    await validarPorcentajePositivo(page, '#txtParametrosAno_PensionE .dx-texteditor-input');
    await validarPorcentajePositivo(page, '#txtParametrosAno_SaludE .dx-texteditor-input');

    await validarPorcentajeCero(page, '#txtParametrosAno_Esap .dx-texteditor-input');
    await validarPorcentajeCero(page, '#txtParametrosAno_MinEdu .dx-texteditor-input');
};

const ejecutarValoresPorDefecto = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarParametrosAno(page);
    await eliminarAnioSiExiste(page);
    await crearAnio(page);
    await validarValoresPorDefecto(page);
    await eliminarAnioSiExiste(page);
    await salirIframe(page);
    await cerrarSesion(page);
};

const ejecutarCrudParametrosAno = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarParametrosAno(page);
    await eliminarAnioSiExiste(page);
    await crearAnio(page);

    await page.locator('#txtParametrosAno_Adm .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Adm .dx-texteditor-input'), VALORES_INICIALES.administrativo, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_Con .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Con .dx-texteditor-input'), VALORES_INICIALES.contable, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_SalaMini .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_SalaMini .dx-texteditor-input'), VALORES_INICIALES.salarioMinimo, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_AuxTransporte .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#txtParametrosAno_AuxTransporte .dx-texteditor-input'),
        VALORES_INICIALES.auxilioTransporte,
        {
            reemplazar: false
        }
    );

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_ValorUVT .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_ValorUVT .dx-texteditor-input'), VALORES_INICIALES.uvt, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_Pension .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Pension .dx-texteditor-input'), VALORES_INICIALES.pension, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_Salud .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Salud .dx-texteditor-input'), VALORES_INICIALES.salud, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_Ccf .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Ccf .dx-texteditor-input'), VALORES_INICIALES.cajaCompensacion, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_Ibcf .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Ibcf .dx-texteditor-input'), VALORES_INICIALES.ibcf, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_Sena .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Sena .dx-texteditor-input'), VALORES_INICIALES.sena, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_Esap .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Esap .dx-texteditor-input'), VALORES_INICIALES.esap, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_MinEdu .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#txtParametrosAno_MinEdu .dx-texteditor-input'),
        VALORES_INICIALES.ministerioEducacion,
        {
            reemplazar: false
        }
    );

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_PensionE .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#txtParametrosAno_PensionE .dx-texteditor-input'),
        VALORES_INICIALES.pensionEmpleador,
        {
            reemplazar: false
        }
    );

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_SaludE .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_SaludE .dx-texteditor-input'), VALORES_INICIALES.saludEmpleador, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridParametrosAno td')
            .filter({
                hasText: ANIO_PRUEBA
            })
            .first(),
        'No se creó el registro'
    ).toBeAttached();

    await page
        .locator('#gridParametrosAno [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#txtParametrosAno_Adm .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Adm .dx-texteditor-input'), VALORES_EDITADOS.administrativo, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtParametrosAno_Con .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtParametrosAno_Con .dx-texteditor-input'), VALORES_EDITADOS.contable, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarParametrosAno span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('#gridParametrosAno [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.waitForTimeout(2000);

    let valorCampo = (await page.locator('#txtParametrosAno_Adm .dx-texteditor-input').first().inputValue()).replace(
        /\./g,
        ''
    );
    await expect(Number(valorCampo), 'El valor administrativo no se guardó').toBeGreaterThan(0);

    valorCampo = (await page.locator('#txtParametrosAno_Con .dx-texteditor-input').first().inputValue()).replace(
        /\./g,
        ''
    );
    await expect(Number(valorCampo), 'El valor contable no se guardó').toBeGreaterThan(0);

    await eliminarRegistroDesdeGrid(page, '#gridParametrosAno');
    await page.waitForTimeout(2000);
    await salirIframe(page);
    await cerrarSesion(page);
};

test.describe('Prueba Parametros Año Happgi Nomina - Mi Happgi 8893', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('[Mi Happgi 8893] Parametros Año - valores por defecto al crear', async ({ page }) => {
        await ejecutarValoresPorDefecto(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });

    test('[Mi Happgi 8893] Parametros Año - CRUD y persistencia', async ({ page }) => {
        await ejecutarCrudParametrosAno(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Parametros Año Happgi Nomina - Test HappgiLite 8901', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('[Test HappgiLite 8901] Parametros Año - valores por defecto al crear', async ({ page }) => {
        await ejecutarValoresPorDefecto(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });

    test('[Test HappgiLite 8901] Parametros Año - CRUD y persistencia', async ({ page }) => {
        await ejecutarCrudParametrosAno(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
