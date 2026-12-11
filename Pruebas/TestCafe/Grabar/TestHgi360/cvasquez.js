fixture `INC0000 Grabacion Prueba`
    .page (`https://test.hgi360.com/`)

test('GRABACION', async t => {
    await t
 
        
    await t
        .click('#dx-70c4b293-6b8c-2bcc-db57-7df425b0ecf2 .dx-icon.dx-icon-close.erp-tab-close')
    await t
        .click(Selector('#ErpSidebarModulos span').withText('Movimientos'))
    await t
        .click(Selector('#ErpMenuCardGrid span').withText('Certificados'))
    await t
        .click(Selector('#txt_lista_CertificadosCon_Tercero div').withText('Todos').nth(1))
    await t
        .click(Selector('#dx-d71fba6c-074e-ec7b-ff1c-c5cde9d3c4d1 div').withText('0 - GENERAL .').nth(6))
    await t
        .click('#txt_lista_CertificadosCon_Cuenta .dx-dropdowneditor-icon')
    await t
     
    await t
        .click(Selector('#dx-4862741b-129d-7963-44bb-032762cacc5f div').withText('0 - Cuenta Inicial'))
    await t
        .click(Selector('#BtnConsultarCertificadosCon span').withText('Consultar'))
    await t
        .doubleClick(Selector('#root div').withText('No se encontraron registros con los filtros indica').nth(1))
    await t
        .doubleClick(Selector('#certificados-filtros span').withText('No se encontraron datos'))
    await t
        .click(Selector('#txt_lista_CertificadosCon_Tercero div').withText('0 - GENERAL .').nth(1))
    await t
        .click(Selector('div').withText('Todos').nth(37))
    await t
        .click('#txt_lista_CertificadosCon_Cuenta .dx-dropdowneditor-icon')
    await t
        .click(Selector('#dx-327aea81-15db-b9a2-16f7-287464217b54 span').withText('Todos'))
    await t
        .click(Selector('#BtnConsultarCertificadosCon div').withText('Consultar'))
    await t
        .click('#dx-884399c4-8de2-7579-46db-b36dcd7b8757 .dx-checkbox-icon')
    await t
        .click(Selector('#BtnEliminarCertificadosCon span').withText('Eliminar'))
    await t
        .click(Selector('button').withText('Eliminar'))
    await t
        .doubleClick(Selector('#root div').withText('Registro(s) eliminado(s) con éxito.').nth(1))
});
