@echo off
setlocal EnableDelayedExpansion
title TestCafe - NominaHgi360 (por partes) [HEADLESS]
cd /d "%~dp0..\..\.."

for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

set TC_OPTS=--concurrency 1 --test-execution-timeout 300000 --assertion-timeout 5000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 5000
set TC_DOCS=--concurrency 1 --test-execution-timeout 600000 --assertion-timeout 15000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 5000

set BASE_REP=Reportes/Hgi360/Nomina
set BASE_SRC=Pruebas/TestCafe/Hgi360Enterprise/NominaWeb
set LOG=%BASE_REP%/ejecucion_%FECHA%.log

if not exist "%BASE_REP%" mkdir "%BASE_REP%"
if not exist "%BASE_REP%\Maestros" mkdir "%BASE_REP%\Maestros"
if not exist "%BASE_REP%\Herramientas" mkdir "%BASE_REP%\Herramientas"
if not exist "%BASE_REP%\MovimientosNovedades" mkdir "%BASE_REP%\MovimientosNovedades"
if not exist "%BASE_REP%\Procesos" mkdir "%BASE_REP%\Procesos"
if not exist "%BASE_REP%\MovimientosLiquidacion" mkdir "%BASE_REP%\MovimientosLiquidacion"
if not exist "%BASE_REP%\NominaE" mkdir "%BASE_REP%\NominaE"
if not exist "%BASE_REP%\Reportes" mkdir "%BASE_REP%\Reportes"
if not exist "%BASE_REP%\Utilitarios" mkdir "%BASE_REP%\Utilitarios"
if not exist "%BASE_REP%\PruebasGenerales" mkdir "%BASE_REP%\PruebasGenerales"

REM Subcarpetas por fecha dentro de cada modulo
set REP_M=%BASE_REP%/Maestros/%FECHA%
set REP_H=%BASE_REP%/Herramientas/%FECHA%
set REP_MOV_NOV=%BASE_REP%/MovimientosNovedades/%FECHA%
set REP_PROC=%BASE_REP%/Procesos/%FECHA%
set REP_MOV_LIQ=%BASE_REP%/MovimientosLiquidacion/%FECHA%
set REP_NE=%BASE_REP%/NominaE/%FECHA%
set REP_REP=%BASE_REP%/Reportes/%FECHA%
set REP_UTIL=%BASE_REP%/Utilitarios/%FECHA%
set REP_PG=%BASE_REP%/PruebasGenerales/%FECHA%
if not exist "%BASE_REP%\Maestros\%FECHA%" mkdir "%BASE_REP%\Maestros\%FECHA%"
if not exist "%BASE_REP%\Herramientas\%FECHA%" mkdir "%BASE_REP%\Herramientas\%FECHA%"
if not exist "%BASE_REP%\MovimientosNovedades\%FECHA%" mkdir "%BASE_REP%\MovimientosNovedades\%FECHA%"
if not exist "%BASE_REP%\Procesos\%FECHA%" mkdir "%BASE_REP%\Procesos\%FECHA%"
if not exist "%BASE_REP%\MovimientosLiquidacion\%FECHA%" mkdir "%BASE_REP%\MovimientosLiquidacion\%FECHA%"
if not exist "%BASE_REP%\NominaE\%FECHA%" mkdir "%BASE_REP%\NominaE\%FECHA%"
if not exist "%BASE_REP%\Reportes\%FECHA%" mkdir "%BASE_REP%\Reportes\%FECHA%"
if not exist "%BASE_REP%\Utilitarios\%FECHA%" mkdir "%BASE_REP%\Utilitarios\%FECHA%"
if not exist "%BASE_REP%\PruebasGenerales\%FECHA%" mkdir "%BASE_REP%\PruebasGenerales\%FECHA%"

echo ========================================
echo NominaHgi360 - ejecucion por partes
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Estrategia: una carpeta/suite a la vez,
echo   limpia Chrome entre partes, continua si falla,
echo   assertions 5s (15s en liquidacion/movimientos), concurrency 1
echo ========================================
echo.

(
  echo ========================================
  echo NominaHgi360 - ejecucion por partes
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo ========================================
) > "%LOG%"

call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"

REM 14-dic-2026: depurado contra el menu real de Nomina. Se agregaron 4.Herramientas/Administracion e Interfaz,
REM Autogestion, 5.Utilitarios, 6.Reportes y 7.Ayuda. Las carpetas que no existan se omiten.

if not exist "%BASE_SRC%/1.Maestros/1.Maestros" (
    echo [OMITIDA] 1/20 Maestros - Maestros - no existe la carpeta
    goto :saltar1
)
echo.
echo ========================================
echo 1/20 Maestros - Maestros
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/1.Maestros" %TC_OPTS% --reporter html:%REP_M%/Maestros_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar1

if not exist "%BASE_SRC%/1.Maestros/2.Configuracion" (
    echo [OMITIDA] 2/20 Maestros - Configuracion - no existe la carpeta
    goto :saltar2
)
echo.
echo ========================================
echo 2/20 Maestros - Configuracion
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/2.Configuracion" %TC_OPTS% --reporter html:%REP_M%/Configuracion_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar2

if not exist "%BASE_SRC%/1.Maestros/3.Parafiscales" (
    echo [OMITIDA] 3/20 Maestros - Parafiscales - no existe la carpeta
    goto :saltar3
)
echo.
echo ========================================
echo 3/20 Maestros - Parafiscales
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/3.Parafiscales" %TC_OPTS% --reporter html:%REP_M%/Parafiscales_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar3

if not exist "%BASE_SRC%/2.Herramientas/Administracion" (
    echo [OMITIDA] 4/20 Herramientas - Parametros Ano - no existe la carpeta
    goto :saltar4
)
echo.
echo ========================================
echo 4/20 Herramientas - Parametros Ano
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/2.Herramientas/Administracion" %TC_OPTS% --reporter html:%REP_H%/ParametrosAno_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar4

if not exist "%BASE_SRC%/2.Herramientas/Interfaz" (
    echo [OMITIDA] 5/20 Herramientas - Interfaz Cesantias - no existe la carpeta
    goto :saltar5
)
echo.
echo ========================================
echo 5/20 Herramientas - Interfaz Cesantias
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/2.Herramientas/Interfaz" %TC_OPTS% --reporter html:%REP_H%/InterfazCesantias_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar5

if not exist "%BASE_SRC%/4.Herramientas/Administracion" (
    echo [OMITIDA] 6/20 Herramientas - Administracion y Parametros - no existe la carpeta
    goto :saltar6
)
echo.
echo ========================================
echo 6/20 Herramientas - Administracion y Parametros
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Administracion" %TC_OPTS% --reporter html:%REP_H%/Administracion_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar6

if not exist "%BASE_SRC%/4.Herramientas/Interfaz" (
    echo [OMITIDA] 7/20 Herramientas - Interfaz - no existe la carpeta
    goto :saltar7
)
echo.
echo ========================================
echo 7/20 Herramientas - Interfaz
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Interfaz" %TC_DOCS% --reporter html:%REP_H%/Interfaz_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar7

if not exist "%BASE_SRC%/4.Herramientas/Perfiles" (
    echo [OMITIDA] 8/20 Herramientas - Perfiles - no existe la carpeta
    goto :saltar8
)
echo.
echo ========================================
echo 8/20 Herramientas - Perfiles
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Perfiles" %TC_OPTS% --reporter html:%REP_H%/Perfiles_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar8

if not exist "%BASE_SRC%/4.Herramientas/Usuarios" (
    echo [OMITIDA] 9/20 Herramientas - Usuarios - no existe la carpeta
    goto :saltar9
)
echo.
echo ========================================
echo 9/20 Herramientas - Usuarios
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Usuarios" %TC_OPTS% --reporter html:%REP_H%/Usuarios_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar9

if not exist "%BASE_SRC%/4.Herramientas/Autogestion" (
    echo [OMITIDA] 10/20 Herramientas - Autogestion - no existe la carpeta
    goto :saltar10
)
echo.
echo ========================================
echo 10/20 Herramientas - Autogestion
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Autogestion" %TC_OPTS% --reporter html:%REP_H%/Autogestion_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar10

if not exist "%BASE_SRC%/3.Movimientos - Novedades" (
    echo [OMITIDA] 11/20 Movimientos - Novedades - no existe la carpeta
    goto :saltar11
)
echo.
echo ========================================
echo 11/20 Movimientos - Novedades
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/3.Movimientos - Novedades" %TC_DOCS% --reporter html:%REP_MOV_NOV%/Novedades_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar11

if not exist "%BASE_SRC%/4.Procesos" (
    echo [OMITIDA] 12/20 Procesos - no existe la carpeta
    goto :saltar12
)
echo.
echo ========================================
echo 12/20 Procesos
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Procesos" %TC_DOCS% --reporter html:%REP_PROC%/Procesos_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar12

if not exist "%BASE_SRC%/5.Movimientos - Liquidacion" (
    echo [OMITIDA] 13/20 Movimientos - Liquidacion - no existe la carpeta
    goto :saltar13
)
echo.
echo ========================================
echo 13/20 Movimientos - Liquidacion
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/5.Movimientos - Liquidacion" %TC_DOCS% --reporter html:%REP_MOV_LIQ%/Liquidacion_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar13

if not exist "%BASE_SRC%/6.NominaE" (
    echo [OMITIDA] 14/20 NominaE - no existe la carpeta
    goto :saltar14
)
echo.
echo ========================================
echo 14/20 NominaE
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/6.NominaE" %TC_OPTS% --reporter html:%REP_NE%/NominaE_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar14

if not exist "%BASE_SRC%/6.Reportes" (
    echo [OMITIDA] 15/20 Reportes generales - no existe la carpeta
    goto :saltar15
)
echo.
echo ========================================
echo 15/20 Reportes generales
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/6.Reportes" %TC_OPTS% --reporter html:%REP_REP%/ReportesGenerales_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar15

if not exist "%BASE_SRC%/7.Reportes" (
    echo [OMITIDA] 16/20 Reportes de nomina - no existe la carpeta
    goto :saltar16
)
echo.
echo ========================================
echo 16/20 Reportes de nomina
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/7.Reportes" %TC_OPTS% --reporter html:%REP_REP%/Reportes_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar16

if not exist "%BASE_SRC%/7.Ayuda" (
    echo [OMITIDA] 17/20 Ayuda - no existe la carpeta
    goto :saltar17
)
echo.
echo ========================================
echo 17/20 Ayuda
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/7.Ayuda" %TC_OPTS% --reporter html:%REP_REP%/Ayuda_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar17

if not exist "%BASE_SRC%/5.Utilitarios" (
    echo [OMITIDA] 18/20 Utilitarios generales - no existe la carpeta
    goto :saltar18
)
echo.
echo ========================================
echo 18/20 Utilitarios generales
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/5.Utilitarios" %TC_OPTS% --reporter html:%REP_UTIL%/UtilitariosGenerales_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar18

if not exist "%BASE_SRC%/8.Utilitarios" (
    echo [OMITIDA] 19/20 Utilitarios de nomina - no existe la carpeta
    goto :saltar19
)
echo.
echo ========================================
echo 19/20 Utilitarios de nomina
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/8.Utilitarios" %TC_OPTS% --reporter html:%REP_UTIL%/Utilitarios_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar19

if not exist "%BASE_SRC%/PruebasGenerales" (
    echo [OMITIDA] 20/20 PruebasGenerales - no existe la carpeta
    goto :saltar20
)
echo.
echo ========================================
echo 20/20 PruebasGenerales
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/PruebasGenerales" %TC_OPTS% --reporter html:%REP_PG%/PruebasGenerales_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar20

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "$ini=[datetime]::ParseExact('%HORA_INICIO%','yyyy-MM-dd HH:mm:ss',$null); $fin=[datetime]::ParseExact('%HORA_FIN%','yyyy-MM-dd HH:mm:ss',$null); $d=$fin-$ini; '{0:00}:{1:00}:{2:00}' -f [int]$d.TotalHours,$d.Minutes,$d.Seconds"`) do set DURACION=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo NominaHgi360 finalizo correctamente.
    set RESULTADO=OK
) else (
    echo NominaHgi360 finalizo con errores en una o mas partes.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Duracion: %DURACION%
echo Reportes en: Reportes\Hgi360\Nomina\*\%FECHA%\
echo Fecha ejecucion: %FECHA%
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
  echo Reportes: Reportes\Hgi360\Nomina\*\%FECHA%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
