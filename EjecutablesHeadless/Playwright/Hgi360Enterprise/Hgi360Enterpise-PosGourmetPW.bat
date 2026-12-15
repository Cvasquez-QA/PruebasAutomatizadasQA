@echo off
REM Sin EnableDelayedExpansion: borraria el "!" del filtro de tests
setlocal
title Playwright - PosGourmetWebPW (por partes) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Fecha del reporte (yyyy-MM-dd)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

REM Solo test.hgi360.com: los titulos "... - Hgi360 Admin" (hgi360.com = produccion) NO se ejecutan
set PW_GREP=--grep-invert "Hgi360 Admin"
set PW_OPTS=--workers=1 %PW_GREP%

set BASE_SRC=Pruebas/PW/Hgi360EnterprisePW/PosGourmetWebPW
set BASE_REP=Reportes/Hgi360PW/PosGourmetWebPW
set LOG=%BASE_REP%/ejecucion_%FECHA%.log

if not exist "%BASE_REP%" mkdir "%BASE_REP%"
if not exist "%BASE_REP%\1-Maestros\%FECHA%" mkdir "%BASE_REP%\1-Maestros\%FECHA%"
if not exist "%BASE_REP%\1-Maestros\%FECHA%\resultados" mkdir "%BASE_REP%\1-Maestros\%FECHA%\resultados"
if not exist "%BASE_REP%\2-Movimientos\%FECHA%" mkdir "%BASE_REP%\2-Movimientos\%FECHA%"
if not exist "%BASE_REP%\2-Movimientos\%FECHA%\resultados" mkdir "%BASE_REP%\2-Movimientos\%FECHA%\resultados"
if not exist "%BASE_REP%\3-Procesos\%FECHA%" mkdir "%BASE_REP%\3-Procesos\%FECHA%"
if not exist "%BASE_REP%\3-Procesos\%FECHA%\resultados" mkdir "%BASE_REP%\3-Procesos\%FECHA%\resultados"
if not exist "%BASE_REP%\4-Herramientas\%FECHA%" mkdir "%BASE_REP%\4-Herramientas\%FECHA%"
if not exist "%BASE_REP%\4-Herramientas\%FECHA%\resultados" mkdir "%BASE_REP%\4-Herramientas\%FECHA%\resultados"
if not exist "%BASE_REP%\5-Utilitarios\%FECHA%" mkdir "%BASE_REP%\5-Utilitarios\%FECHA%"
if not exist "%BASE_REP%\5-Utilitarios\%FECHA%\resultados" mkdir "%BASE_REP%\5-Utilitarios\%FECHA%\resultados"
if not exist "%BASE_REP%\6-Reportes\%FECHA%" mkdir "%BASE_REP%\6-Reportes\%FECHA%"
if not exist "%BASE_REP%\6-Reportes\%FECHA%\resultados" mkdir "%BASE_REP%\6-Reportes\%FECHA%\resultados"
if not exist "%BASE_REP%\7-Ayuda\%FECHA%" mkdir "%BASE_REP%\7-Ayuda\%FECHA%"
if not exist "%BASE_REP%\7-Ayuda\%FECHA%\resultados" mkdir "%BASE_REP%\7-Ayuda\%FECHA%\resultados"
if not exist "%BASE_REP%\8-Facturacion-Electronica\%FECHA%" mkdir "%BASE_REP%\8-Facturacion-Electronica\%FECHA%"
if not exist "%BASE_REP%\8-Facturacion-Electronica\%FECHA%\resultados" mkdir "%BASE_REP%\8-Facturacion-Electronica\%FECHA%\resultados"

echo ========================================
echo PosGourmetWebPW - ejecucion por partes (Playwright)
echo Fuentes: %BASE_SRC%
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Proyecto Playwright: enterprise-posgourmet
echo Estrategia: una carpeta a la vez, continua si falla, workers 1
echo Timeout por prueba: 10 min (playwright.config.js), assertions 10s
echo ========================================
echo.

(
  echo ========================================
  echo PosGourmetWebPW - ejecucion por partes (Playwright)
  echo Fuentes: %BASE_SRC%
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo Proyecto: enterprise-posgourmet
  echo ========================================
) > "%LOG%"

call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM 14-dic-2026: depurado contra el menu real de POS Gourmet. Las carpetas que no existan se omiten ([OMITIDA]). Sin 9.IA (no esta en el menu).
REM ========== 1.Maestros ==========
if not exist "%BASE_SRC%/1.Maestros" (
    echo [OMITIDA] 1/8 1.Maestros - no existe la carpeta
    echo [OMITIDA] 1/8 1.Maestros - no existe la carpeta >> "%LOG%"
    goto :saltar1
)
echo.
echo ========================================
echo 1/8 1.Maestros
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=enterprise-posgourmet "%BASE_SRC%/1.Maestros" %PW_OPTS% --reporter=list --output="%BASE_REP%/1-Maestros/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/1-Maestros/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar1

REM ========== 2.Movimientos ==========
if not exist "%BASE_SRC%/2.Movimientos" (
    echo [OMITIDA] 2/8 2.Movimientos - no existe la carpeta
    echo [OMITIDA] 2/8 2.Movimientos - no existe la carpeta >> "%LOG%"
    goto :saltar2
)
echo.
echo ========================================
echo 2/8 2.Movimientos
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=enterprise-posgourmet "%BASE_SRC%/2.Movimientos" %PW_OPTS% --reporter=list --output="%BASE_REP%/2-Movimientos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/2-Movimientos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar2

REM ========== 3.Procesos ==========
if not exist "%BASE_SRC%/3.Procesos" (
    echo [OMITIDA] 3/8 3.Procesos - no existe la carpeta
    echo [OMITIDA] 3/8 3.Procesos - no existe la carpeta >> "%LOG%"
    goto :saltar3
)
echo.
echo ========================================
echo 3/8 3.Procesos
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=enterprise-posgourmet "%BASE_SRC%/3.Procesos" %PW_OPTS% --reporter=list --output="%BASE_REP%/3-Procesos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/3-Procesos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar3

REM ========== 4.Herramientas ==========
if not exist "%BASE_SRC%/4.Herramientas" (
    echo [OMITIDA] 4/8 4.Herramientas - no existe la carpeta
    echo [OMITIDA] 4/8 4.Herramientas - no existe la carpeta >> "%LOG%"
    goto :saltar4
)
echo.
echo ========================================
echo 4/8 4.Herramientas
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=enterprise-posgourmet "%BASE_SRC%/4.Herramientas" %PW_OPTS% --reporter=list --output="%BASE_REP%/4-Herramientas/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/4-Herramientas/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar4

REM ========== 5.Utilitarios ==========
if not exist "%BASE_SRC%/5.Utilitarios" (
    echo [OMITIDA] 5/8 5.Utilitarios - no existe la carpeta
    echo [OMITIDA] 5/8 5.Utilitarios - no existe la carpeta >> "%LOG%"
    goto :saltar5
)
echo.
echo ========================================
echo 5/8 5.Utilitarios
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=enterprise-posgourmet "%BASE_SRC%/5.Utilitarios" %PW_OPTS% --reporter=list --output="%BASE_REP%/5-Utilitarios/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/5-Utilitarios/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar5

REM ========== 6.Reportes ==========
if not exist "%BASE_SRC%/6.Reportes" (
    echo [OMITIDA] 6/8 6.Reportes - no existe la carpeta
    echo [OMITIDA] 6/8 6.Reportes - no existe la carpeta >> "%LOG%"
    goto :saltar6
)
echo.
echo ========================================
echo 6/8 6.Reportes
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=enterprise-posgourmet "%BASE_SRC%/6.Reportes" %PW_OPTS% --reporter=list --output="%BASE_REP%/6-Reportes/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/6-Reportes/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar6

REM ========== 7.Ayuda ==========
if not exist "%BASE_SRC%/7.Ayuda" (
    echo [OMITIDA] 7/8 7.Ayuda - no existe la carpeta
    echo [OMITIDA] 7/8 7.Ayuda - no existe la carpeta >> "%LOG%"
    goto :saltar7
)
echo.
echo ========================================
echo 7/8 7.Ayuda
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=enterprise-posgourmet "%BASE_SRC%/7.Ayuda" %PW_OPTS% --reporter=list --output="%BASE_REP%/7-Ayuda/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/7-Ayuda/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar7

REM ========== 8.Facturacion Electronica ==========
if not exist "%BASE_SRC%/8.Facturacion Electronica" (
    echo [OMITIDA] 8/8 8.Facturacion Electronica - no existe la carpeta
    echo [OMITIDA] 8/8 8.Facturacion Electronica - no existe la carpeta >> "%LOG%"
    goto :saltar8
)
echo.
echo ========================================
echo 8/8 8.Facturacion Electronica
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=enterprise-posgourmet "%BASE_SRC%/8.Facturacion Electronica" %PW_OPTS% --reporter=list --output="%BASE_REP%/8-Facturacion-Electronica/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/8-Facturacion-Electronica/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar8

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo PosGourmetWebPW finalizo correctamente.
    set RESULTADO=OK
) else (
    echo PosGourmetWebPW finalizo con errores en una o mas partes.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Reportes en: Reportes\Hgi360PW\PosGourmetWebPW\*\%FECHA%\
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
  echo Reportes: Reportes\Hgi360PW\PosGourmetWebPW\*\%FECHA%\
  echo Fuentes: %BASE_SRC%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
