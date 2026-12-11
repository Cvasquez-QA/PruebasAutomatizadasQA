@echo off
REM Sin EnableDelayedExpansion: borraria el "!" de los filtros de tests
setlocal
title Playwright - HappgiPlus ContableWebPW (por partes)
cd /d "%~dp0..\..\.."

REM Fecha del reporte (yyyy-MM-dd)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

REM Config propia de HappgiPlus (test.happgi.com): no usa el playwright.config.js de la raiz
set PW_CONFIG=Ejecutables/Playwright/HappgiPlus/playwright.happgi.config.js
set PW_OPTS=--config=%PW_CONFIG% --project=happgi-contable --workers=1

set BASE_SRC=Ejecutables/Playwright/HappgiPlus/HappgiPlus-ContablePW
set BASE_REP=Reportes/HappgiPW/ContableWebPW
set LOG=%BASE_REP%/ejecucion_%FECHA%.log

if not exist "%BASE_REP%" mkdir "%BASE_REP%"
if not exist "%BASE_REP%\1.Maestros\%FECHA%" mkdir "%BASE_REP%\1.Maestros\%FECHA%"
if not exist "%BASE_REP%\1.Maestros\%FECHA%\resultados" mkdir "%BASE_REP%\1.Maestros\%FECHA%\resultados"
if not exist "%BASE_REP%\2.Movimientos\%FECHA%" mkdir "%BASE_REP%\2.Movimientos\%FECHA%"
if not exist "%BASE_REP%\2.Movimientos\%FECHA%\resultados" mkdir "%BASE_REP%\2.Movimientos\%FECHA%\resultados"
if not exist "%BASE_REP%\3.Procesos\%FECHA%" mkdir "%BASE_REP%\3.Procesos\%FECHA%"
if not exist "%BASE_REP%\3.Procesos\%FECHA%\resultados" mkdir "%BASE_REP%\3.Procesos\%FECHA%\resultados"
if not exist "%BASE_REP%\4.Herramientas\%FECHA%" mkdir "%BASE_REP%\4.Herramientas\%FECHA%"
if not exist "%BASE_REP%\4.Herramientas\%FECHA%\resultados" mkdir "%BASE_REP%\4.Herramientas\%FECHA%\resultados"
if not exist "%BASE_REP%\6.Reportes\%FECHA%" mkdir "%BASE_REP%\6.Reportes\%FECHA%"
if not exist "%BASE_REP%\6.Reportes\%FECHA%\resultados" mkdir "%BASE_REP%\6.Reportes\%FECHA%\resultados"
if not exist "%BASE_REP%\8.Facturacion-Electronica\%FECHA%" mkdir "%BASE_REP%\8.Facturacion-Electronica\%FECHA%"
if not exist "%BASE_REP%\8.Facturacion-Electronica\%FECHA%\resultados" mkdir "%BASE_REP%\8.Facturacion-Electronica\%FECHA%\resultados"

echo ========================================
echo HappgiPlus ContableWebPW - ejecucion por partes (Playwright)
echo Fuentes: %BASE_SRC%
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Proyecto Playwright: happgi-contable (%PW_CONFIG%)
echo Estrategia: una carpeta a la vez, continua si falla, workers 1
echo Timeout por prueba: 10 min, assertions 10s
echo ========================================
echo.

(
  echo ========================================
  echo HappgiPlus ContableWebPW - ejecucion por partes (Playwright)
  echo Fuentes: %BASE_SRC%
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo Proyecto Playwright: happgi-contable (%PW_CONFIG%)
  echo ========================================
) > "%LOG%"

call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 1.Maestros ==========
echo.
echo ========================================
echo 1/6 1.Maestros
echo ========================================
call node_modules\.bin\playwright test "%BASE_SRC%/1.Maestros" %PW_OPTS% --reporter=list --output="%BASE_REP%/1.Maestros/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/1.Maestros/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 2.Movimientos ==========
echo.
echo ========================================
echo 2/6 2.Movimientos
echo ========================================
call node_modules\.bin\playwright test "%BASE_SRC%/2.Movimientos" %PW_OPTS% --reporter=list --output="%BASE_REP%/2.Movimientos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/2.Movimientos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 3.Procesos ==========
echo.
echo ========================================
echo 3/6 3.Procesos
echo ========================================
call node_modules\.bin\playwright test "%BASE_SRC%/3.Procesos" %PW_OPTS% --reporter=list --output="%BASE_REP%/3.Procesos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/3.Procesos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 4.Herramientas ==========
echo.
echo ========================================
echo 4/6 4.Herramientas
echo ========================================
call node_modules\.bin\playwright test "%BASE_SRC%/4.Herramientas" %PW_OPTS% --reporter=list --output="%BASE_REP%/4.Herramientas/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/4.Herramientas/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 6.Reportes ==========
echo.
echo ========================================
echo 5/6 6.Reportes
echo ========================================
call node_modules\.bin\playwright test "%BASE_SRC%/6.Reportes" %PW_OPTS% --reporter=list --output="%BASE_REP%/6.Reportes/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/6.Reportes/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 8.Facturacion Electronica ==========
echo.
echo ========================================
echo 6/6 8.Facturacion Electronica
echo ========================================
call node_modules\.bin\playwright test "%BASE_SRC%/8.Facturacion Electronica" %PW_OPTS% --reporter=list --output="%BASE_REP%/8.Facturacion-Electronica/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/8.Facturacion-Electronica/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo HappgiPlus ContableWebPW finalizo correctamente.
    set RESULTADO=OK
) else (
    echo HappgiPlus ContableWebPW finalizo con errores en una o mas partes.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Reportes en: Reportes\HappgiPW\ContableWebPW\*\%FECHA%\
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
  echo Reportes en: Reportes\HappgiPW\ContableWebPW\*\%FECHA%\
  echo Fuentes: %BASE_SRC%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
