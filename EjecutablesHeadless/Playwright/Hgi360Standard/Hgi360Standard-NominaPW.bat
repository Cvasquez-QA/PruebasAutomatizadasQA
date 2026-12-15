@echo off
REM Sin EnableDelayedExpansion: borraria el "!" del filtro de tests
setlocal
REM 14-dic-2026: HGI360 Standard (test.hgi360.com, empresa 8901). Generado desde el bat Enterprise; las carpetas que no existan se omiten.
title Playwright - Nomina Standard PW (por partes) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Fecha del reporte (yyyy-MM-dd)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

REM Solo test.hgi360.com: los titulos "... - Hgi360 Admin" (hgi360.com = produccion) NO se ejecutan
set PW_GREP=--grep-invert "Hgi360 Admin"
set PW_OPTS=--workers=1 %PW_GREP%

set BASE_SRC=Pruebas/PW/Hgi360StandardPW/Nomina
set BASE_REP=Reportes/Hgi360StandardPW/Nomina
set LOG=%BASE_REP%/ejecucion_%FECHA%.log

if not exist "%BASE_REP%" mkdir "%BASE_REP%"
if not exist "%BASE_REP%\1-Maestros\%FECHA%" mkdir "%BASE_REP%\1-Maestros\%FECHA%"
if not exist "%BASE_REP%\1-Maestros\%FECHA%\resultados" mkdir "%BASE_REP%\1-Maestros\%FECHA%\resultados"
if not exist "%BASE_REP%\2-Herramientas\%FECHA%" mkdir "%BASE_REP%\2-Herramientas\%FECHA%"
if not exist "%BASE_REP%\2-Herramientas\%FECHA%\resultados" mkdir "%BASE_REP%\2-Herramientas\%FECHA%\resultados"
if not exist "%BASE_REP%\2-Movimientos\%FECHA%" mkdir "%BASE_REP%\2-Movimientos\%FECHA%"
if not exist "%BASE_REP%\2-Movimientos\%FECHA%\resultados" mkdir "%BASE_REP%\2-Movimientos\%FECHA%\resultados"
if not exist "%BASE_REP%\3-Movimientos-Novedades\%FECHA%" mkdir "%BASE_REP%\3-Movimientos-Novedades\%FECHA%"
if not exist "%BASE_REP%\3-Movimientos-Novedades\%FECHA%\resultados" mkdir "%BASE_REP%\3-Movimientos-Novedades\%FECHA%\resultados"
if not exist "%BASE_REP%\3-Procesos\%FECHA%" mkdir "%BASE_REP%\3-Procesos\%FECHA%"
if not exist "%BASE_REP%\3-Procesos\%FECHA%\resultados" mkdir "%BASE_REP%\3-Procesos\%FECHA%\resultados"
if not exist "%BASE_REP%\4-Herramientas\%FECHA%" mkdir "%BASE_REP%\4-Herramientas\%FECHA%"
if not exist "%BASE_REP%\4-Herramientas\%FECHA%\resultados" mkdir "%BASE_REP%\4-Herramientas\%FECHA%\resultados"
if not exist "%BASE_REP%\4-Procesos\%FECHA%" mkdir "%BASE_REP%\4-Procesos\%FECHA%"
if not exist "%BASE_REP%\4-Procesos\%FECHA%\resultados" mkdir "%BASE_REP%\4-Procesos\%FECHA%\resultados"
if not exist "%BASE_REP%\5-Movimientos-Liquidacion\%FECHA%" mkdir "%BASE_REP%\5-Movimientos-Liquidacion\%FECHA%"
if not exist "%BASE_REP%\5-Movimientos-Liquidacion\%FECHA%\resultados" mkdir "%BASE_REP%\5-Movimientos-Liquidacion\%FECHA%\resultados"
if not exist "%BASE_REP%\5-Utilitarios\%FECHA%" mkdir "%BASE_REP%\5-Utilitarios\%FECHA%"
if not exist "%BASE_REP%\5-Utilitarios\%FECHA%\resultados" mkdir "%BASE_REP%\5-Utilitarios\%FECHA%\resultados"
if not exist "%BASE_REP%\6-NominaE\%FECHA%" mkdir "%BASE_REP%\6-NominaE\%FECHA%"
if not exist "%BASE_REP%\6-NominaE\%FECHA%\resultados" mkdir "%BASE_REP%\6-NominaE\%FECHA%\resultados"
if not exist "%BASE_REP%\6-Reportes\%FECHA%" mkdir "%BASE_REP%\6-Reportes\%FECHA%"
if not exist "%BASE_REP%\6-Reportes\%FECHA%\resultados" mkdir "%BASE_REP%\6-Reportes\%FECHA%\resultados"
if not exist "%BASE_REP%\7-Ayuda\%FECHA%" mkdir "%BASE_REP%\7-Ayuda\%FECHA%"
if not exist "%BASE_REP%\7-Ayuda\%FECHA%\resultados" mkdir "%BASE_REP%\7-Ayuda\%FECHA%\resultados"
if not exist "%BASE_REP%\7-Reportes\%FECHA%" mkdir "%BASE_REP%\7-Reportes\%FECHA%"
if not exist "%BASE_REP%\7-Reportes\%FECHA%\resultados" mkdir "%BASE_REP%\7-Reportes\%FECHA%\resultados"
if not exist "%BASE_REP%\8-Facturacion-Electronica\%FECHA%" mkdir "%BASE_REP%\8-Facturacion-Electronica\%FECHA%"
if not exist "%BASE_REP%\8-Facturacion-Electronica\%FECHA%\resultados" mkdir "%BASE_REP%\8-Facturacion-Electronica\%FECHA%\resultados"
if not exist "%BASE_REP%\8-Utilitarios\%FECHA%" mkdir "%BASE_REP%\8-Utilitarios\%FECHA%"
if not exist "%BASE_REP%\8-Utilitarios\%FECHA%\resultados" mkdir "%BASE_REP%\8-Utilitarios\%FECHA%\resultados"
if not exist "%BASE_REP%\9-IA\%FECHA%" mkdir "%BASE_REP%\9-IA\%FECHA%"
if not exist "%BASE_REP%\9-IA\%FECHA%\resultados" mkdir "%BASE_REP%\9-IA\%FECHA%\resultados"
if not exist "%BASE_REP%\PruebasGenerales\%FECHA%" mkdir "%BASE_REP%\PruebasGenerales\%FECHA%"
if not exist "%BASE_REP%\PruebasGenerales\%FECHA%\resultados" mkdir "%BASE_REP%\PruebasGenerales\%FECHA%\resultados"

echo ========================================
echo Nomina Standard PW - ejecucion por partes (Playwright)
echo Fuentes: %BASE_SRC%
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Proyecto Playwright: standard-nomina
echo Estrategia: una carpeta a la vez, continua si falla, workers 1
echo Timeout por prueba: 10 min (playwright.config.js), assertions 10s
echo ========================================
echo.

(
  echo ========================================
  echo Nomina Standard PW - ejecucion por partes (Playwright)
  echo Fuentes: %BASE_SRC%
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo Proyecto: standard-nomina
  echo ========================================
) > "%LOG%"

call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM 14-dic-2026: las carpetas que no existan (p. ej. depuradas: 2.Movimientos, 3.Procesos, 8.Facturacion Electronica, 9.IA) se omiten
REM ========== 1.Maestros ==========
if not exist "%BASE_SRC%/1.Maestros" (
    echo [OMITIDA] 1/17 1.Maestros - no existe la carpeta
    echo [OMITIDA] 1/17 1.Maestros - no existe la carpeta >> "%LOG%"
    goto :saltar1
)
echo.
echo ========================================
echo 1/17 1.Maestros
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/1.Maestros" %PW_OPTS% --reporter=list --output="%BASE_REP%/1-Maestros/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/1-Maestros/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar1

REM ========== 2.Herramientas ==========
if not exist "%BASE_SRC%/2.Herramientas" (
    echo [OMITIDA] 2/17 2.Herramientas - no existe la carpeta
    echo [OMITIDA] 2/17 2.Herramientas - no existe la carpeta >> "%LOG%"
    goto :saltar2
)
echo.
echo ========================================
echo 2/17 2.Herramientas
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/2.Herramientas" %PW_OPTS% --reporter=list --output="%BASE_REP%/2-Herramientas/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/2-Herramientas/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar2

REM ========== 2.Movimientos ==========
if not exist "%BASE_SRC%/2.Movimientos" (
    echo [OMITIDA] 3/17 2.Movimientos - no existe la carpeta
    echo [OMITIDA] 3/17 2.Movimientos - no existe la carpeta >> "%LOG%"
    goto :saltar3
)
echo.
echo ========================================
echo 3/17 2.Movimientos
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/2.Movimientos" %PW_OPTS% --reporter=list --output="%BASE_REP%/2-Movimientos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/2-Movimientos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar3

REM ========== 3.Movimientos - Novedades ==========
if not exist "%BASE_SRC%/3.Movimientos - Novedades" (
    echo [OMITIDA] 4/17 3.Movimientos - Novedades - no existe la carpeta
    echo [OMITIDA] 4/17 3.Movimientos - Novedades - no existe la carpeta >> "%LOG%"
    goto :saltar4
)
echo.
echo ========================================
echo 4/17 3.Movimientos - Novedades
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/3.Movimientos - Novedades" %PW_OPTS% --reporter=list --output="%BASE_REP%/3-Movimientos-Novedades/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/3-Movimientos-Novedades/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar4

REM ========== 3.Procesos ==========
if not exist "%BASE_SRC%/3.Procesos" (
    echo [OMITIDA] 5/17 3.Procesos - no existe la carpeta
    echo [OMITIDA] 5/17 3.Procesos - no existe la carpeta >> "%LOG%"
    goto :saltar5
)
echo.
echo ========================================
echo 5/17 3.Procesos
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/3.Procesos" %PW_OPTS% --reporter=list --output="%BASE_REP%/3-Procesos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/3-Procesos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar5

REM ========== 4.Herramientas ==========
if not exist "%BASE_SRC%/4.Herramientas" (
    echo [OMITIDA] 6/17 4.Herramientas - no existe la carpeta
    echo [OMITIDA] 6/17 4.Herramientas - no existe la carpeta >> "%LOG%"
    goto :saltar6
)
echo.
echo ========================================
echo 6/17 4.Herramientas
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/4.Herramientas" %PW_OPTS% --reporter=list --output="%BASE_REP%/4-Herramientas/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/4-Herramientas/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar6

REM ========== 4.Procesos ==========
if not exist "%BASE_SRC%/4.Procesos" (
    echo [OMITIDA] 7/17 4.Procesos - no existe la carpeta
    echo [OMITIDA] 7/17 4.Procesos - no existe la carpeta >> "%LOG%"
    goto :saltar7
)
echo.
echo ========================================
echo 7/17 4.Procesos
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/4.Procesos" %PW_OPTS% --reporter=list --output="%BASE_REP%/4-Procesos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/4-Procesos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar7

REM ========== 5.Movimientos - Liquidacion ==========
if not exist "%BASE_SRC%/5.Movimientos - Liquidacion" (
    echo [OMITIDA] 8/17 5.Movimientos - Liquidacion - no existe la carpeta
    echo [OMITIDA] 8/17 5.Movimientos - Liquidacion - no existe la carpeta >> "%LOG%"
    goto :saltar8
)
echo.
echo ========================================
echo 8/17 5.Movimientos - Liquidacion
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/5.Movimientos - Liquidacion" %PW_OPTS% --reporter=list --output="%BASE_REP%/5-Movimientos-Liquidacion/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/5-Movimientos-Liquidacion/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar8

REM ========== 5.Utilitarios ==========
if not exist "%BASE_SRC%/5.Utilitarios" (
    echo [OMITIDA] 9/17 5.Utilitarios - no existe la carpeta
    echo [OMITIDA] 9/17 5.Utilitarios - no existe la carpeta >> "%LOG%"
    goto :saltar9
)
echo.
echo ========================================
echo 9/17 5.Utilitarios
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/5.Utilitarios" %PW_OPTS% --reporter=list --output="%BASE_REP%/5-Utilitarios/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/5-Utilitarios/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar9

REM ========== 6.NominaE ==========
if not exist "%BASE_SRC%/6.NominaE" (
    echo [OMITIDA] 10/17 6.NominaE - no existe la carpeta
    echo [OMITIDA] 10/17 6.NominaE - no existe la carpeta >> "%LOG%"
    goto :saltar10
)
echo.
echo ========================================
echo 10/17 6.NominaE
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/6.NominaE" %PW_OPTS% --reporter=list --output="%BASE_REP%/6-NominaE/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/6-NominaE/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar10

REM ========== 6.Reportes ==========
if not exist "%BASE_SRC%/6.Reportes" (
    echo [OMITIDA] 11/17 6.Reportes - no existe la carpeta
    echo [OMITIDA] 11/17 6.Reportes - no existe la carpeta >> "%LOG%"
    goto :saltar11
)
echo.
echo ========================================
echo 11/17 6.Reportes
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/6.Reportes" %PW_OPTS% --reporter=list --output="%BASE_REP%/6-Reportes/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/6-Reportes/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar11

REM ========== 7.Ayuda ==========
if not exist "%BASE_SRC%/7.Ayuda" (
    echo [OMITIDA] 12/17 7.Ayuda - no existe la carpeta
    echo [OMITIDA] 12/17 7.Ayuda - no existe la carpeta >> "%LOG%"
    goto :saltar12
)
echo.
echo ========================================
echo 12/17 7.Ayuda
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/7.Ayuda" %PW_OPTS% --reporter=list --output="%BASE_REP%/7-Ayuda/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/7-Ayuda/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar12

REM ========== 7.Reportes ==========
if not exist "%BASE_SRC%/7.Reportes" (
    echo [OMITIDA] 13/17 7.Reportes - no existe la carpeta
    echo [OMITIDA] 13/17 7.Reportes - no existe la carpeta >> "%LOG%"
    goto :saltar13
)
echo.
echo ========================================
echo 13/17 7.Reportes
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/7.Reportes" %PW_OPTS% --reporter=list --output="%BASE_REP%/7-Reportes/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/7-Reportes/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar13

REM ========== 8.Facturacion Electronica ==========
if not exist "%BASE_SRC%/8.Facturacion Electronica" (
    echo [OMITIDA] 14/17 8.Facturacion Electronica - no existe la carpeta
    echo [OMITIDA] 14/17 8.Facturacion Electronica - no existe la carpeta >> "%LOG%"
    goto :saltar14
)
echo.
echo ========================================
echo 14/17 8.Facturacion Electronica
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/8.Facturacion Electronica" %PW_OPTS% --reporter=list --output="%BASE_REP%/8-Facturacion-Electronica/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/8-Facturacion-Electronica/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar14

REM ========== 8.Utilitarios ==========
if not exist "%BASE_SRC%/8.Utilitarios" (
    echo [OMITIDA] 15/17 8.Utilitarios - no existe la carpeta
    echo [OMITIDA] 15/17 8.Utilitarios - no existe la carpeta >> "%LOG%"
    goto :saltar15
)
echo.
echo ========================================
echo 15/17 8.Utilitarios
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/8.Utilitarios" %PW_OPTS% --reporter=list --output="%BASE_REP%/8-Utilitarios/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/8-Utilitarios/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar15

REM ========== 9.IA ==========
if not exist "%BASE_SRC%/9.IA" (
    echo [OMITIDA] 16/17 9.IA - no existe la carpeta
    echo [OMITIDA] 16/17 9.IA - no existe la carpeta >> "%LOG%"
    goto :saltar16
)
echo.
echo ========================================
echo 16/17 9.IA
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/9.IA" %PW_OPTS% --reporter=list --output="%BASE_REP%/9-IA/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/9-IA/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
:saltar16

REM ========== PruebasGenerales ==========
if not exist "%BASE_SRC%/PruebasGenerales" (
    echo [OMITIDA] 17/17 PruebasGenerales - no existe la carpeta
    echo [OMITIDA] 17/17 PruebasGenerales - no existe la carpeta >> "%LOG%"
    goto :saltar17
)
echo.
echo ========================================
echo 17/17 PruebasGenerales
echo ========================================
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=standard-nomina "%BASE_SRC%/PruebasGenerales" %PW_OPTS% --reporter=list --output="%BASE_REP%/PruebasGenerales/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/PruebasGenerales/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo Nomina Standard PW finalizo correctamente.
    set RESULTADO=OK
) else (
    echo Nomina Standard PW finalizo con errores en una o mas partes.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Reportes en: Reportes\Hgi360StandardPW\Nomina\*\%FECHA%\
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
  echo Reportes: Reportes\Hgi360StandardPW\Nomina\*\%FECHA%\
  echo Fuentes: %BASE_SRC%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
:saltar17

