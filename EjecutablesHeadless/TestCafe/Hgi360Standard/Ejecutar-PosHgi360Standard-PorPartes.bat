@echo off
setlocal EnableDelayedExpansion
title TestCafe - PosHgi360Standard (por partes) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Fecha del reporte (yyyy-MM-dd)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

REM Solo fixtures "... - Test Hgi360" (test.hgi360.com)
set TC_FILTRO=--fixture-grep "Test (Hgi360|Happgi)$"

REM Si una prueba pasa de 8 min (10 min en documentos/FE/interfaz) se marca fallida y sigue con la siguiente
set TC_OPTS=--concurrency 1 --test-execution-timeout 480000 --assertion-timeout 5000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 60000 %TC_FILTRO%

REM Documentos / movimientos / FE / interfaz: assertion un poco mas holgado
set TC_DOCS=--concurrency 1 --test-execution-timeout 600000 --assertion-timeout 15000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 60000 %TC_FILTRO%

set MODULO=PosHgi360Standard
set BASE_REP=Reportes\Hgi360Standard\Pos
set BASE_SRC=Pruebas/TestCafe/Hgi360Standard/Pos
set TOTAL=21
set LOG=%BASE_REP%\ejecucion_%FECHA%.log

if not exist "%BASE_REP%" mkdir "%BASE_REP%"

echo ========================================
echo %MODULO% - ejecucion por partes
echo Fuentes: %BASE_SRC%
echo Ambiente: solo fixtures "Test Hgi360" (test.hgi360.com)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Estrategia: una carpeta/suite a la vez,
echo   limpia Chrome entre partes, continua si falla,
echo   assertions 5s (15s en documentos), concurrency 1
echo   maximo 8 min por prueba (10 min en documentos)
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

REM 14-dic-2026: depurado contra el menu real de POS. Las carpetas que no existan se omiten ([OMITIDA]).
REM La carpeta "2" (CRUD_Productos) se movio a 1.Maestros/Productos y Servicios. Nuevas: 5.Utilitarios y 6.Reportes.
call :parte 1  "Maestros - Configuracion" "1.Maestros/Configuracion" TC_OPTS Maestros Configuracion
call :parte 2  "Maestros - Impuestos y unidades" "1.Maestros/Impuestos y unidades" TC_OPTS Maestros ImpuestosUnidades
call :parte 3  "Maestros - Localizacion" "1.Maestros/Localizacion" TC_OPTS Maestros Localizacion
call :parte 4  "Maestros - Productos y Servicios" "1.Maestros/Productos y Servicios" TC_OPTS Maestros ProductosYServicios
call :parte 5  "Maestros - Terceros" "1.Maestros/Terceros" TC_OPTS Maestros Terceros
call :parte 6  "Movimientos - Documentos / Caja / Punto de venta" "2.Movimientos/Movimientos" TC_DOCS Movimientos DocumentosCaja
call :parte 7  "Movimientos - Herramientas" "2.Movimientos/Herramientas" TC_OPTS Movimientos Herramientas
call :parte 8  "Procesos" "3.Procesos" TC_OPTS Procesos Procesos
call :parte 9  "Herramientas - Administracion y Parametros" "4.Herramientas/Administracion" TC_OPTS Herramientas Administracion
call :parte 10 "Herramientas - Interfaz" "4.Herramientas/Interfaz" TC_DOCS Herramientas Interfaz
call :parte 11 "Herramientas - Perfiles" "4.Herramientas/Perfiles" TC_OPTS Herramientas Perfiles
call :parte 12 "Herramientas - Usuarios" "4.Herramientas/Usuarios" TC_OPTS Herramientas Usuarios
call :parte 13 "Utilitarios" "5.Utilitarios" TC_OPTS Utilitarios Utilitarios
call :parte 14 "Reportes" "6.Reportes" TC_DOCS Reportes Reportes
call :parte 15 "IA" "6.IA" TC_OPTS IA IA
call :parte 16 "Ayuda" "7.Ayuda" TC_OPTS Ayuda Ayuda
call :parte 17 "Facturacion Electronica" "Facturacion Electronica" TC_DOCS FacturacionElectronica FacturacionElectronica
call :parte 18 "PruebasGenerales - InsertarDuplicados" "PruebasGenerales/InsertarDuplicados" TC_OPTS PruebasGenerales InsertarDuplicados
call :parte 19 "PruebasGenerales - Prueba Pedidos" "PruebasGenerales/Prueba Pedidos" TC_DOCS PruebasGenerales PruebaPedidos
call :parte 20 "PruebasGenerales - Saldos" "PruebasGenerales/PruebaSaldos" TC_OPTS PruebasGenerales PruebaSaldos
call :parte 21 "PruebasGenerales - Valores Documento" "PruebasGenerales/PruebaValoresDocumento" TC_DOCS PruebasGenerales ValoresDocumento

goto :fin

REM ---------------------------------------------------------------
REM :parte  numero  "titulo"  "carpeta fuente"  VARIABLE_OPCIONES  carpetaReporte  nombreReporte
REM ---------------------------------------------------------------
:parte
if not exist "%BASE_SRC%/%~3" (
    echo [OMITIDA] %~1/%TOTAL% %~2 - no existe la carpeta
    echo [OMITIDA] %~1/%TOTAL% %~2 - no existe la carpeta >> "%LOG%"
    goto :eof
)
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
