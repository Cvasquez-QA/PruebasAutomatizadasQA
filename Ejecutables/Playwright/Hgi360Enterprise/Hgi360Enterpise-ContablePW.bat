@echo off
REM Sin EnableDelayedExpansion: borraria el "!" del filtro de tests
setlocal
title Playwright - ContableWebPW (por partes)
cd /d "%~dp0..\..\.."

REM Fecha del reporte (yyyy-MM-dd)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

REM Solo test.hgi360.com: los titulos "... - Hgi360 Admin" (hgi360.com = produccion) NO se ejecutan
set PW_GREP=--grep-invert "Hgi360 Admin"
set PW_OPTS=--workers=1 %PW_GREP%

set BASE_SRC=Pruebas/PW/Hgi360EnterprisePW/ContableWebPW
set BASE_REP=Reportes/Hgi360PW/ContableWebPW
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
if not exist "%BASE_REP%\5.Utilitarios\%FECHA%" mkdir "%BASE_REP%\5.Utilitarios\%FECHA%"
if not exist "%BASE_REP%\5.Utilitarios\%FECHA%\resultados" mkdir "%BASE_REP%\5.Utilitarios\%FECHA%\resultados"
if not exist "%BASE_REP%\6.Reportes\%FECHA%" mkdir "%BASE_REP%\6.Reportes\%FECHA%"
if not exist "%BASE_REP%\6.Reportes\%FECHA%\resultados" mkdir "%BASE_REP%\6.Reportes\%FECHA%\resultados"
if not exist "%BASE_REP%\7.Ayuda\%FECHA%" mkdir "%BASE_REP%\7.Ayuda\%FECHA%"
if not exist "%BASE_REP%\7.Ayuda\%FECHA%\resultados" mkdir "%BASE_REP%\7.Ayuda\%FECHA%\resultados"
if not exist "%BASE_REP%\8.Facturacion-Electronica\%FECHA%" mkdir "%BASE_REP%\8.Facturacion-Electronica\%FECHA%"
if not exist "%BASE_REP%\8.Facturacion-Electronica\%FECHA%\resultados" mkdir "%BASE_REP%\8.Facturacion-Electronica\%FECHA%\resultados"
if not exist "%BASE_REP%\9.IA\%FECHA%" mkdir "%BASE_REP%\9.IA\%FECHA%"
if not exist "%BASE_REP%\9.IA\%FECHA%\resultados" mkdir "%BASE_REP%\9.IA\%FECHA%\resultados"
if not exist "%BASE_REP%\PruebasGenerales\%FECHA%" mkdir "%BASE_REP%\PruebasGenerales\%FECHA%"
if not exist "%BASE_REP%\PruebasGenerales\%FECHA%\resultados" mkdir "%BASE_REP%\PruebasGenerales\%FECHA%\resultados"

echo ========================================
echo ContableWebPW - ejecucion por partes (Playwright)
echo Fuentes: %BASE_SRC%
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Proyecto Playwright: enterprise-contable
echo Estrategia: una carpeta a la vez, continua si falla, workers 1
echo Timeout por prueba: 10 min (playwright.config.js), assertions 10s
echo ========================================
echo.

(
  echo ========================================
  echo ContableWebPW - ejecucion por partes (Playwright)
  echo Fuentes: %BASE_SRC%
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo Proyecto: enterprise-contable
  echo ========================================
) > "%LOG%"

call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 1.Maestros ==========
echo.
echo ========================================
echo 1/10 1.Maestros
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/1.Maestros" %PW_OPTS% --reporter=list --output="%BASE_REP%/1.Maestros/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/1.Maestros/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 2.Movimientos ==========
echo.
echo ========================================
echo 2/10 2.Movimientos
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/2.Movimientos" %PW_OPTS% --reporter=list --output="%BASE_REP%/2.Movimientos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/2.Movimientos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 3.Procesos ==========
echo.
echo ========================================
echo 3/10 3.Procesos
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/3.Procesos" %PW_OPTS% --reporter=list --output="%BASE_REP%/3.Procesos/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/3.Procesos/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 4.Herramientas ==========
echo.
echo ========================================
echo 4/10 4.Herramientas
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/4.Herramientas" %PW_OPTS% --reporter=list --output="%BASE_REP%/4.Herramientas/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/4.Herramientas/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 5.Utilitarios ==========
echo.
echo ========================================
echo 5/10 5.Utilitarios
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/5.Utilitarios" %PW_OPTS% --reporter=list --output="%BASE_REP%/5.Utilitarios/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/5.Utilitarios/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 6.Reportes ==========
echo.
echo ========================================
echo 6/10 6.Reportes
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/6.Reportes" %PW_OPTS% --reporter=list --output="%BASE_REP%/6.Reportes/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/6.Reportes/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 7.Ayuda ==========
echo.
echo ========================================
echo 7/10 7.Ayuda
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/7.Ayuda" %PW_OPTS% --reporter=list --output="%BASE_REP%/7.Ayuda/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/7.Ayuda/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 8.Facturacion Electronica ==========
echo.
echo ========================================
echo 8/10 8.Facturacion Electronica
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/8.Facturacion Electronica" %PW_OPTS% --reporter=list --output="%BASE_REP%/8.Facturacion-Electronica/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/8.Facturacion-Electronica/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== 9.IA ==========
echo.
echo ========================================
echo 9/10 9.IA
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/9.IA" %PW_OPTS% --reporter=list --output="%BASE_REP%/9.IA/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/9.IA/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

REM ========== PruebasGenerales ==========
echo.
echo ========================================
echo 10/10 PruebasGenerales
echo ========================================
call node_modules\.bin\playwright test --project=enterprise-contable "%BASE_SRC%/PruebasGenerales" %PW_OPTS% --reporter=list --output="%BASE_REP%/PruebasGenerales/%FECHA%/resultados"
if errorlevel 1 set FAILED=1
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%BASE_REP%/PruebasGenerales/%FECHA%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo ContableWebPW finalizo correctamente.
    set RESULTADO=OK
) else (
    echo ContableWebPW finalizo con errores en una o mas partes.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Reportes en: Reportes\Hgi360PW\ContableWebPW\*\%FECHA%\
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
  echo Reportes: Reportes\Hgi360PW\ContableWebPW\*\%FECHA%\
  echo Fuentes: %BASE_SRC%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
