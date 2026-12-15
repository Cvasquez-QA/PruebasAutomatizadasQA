@echo off
REM Sin EnableDelayedExpansion: borraria el "!" de los filtros de tests
setlocal
title Playwright - InconsistenciasPW (por grupos) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Uso: InconsistenciasPW.bat        -> corre los 12 grupos, uno a la vez (continua si un grupo falla)
REM      InconsistenciasPW.bat 3      -> corre solo el grupo 3
REM Grupos 1-11 = Inconsistencias\InconsistenciasPW\grupos.json (10 por grupo). Grupo 12 = INC nuevas que no estan en grupos.json.
REM Los archivos "* - copia.js" no se corren (testIgnore del proyecto inconsistencias).
REM Para correr INC puntuales use InconsistenciasPW-Lista.bat.

REM Fecha del reporte (yyyy-MM-dd)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0
set TOTAL_GRUPOS=12

set PW_OPTS=--workers=1
set BASE_SRC=Inconsistencias/InconsistenciasPW
set BASE_REP=Reportes/InconsistenciasPW
set LOG=%BASE_REP%/ejecucion_%FECHA%.log
if not exist "%BASE_REP%" mkdir "%BASE_REP%"

set G1="%BASE_SRC%/INC001-BotonDian.js" "%BASE_SRC%/INC01-Logeo360.js" "%BASE_SRC%/INC002-CupoTerceroPv.js" "%BASE_SRC%/INC003-DescargaPedidosPos.js" "%BASE_SRC%/INC004-TxNueva.js" "%BASE_SRC%/INC005-GuardarTemporal.js" "%BASE_SRC%/INC006-BancoFPago.js" "%BASE_SRC%/INC007-TxDuplicada.js" "%BASE_SRC%/INC008-IndiceEncabezadoTx.js" "%BASE_SRC%/INC009-NotaCreditoEnsamble.js"
set G2="%BASE_SRC%/INC010-NotaCreditoDescargaMensaje.js" "%BASE_SRC%/INC011-ControlCorreoFE.js" "%BASE_SRC%/INC012-ValorDetalleDocumentos.js" "%BASE_SRC%/INC013-PagoNotaValorCambio.js" "%BASE_SRC%/INC014-PagoNotaValorCambioTeclaF8.js" "%BASE_SRC%/INC015-TemporalNoAsignado.js" "%BASE_SRC%/INC016-TxBloqueoProductoSinKardex.js" "%BASE_SRC%/INC017-RenovacionContratoCRM.js" "%BASE_SRC%/INC018-ModalCorreccionTerceros.js" "%BASE_SRC%/INC019-Int32Consecutivo.js"
set G3="%BASE_SRC%/INC020-MensajeProcesos.js" "%BASE_SRC%/INC025-CambioVendedor.js" "%BASE_SRC%/INC026-DescargaPedidosAdmin.js" "%BASE_SRC%/INC027-CampoTerceroEnDetalle.js" "%BASE_SRC%/INC028-FechasCambioPeriodo.js" "%BASE_SRC%/INC029-BotonGenerarReporte.js" "%BASE_SRC%/INC030-Cuota0.js" "%BASE_SRC%/INC031-CampoObservacionDocumento.js" "%BASE_SRC%/INC032-TiempoEsperaFormaPagoPV.js" "%BASE_SRC%/INC033-ExportarReporte.js"
set G4="%BASE_SRC%/INC034-TotalizarReportes.js" "%BASE_SRC%/INC035-AutRetencionDocumentos.js" "%BASE_SRC%/INC036-ParametroSaldos0.js" "%BASE_SRC%/INC037-MenuCausaciones.js" "%BASE_SRC%/INC038-CredencialesSupervisor.js" "%BASE_SRC%/INC039-PermisosExtras.js" "%BASE_SRC%/INC040-ConceptoDocAdicional.js" "%BASE_SRC%/INC042-BarraDetalleDocPv.js" "%BASE_SRC%/INC043-TitulosMvtoCaja.js" "%BASE_SRC%/INC044-VariosRegistrosMvtoCaja.js"
set G5="%BASE_SRC%/INC045-InfoGeneralTerceros.js" "%BASE_SRC%/INC046-MenuPH.js" "%BASE_SRC%/INC047-CambioModoContable.js" "%BASE_SRC%/INC048-CamposComprobantes.js" "%BASE_SRC%/INC050-CambioDePeriodoActualiza.js" "%BASE_SRC%/INC050-CambioPeriodo.js" "%BASE_SRC%/INC051-SaldoProducto.js" "%BASE_SRC%/INC052-F4PagosPv.js" "%BASE_SRC%/INC053-ConsultaDocViejos.js" "%BASE_SRC%/INC054-CheckDetalleExtracto.js"
set G6="%BASE_SRC%/INC055-ListasDesplegablesMvtoCaja.js" "%BASE_SRC%/INC056-CampoDependenciaDefecto.js" "%BASE_SRC%/INC057-FechaContratoCRM.js" "%BASE_SRC%/INC058-ArchivosCasosCRM.js" "%BASE_SRC%/INC059-PlanoTomaFisica.js" "%BASE_SRC%/INC060-LupaPrecioUnitarioDocPv.js" "%BASE_SRC%/INC061-DetallePagoDuplicado.js" "%BASE_SRC%/INC062-DocPvInt32.js" "%BASE_SRC%/INC070-PermisosContableCertificados.js" "%BASE_SRC%/INC071-MensajeDocSinGuardar.js"
set G7="%BASE_SRC%/INC072-CampoFechaDetalleDoc.js" "%BASE_SRC%/INC073-MensajeConsumidorFinalNoExiste.js" "%BASE_SRC%/INC074-ControlBtnPagoPV.js" "%BASE_SRC%/INC075-IngresoConPeriodoActual.js" "%BASE_SRC%/INC076-MensajePermisosContable.js" "%BASE_SRC%/INC077-ControlPagoDocPv.js" "%BASE_SRC%/INC078-ControlMensajeDIANCantidadDetalle.js" "%BASE_SRC%/INC079-CredencialesPass.js" "%BASE_SRC%/INC080-FiltroCambioPeriodo.js" "%BASE_SRC%/INC081-CamposMaestroEmpleadosNomina.js"
set G8="%BASE_SRC%/INC082-EnvioMasivoFacturador.js" "%BASE_SRC%/INC083-SaldosABodegaEnDocumento.js" "%BASE_SRC%/INC084-ChatIsa.js" "%BASE_SRC%/INC085-PlazoDocumento.js" "%BASE_SRC%/INC086-MensajeRegistroExistente.js" "%BASE_SRC%/INC087-GestionPedidos.js" "%BASE_SRC%/INC088-UsuariosConectados.js" "%BASE_SRC%/INC089-VendedorDetalle.js" "%BASE_SRC%/INC090-UsuarioNuevo.js" "%BASE_SRC%/INC092-EliminarDetallesMasivo.js"
set G9="%BASE_SRC%/INC093-IvaMonofasico.js" "%BASE_SRC%/INC094-NetoACartera360.js" "%BASE_SRC%/INC095-NetoSegunRegimen.js" "%BASE_SRC%/INC096-CambioMonedaPago.js" "%BASE_SRC%/INC097-TotalACarteraCxC.js" "%BASE_SRC%/INC098-ImpresionTipoDocumento.js" "%BASE_SRC%/INC099-ReferenciaEncabezado.js" "%BASE_SRC%/INC101-TiposCarteraColumnasPago.js" "%BASE_SRC%/INC102-DROPDOWN.js" "%BASE_SRC%/INC103-deduccionReteDoc.js"
set G10="%BASE_SRC%/INC104-PrecioSegunUnidad.js" "%BASE_SRC%/INC105-ParametrosNomina.js" "%BASE_SRC%/INC106-CcostoInactivoEnCausacion.js" "%BASE_SRC%/INC107-MonedaDefEnDoc.js" "%BASE_SRC%/INC108-UsuarioConUnaCaja.js" "%BASE_SRC%/INC109-FiltroConsultaDoc.js" "%BASE_SRC%/INC110-CambioClave.js" "%BASE_SRC%/INC111-VigenciaProducto.js" "%BASE_SRC%/INC112-ControlPlazo.js" "%BASE_SRC%/INC113-Impuesto2Detalle.js"
set G11="%BASE_SRC%/INC114-MensajeInventarioPedidos.js" "%BASE_SRC%/INC115-ValoresDefTx.js"
set G12="%BASE_SRC%/INC116-ClaseCausacionPeriodoAnterior.js" "%BASE_SRC%/INC118-NeteoSaldosProducto.js" "%BASE_SRC%/INC120-FiltroEntreGridDocumentos.js" "%BASE_SRC%/INC121-MensajeCodigoExistenteTerceroProducto.js" "%BASE_SRC%/INC122-ProductoLotePorCodigo.js" "%BASE_SRC%/INC123-MixtoTerceroSucursalCausacion.js"

echo ========================================
echo InconsistenciasPW - ejecucion por grupos (Playwright)
echo Fuentes: %BASE_SRC%
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Proyecto Playwright: inconsistencias
echo Estrategia: un grupo a la vez, continua si falla, workers 1
echo Timeout por prueba: 10 min (playwright.config.js), assertions 10s
echo ========================================
echo.

(
  echo ========================================
  echo InconsistenciasPW - ejecucion por grupos (Playwright)
  echo Fuentes: %BASE_SRC%
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo Proyecto: inconsistencias
  echo ========================================
) > "%LOG%"

call "%~dp0_Limpiar-Chrome-Playwright.bat"

if not "%~1"=="" (
    call :grupo %~1
) else (
    for /L %%N in (1,1,%TOTAL_GRUPOS%) do call :grupo %%N
)

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo InconsistenciasPW finalizo correctamente.
    set RESULTADO=OK
) else (
    echo InconsistenciasPW finalizo con errores en uno o mas grupos.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Reportes en: Reportes\InconsistenciasPW\Grupo-XX\%FECHA%\
echo Fuentes: %BASE_SRC%\
echo Fecha ejecucion: %FECHA%
echo ========================================
echo.

(
  echo.
  echo ========================================
  echo Resultado: %RESULTADO%
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Hora fin: %HORA_FIN%
  echo Reportes: Reportes\InconsistenciasPW\Grupo-XX\%FECHA%\
  echo Fuentes: %BASE_SRC%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
exit /b

:grupo
set NUM=%~1
set ARCHIVOS=
call set ARCHIVOS=%%G%NUM%%%
if not defined ARCHIVOS (
    echo [OMITIDO] Grupo %NUM% - no existe ^(grupos 1 a %TOTAL_GRUPOS%^)
    echo [OMITIDO] Grupo %NUM% - no existe >> "%LOG%"
    exit /b
)
set NN=0%NUM%
set NN=%NN:~-2%
set DEST=%BASE_REP%/Grupo-%NN%/%FECHA%
if not exist "%DEST%\resultados" mkdir "%DEST%\resultados"
echo.
echo ========================================
echo Grupo %NUM%/%TOTAL_GRUPOS%
echo ========================================
echo [Grupo %NUM%] >> "%LOG%"
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=inconsistencias %ARCHIVOS% %PW_OPTS% --reporter=list --output="%DEST%/resultados"
if errorlevel 1 (set FAILED=1& echo    con fallos >> "%LOG%") else (echo    OK >> "%LOG%")
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%DEST%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
exit /b
