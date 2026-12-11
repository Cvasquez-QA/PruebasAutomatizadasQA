fixture `INC0000 Grabacion Prueba`
    .page (`https://test.hgi360.com/`)

test('GRABACION', async t => {
    await t
        .click(Selector('#ErpSidebarModulos span').withText('Movimientos'))
    await t
        .click(Selector('#ErpMenuCardGrid span').withText('Documentos'))
    await t
        .click('#BtnNuevoConDocumento .dx-icon.dx-icon-add')
    await t
        .click('#ConDocumento_Gestion_Comprobante .dx-lookup-field')
    await t
        .Selector('.dx-item.dx-list-item div').withText('09 - CAJA MENOR')
    await t
        .click(Selector('#BtnGuardarConDocumento span').withText('Guardar'))
    await t
        .typeText('#txtConDocumento_Detalle_Cuenta .dx-texteditor-input', '11050501')
        .pressKey('enter')
    await t
        .click('#txtConDocumento_Detalle_Tercero .dx-texteditor-input')
        .doubleClick('#txtConDocumento_Detalle_Tercero .dx-texteditor-input', {
            caretPos: 0
        })
    await t
        .doubleClick('#txtConDocumento_Detalle_Sucursal .dx-texteditor-input', {
            caretPos: 0
        })
    await t
   
    await t
        .doubleClick('#txtConDocumento_Detalle_Debito .dx-texteditor-input', {
            caretPos: 0
        })
    await t
        .typeText('#txtConDocumento_Detalle_Debito .dx-texteditor-input', '1000', {
            caretPos: 0
        })
        .click('#BtnGuardarLineaConDocumentoDetalle .dx-icon.dx-icon-save')
    await t
        .expect('#txtConDocumentoDescripcionDebito .dx-texteditor-input').eql(valor ingresado en detalle)
    await t
        .click(Selector('#BtnGuardarConDocumento span').withText('Guardar'))
    await t
        .click(Selector('#PnlGestionConDocumentos span').withText('Eliminar'))
    await t
        .click(Selector('button').withText('Eliminar'))
});
