@echo off
setlocal EnableDelayedExpansion
title TestCafe - NominaHgi360Standard (por partes) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Fecha del reporte (yyyy-MM-dd)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

REM Todos los fixtures de NominaHgi360Standard apuntan a test.hgi360.com (testNominaConfig / testNomina8901Config): sin filtro

REM Si una prueba pasa de 8 min (10 min en novedades/liquidacion/procesos) se marca fallida y sigue con la siguiente
set TC_OPTS=--concurrency 1 --test-execution-timeout 480000 --assertion-timeout 5000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 60000

REM Novedades / liquidacion / procesos / documentos: assertion un poco mas holgado
set TC_DOCS=--concurrency 1 --test-execution-timeout 600000 --assertion-timeout 15000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 60000

set MODULO=NominaHgi360Standard
set BASE_REP=Reportes\Hgi360Standard\Nomina
set BASE_SRC=Pruebas/TestCafe/Hgi360Standard/Nomina
set TOTAL=19
set LOG=%BASE_REP%\ejecucion_%FECHA%.log

if not exist "%BASE_REP%" mkdir "%BASE_REP%"

echo ========================================
echo %MODULO% - ejecucion por partes
echo Fuentes: %BASE_SRC%
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Estrategia: una carpeta/suite a la vez,
echo   limpia Chrome entre partes, continua si falla,
echo   assertions 5s (15s en novedades/liquidacion), concurrency 1
echo   maximo 8 min por prueba (10 min en novedades/liquidacion)
echo ========================================
echo.

(
  echo ========================================
  echo %MODULO% - ejecucion por partes
  echo Fuentes: %BASE_SRC%
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo ========================================
) > "%LOG%"

call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"

REM 14-dic-2026: depurado contra el menu real de Nomina (test.hgi360.com). Se quitaron las partes de
REM Maestros generales (Admin), Productos, Movimientos Documentos/Causaciones/Pagos, Procesos generales,
REM Facturacion Electronica e IA; se agrego Herramientas - Autogestion.
call :parte 1  "Maestros - Maestros de nomina" "1.Maestros/1.Maestros" TC_OPTS Maestros MaestrosNomina
call :parte 2  "Maestros - Configuracion de nomina" "1.Maestros/2.Configuracion" TC_OPTS Maestros ConfiguracionNomina
call :parte 3  "Maestros - Parafiscales" "1.Maestros/3.Parafiscales" TC_OPTS Maestros Parafiscales
call :parte 4  "Herramientas de nomina - Parametros Ano e Interfaz Cesantias" "2.Herramientas" TC_OPTS Herramientas HerramientasNomina
call :parte 5  "Movimientos - Novedades, Recurso Humano y Prestaciones" "3.Movimientos - Novedades" TC_DOCS MovimientosNovedades Novedades
call :parte 6  "Herramientas - Administracion y Parametros" "4.Herramientas/Administracion" TC_OPTS Herramientas Administracion
call :parte 7  "Herramientas - Interfaz" "4.Herramientas/Interfaz" TC_DOCS Herramientas Interfaz
call :parte 8  "Herramientas - Perfiles" "4.Herramientas/Perfiles" TC_OPTS Herramientas Perfiles
call :parte 9  "Herramientas - Usuarios" "4.Herramientas/Usuarios" TC_OPTS Herramientas Usuarios
call :parte 10 "Herramientas - Autogestion" "4.Herramientas/Autogestion" TC_OPTS Herramientas Autogestion
call :parte 11 "Procesos de nomina" "4.Procesos" TC_DOCS Procesos ProcesosNomina
call :parte 12 "Movimientos - Liquidacion" "5.Movimientos - Liquidacion" TC_DOCS MovimientosLiquidacion Liquidacion
call :parte 13 "Utilitarios generales" "5.Utilitarios" TC_OPTS Utilitarios UtilitariosGenerales
call :parte 14 "Nomina electronica" "6.NominaE" TC_DOCS NominaE NominaE
call :parte 15 "Reportes generales" "6.Reportes" TC_OPTS Reportes ReportesGenerales
call :parte 16 "Ayuda" "7.Ayuda" TC_OPTS Ayuda Ayuda
call :parte 17 "Reportes de nomina" "7.Reportes" TC_DOCS Reportes ReportesNomina
call :parte 18 "Utilitarios de nomina" "8.Utilitarios" TC_OPTS Utilitarios UtilitariosNomina
call :parte 19 "PruebasGenerales" "PruebasGenerales" TC_OPTS PruebasGenerales PruebasGenerales

goto :fin

REM ---------------------------------------------------------------
REM :parte  numero  "titulo"  "carpeta fuente"  VARIABLE_OPCIONES  carpetaReporte  nombreReporte
REM ---------------------------------------------------------------
:parte
REM 14-dic-2026: si la carpeta no existe (p. ej. se depuro) se omite y no cuenta como fallo
if exist "%BASE_SRC%/%~3" goto :parte_corre
echo [OMITIDA] %~1/%TOTAL% %~2 - no existe %BASE_SRC%/%~3
echo [OMITIDA] %~1/%TOTAL% %~2 - no existe %BASE_SRC%/%~3 >> "%LOG%"
goto :eof
:parte_corre
set REP_DIR=%BASE_REP%\%~5\%FECHA%
if not exist "%REP_DIR%" mkdir "%REP_DIR%"
echo.
echo ========================================
echo %~1/%TOTAL% %~2
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/%~3" !%~4! --reporter html:%REP_DIR%\%~6_%FECHA%.html
if errorlevel 1 (
    set FAILED=1
    echo [FALLO] %~1/%TOTAL% %~2 >> "%LOG%"
) else (
    echo [OK]    %~1/%TOTAL% %~2 >> "%LOG%"
)
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
goto :eof

:fin
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "$ini=[datetime]::ParseExact('%HORA_INICIO%','yyyy-MM-dd HH:mm:ss',$null); $fin=[datetime]::ParseExact('%HORA_FIN%','yyyy-MM-dd HH:mm:ss',$null); $d=$fin-$ini; '{0:00}:{1:00}:{2:00}' -f [int][math]::Floor($d.TotalHours),$d.Minutes,$d.Seconds"`) do set DURACION=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo %MODULO% finalizo correctamente.
    set RESULTADO=OK
) else (
    echo %MODULO% finalizo con errores en una o mas partes.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Duracion: %DURACION%
echo Reportes en: %BASE_REP%\*\%FECHA%\
echo Resumen por parte: %LOG%
echo Fuentes: %BASE_SRC%\
echo ========================================
echo.

(
  echo.
  echo ========================================
  echo Resultado: !RESULTADO!
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Hora fin: %HORA_FIN%
  echo Duracion: %DURACION%
  echo Reportes: %BASE_REP%\*\%FECHA%\
  echo Fuentes: %BASE_SRC%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
