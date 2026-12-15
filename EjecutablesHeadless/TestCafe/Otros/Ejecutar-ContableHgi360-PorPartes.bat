@echo off
setlocal EnableDelayedExpansion
title TestCafe - ContableHgi360 (por partes) [HEADLESS]
cd /d "%~dp0..\..\.."

for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

set TC_OPTS=--concurrency 1 --test-execution-timeout 300000 --assertion-timeout 5000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 5000
set TC_DOCS=--concurrency 1 --test-execution-timeout 600000 --assertion-timeout 15000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 5000

set BASE_REP=Reportes/Hgi360/Contable
set BASE_SRC=Pruebas/TestCafe/Hgi360Enterprise/ContableWeb
set LOG=%BASE_REP%/ejecucion_%FECHA%.log

if not exist "%BASE_REP%" mkdir "%BASE_REP%"
if not exist "%BASE_REP%\Maestros" mkdir "%BASE_REP%\Maestros"
if not exist "%BASE_REP%\Movimientos" mkdir "%BASE_REP%\Movimientos"
if not exist "%BASE_REP%\Procesos" mkdir "%BASE_REP%\Procesos"
if not exist "%BASE_REP%\Herramientas" mkdir "%BASE_REP%\Herramientas"
if not exist "%BASE_REP%\Utilitarios" mkdir "%BASE_REP%\Utilitarios"
if not exist "%BASE_REP%\Reportes" mkdir "%BASE_REP%\Reportes"
if not exist "%BASE_REP%\Ayuda" mkdir "%BASE_REP%\Ayuda"
if not exist "%BASE_REP%\FacturacionElectronica" mkdir "%BASE_REP%\FacturacionElectronica"
if not exist "%BASE_REP%\RecepcionDIAN" mkdir "%BASE_REP%\RecepcionDIAN"
if not exist "%BASE_REP%\PruebasGenerales" mkdir "%BASE_REP%\PruebasGenerales"

REM Subcarpetas por fecha dentro de cada modulo
set REP_M=%BASE_REP%/Maestros/%FECHA%
set REP_MOV=%BASE_REP%/Movimientos/%FECHA%
set REP_PROC=%BASE_REP%/Procesos/%FECHA%
set REP_H=%BASE_REP%/Herramientas/%FECHA%
set REP_UTIL=%BASE_REP%/Utilitarios/%FECHA%
set REP_REP=%BASE_REP%/Reportes/%FECHA%
set REP_AYUDA=%BASE_REP%/Ayuda/%FECHA%
set REP_FE=%BASE_REP%/FacturacionElectronica/%FECHA%
set REP_RD=%BASE_REP%/RecepcionDIAN/%FECHA%
set REP_PG=%BASE_REP%/PruebasGenerales/%FECHA%
if not exist "%BASE_REP%\Maestros\%FECHA%" mkdir "%BASE_REP%\Maestros\%FECHA%"
if not exist "%BASE_REP%\Movimientos\%FECHA%" mkdir "%BASE_REP%\Movimientos\%FECHA%"
if not exist "%BASE_REP%\Procesos\%FECHA%" mkdir "%BASE_REP%\Procesos\%FECHA%"
if not exist "%BASE_REP%\Herramientas\%FECHA%" mkdir "%BASE_REP%\Herramientas\%FECHA%"
if not exist "%BASE_REP%\Utilitarios\%FECHA%" mkdir "%BASE_REP%\Utilitarios\%FECHA%"
if not exist "%BASE_REP%\Reportes\%FECHA%" mkdir "%BASE_REP%\Reportes\%FECHA%"
if not exist "%BASE_REP%\Ayuda\%FECHA%" mkdir "%BASE_REP%\Ayuda\%FECHA%"
if not exist "%BASE_REP%\FacturacionElectronica\%FECHA%" mkdir "%BASE_REP%\FacturacionElectronica\%FECHA%"
if not exist "%BASE_REP%\RecepcionDIAN\%FECHA%" mkdir "%BASE_REP%\RecepcionDIAN\%FECHA%"
if not exist "%BASE_REP%\PruebasGenerales\%FECHA%" mkdir "%BASE_REP%\PruebasGenerales\%FECHA%"

echo ========================================
echo ContableHgi360 - ejecucion por partes
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Estrategia: una carpeta/suite a la vez,
echo   limpia Chrome entre partes, continua si falla,
echo   assertions 5s (15s en documentos), concurrency 1
echo ========================================
echo.

(
  echo ========================================
  echo ContableHgi360 - ejecucion por partes
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo ========================================
) > "%LOG%"

call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"

REM 13-dic-2026: las carpetas que no existan (p. ej. depuradas) se omiten
if not exist "%BASE_SRC%/1.Maestros/Maestros" (
    echo [OMITIDA] 1/21 Maestros - Maestros - Plan de Cuentas - no existe la carpeta
    goto :saltar1
)
echo.
echo ========================================
echo 1/21 Maestros - Maestros - Plan de Cuentas
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/Maestros" %TC_OPTS% --reporter html:%REP_M%/Maestros_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar1

if not exist "%BASE_SRC%/1.Maestros/Configuracion" (
    echo [OMITIDA] 2/21 Maestros - Configuracion - no existe la carpeta
    goto :saltar2
)
echo.
echo ========================================
echo 2/21 Maestros - Configuracion
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/Configuracion" %TC_OPTS% --reporter html:%REP_M%/Configuracion_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar2

if not exist "%BASE_SRC%/1.Maestros/Impuestos y unidades" (
    echo [OMITIDA] 3/21 Maestros - Impuestos y unidades - no existe la carpeta
    goto :saltar3
)
echo.
echo ========================================
echo 3/21 Maestros - Impuestos y unidades
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/Impuestos y unidades" %TC_OPTS% --reporter html:%REP_M%/ImpuestosUnidades_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar3

if not exist "%BASE_SRC%/1.Maestros/Localizacion" (
    echo [OMITIDA] 4/21 Maestros - Localizacion - no existe la carpeta
    goto :saltar4
)
echo.
echo ========================================
echo 4/21 Maestros - Localizacion
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/Localizacion" %TC_OPTS% --reporter html:%REP_M%/Localizacion_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar4

if not exist "%BASE_SRC%/1.Maestros/Productos y Servicios" (
    echo [OMITIDA] 5/21 Maestros - Productos y Servicios - no existe la carpeta
    goto :saltar5
)
echo.
echo ========================================
echo 5/21 Maestros - Productos y Servicios
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/Productos y Servicios" %TC_OPTS% --reporter html:%REP_M%/ProductosYServicios_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar5

if not exist "%BASE_SRC%/1.Maestros/Terceros" (
    echo [OMITIDA] 6/21 Maestros - Terceros - no existe la carpeta
    goto :saltar6
)
echo.
echo ========================================
echo 6/21 Maestros - Terceros
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/Terceros" %TC_OPTS% --reporter html:%REP_M%/Terceros_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar6

if not exist "%BASE_SRC%/1.Maestros/ActivosFijos" (
    echo [OMITIDA] 7/21 Maestros - Activos Fijos - no existe la carpeta
    goto :saltar7
)
echo.
echo ========================================
echo 7/21 Maestros - Activos Fijos
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/1.Maestros/ActivosFijos" %TC_OPTS% --reporter html:%REP_M%/ActivosFijos_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar7

if not exist "%BASE_SRC%/2.Movimientos/Movimientos" (
    echo [OMITIDA] 8/21 Movimientos - Documentos / Pagos - no existe la carpeta
    goto :saltar8
)
echo.
echo ========================================
echo 8/21 Movimientos - Documentos / Pagos
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/2.Movimientos/Movimientos" %TC_DOCS% --reporter html:%REP_MOV%/DocumentosPagos_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar8

if not exist "%BASE_SRC%/2.Movimientos/Utilidades" (
    echo [OMITIDA] 9/21 Movimientos - Utilidades - Presupuesto y Certificados - no existe la carpeta
    goto :saltar9
)
echo.
echo ========================================
echo 9/21 Movimientos - Utilidades - Presupuesto y Certificados
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/2.Movimientos/Utilidades" %TC_OPTS% --reporter html:%REP_MOV%/Utilidades_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar9

if not exist "%BASE_SRC%/2.Movimientos/Herramientas" (
    echo [OMITIDA] 10/21 Movimientos - Herramientas - no existe la carpeta
    goto :saltar10
)
echo.
echo ========================================
echo 10/21 Movimientos - Herramientas
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/2.Movimientos/Herramientas" %TC_OPTS% --reporter html:%REP_MOV%/Herramientas_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar10

if not exist "%BASE_SRC%/3.Procesos" (
    echo [OMITIDA] 11/21 Procesos - no existe la carpeta
    goto :saltar11
)
echo.
echo ========================================
echo 11/21 Procesos
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/3.Procesos" %TC_OPTS% --reporter html:%REP_PROC%/Procesos_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar11

if not exist "%BASE_SRC%/4.Herramientas/Administracion" (
    echo [OMITIDA] 12/21 Herramientas - Administracion - no existe la carpeta
    goto :saltar12
)
echo.
echo ========================================
echo 12/21 Herramientas - Administracion
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Administracion" %TC_OPTS% --reporter html:%REP_H%/Administracion_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar12

if not exist "%BASE_SRC%/4.Herramientas/Interfaz" (
    echo [OMITIDA] 13/21 Herramientas - Interfaz - no existe la carpeta
    goto :saltar13
)
echo.
echo ========================================
echo 13/21 Herramientas - Interfaz
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Interfaz" %TC_OPTS% --reporter html:%REP_H%/Interfaz_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar13

if not exist "%BASE_SRC%/4.Herramientas/Perfiles" (
    echo [OMITIDA] 14/21 Herramientas - Perfiles - no existe la carpeta
    goto :saltar14
)
echo.
echo ========================================
echo 14/21 Herramientas - Perfiles
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Perfiles" %TC_OPTS% --reporter html:%REP_H%/Perfiles_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar14

if not exist "%BASE_SRC%/4.Herramientas/Usuarios" (
    echo [OMITIDA] 15/21 Herramientas - Usuarios - no existe la carpeta
    goto :saltar15
)
echo.
echo ========================================
echo 15/21 Herramientas - Usuarios
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/4.Herramientas/Usuarios" %TC_OPTS% --reporter html:%REP_H%/Usuarios_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar15

if not exist "%BASE_SRC%/5.Utilitarios" (
    echo [OMITIDA] 16/21 Utilitarios - no existe la carpeta
    goto :saltar16
)
echo.
echo ========================================
echo 16/21 Utilitarios
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/5.Utilitarios" %TC_OPTS% --reporter html:%REP_UTIL%/Utilitarios_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar16

if not exist "%BASE_SRC%/6.Reportes" (
    echo [OMITIDA] 17/21 Reportes - no existe la carpeta
    goto :saltar17
)
echo.
echo ========================================
echo 17/21 Reportes
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/6.Reportes" %TC_OPTS% --reporter html:%REP_REP%/Reportes_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar17

if not exist "%BASE_SRC%/7.Ayuda" (
    echo [OMITIDA] 18/21 Ayuda - no existe la carpeta
    goto :saltar18
)
echo.
echo ========================================
echo 18/21 Ayuda
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/7.Ayuda" %TC_OPTS% --reporter html:%REP_AYUDA%/Ayuda_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar18

if not exist "%BASE_SRC%/8.RecepcionDIAN" (
    echo [OMITIDA] 19/21 Recepcion DIAN - no existe la carpeta
    goto :saltar19
)
echo.
echo ========================================
echo 19/21 Recepcion DIAN
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/8.RecepcionDIAN" %TC_OPTS% --reporter html:%REP_RD%/RecepcionDIAN_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar19

if not exist "%BASE_SRC%/8.Facturacion Electronica" (
    echo [OMITIDA] 20/21 Facturacion Electronica - no existe la carpeta
    goto :saltar20
)
echo.
echo ========================================
echo 20/21 Facturacion Electronica
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/8.Facturacion Electronica" %TC_DOCS% --reporter html:%REP_FE%/FacturacionElectronica_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar20

if not exist "%BASE_SRC%/PruebasGenerales/InsertarDuplicados" (
    echo [OMITIDA] 21/21 PruebasGenerales - InsertarDuplicados - no existe la carpeta
    goto :saltar21
)
echo.
echo ========================================
echo 21/21 PruebasGenerales - InsertarDuplicados
echo ========================================
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC%/PruebasGenerales/InsertarDuplicados" %TC_OPTS% --reporter html:%REP_PG%/InsertarDuplicados_%FECHA%.html
if errorlevel 1 set FAILED=1
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
:saltar21

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "$ini=[datetime]::ParseExact('%HORA_INICIO%','yyyy-MM-dd HH:mm:ss',$null); $fin=[datetime]::ParseExact('%HORA_FIN%','yyyy-MM-dd HH:mm:ss',$null); $d=$fin-$ini; '{0:00}:{1:00}:{2:00}' -f [int]$d.TotalHours,$d.Minutes,$d.Seconds"`) do set DURACION=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo ContableHgi360 finalizo correctamente.
    set RESULTADO=OK
) else (
    echo ContableHgi360 finalizo con errores en una o mas partes.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Duracion: %DURACION%
echo Reportes en: Reportes\Hgi360\Contable\*\%FECHA%\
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
  echo Reportes: Reportes\Hgi360\Contable\*\%FECHA%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
