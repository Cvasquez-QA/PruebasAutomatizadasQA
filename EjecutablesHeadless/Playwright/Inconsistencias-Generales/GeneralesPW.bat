@echo off
REM Sin EnableDelayedExpansion: borraria el "!" de los filtros de tests
setlocal
title Playwright - GeneralesPW (una prueba a la vez) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Uso: GeneralesPW.bat          -> corre todas las pruebas de Pruebas\PW\GeneralesPW, una a la vez (continua si falla)
REM      GeneralesPW.bat PW003    -> corre solo esa prueba (nombre o prefijo, sin .js)
REM Proyecto Playwright: generales (playwright.config.js raiz). Las pruebas usan test.hgi360.com.

REM Fecha del reporte (yyyy-MM-dd)
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0

set PW_OPTS=--workers=1
set BASE_SRC=Pruebas/PW/GeneralesPW
set BASE_REP=Reportes/GeneralesPW
set LOG=%BASE_REP%/ejecucion_%FECHA%.log
if not exist "%BASE_REP%" mkdir "%BASE_REP%"

echo ========================================
echo GeneralesPW - ejecucion por pruebas (Playwright)
echo Fuentes: %BASE_SRC%
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Fecha reportes: %FECHA%
echo Proyecto Playwright: generales
echo Estrategia: una prueba a la vez, continua si falla, workers 1
echo Timeout por prueba: 10 min (playwright.config.js), assertions 10s
echo ========================================
echo.

(
  echo ========================================
  echo GeneralesPW - ejecucion por pruebas (Playwright)
  echo Fuentes: %BASE_SRC%
  echo Usuario: %USUARIO%
  echo Hora inicio: %HORA_INICIO%
  echo Fecha reportes: %FECHA%
  echo Proyecto: generales
  echo ========================================
) > "%LOG%"

call "%~dp0_Limpiar-Chrome-Playwright.bat"

if not "%~1"=="" (
    call :correr "%~n1"
) else (
    for %%F in ("Pruebas\PW\GeneralesPW\*.js") do call :correr "%%~nF"
)

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i

echo.
echo ========================================
if %FAILED% EQU 0 (
    echo GeneralesPW finalizo correctamente.
    set RESULTADO=OK
) else (
    echo GeneralesPW finalizo con errores en una o mas pruebas.
    set RESULTADO=CON ERRORES
)
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Hora fin: %HORA_FIN%
echo Reportes en: Reportes\GeneralesPW\^<prueba^>\%FECHA%\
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
  echo Reportes: Reportes\GeneralesPW\^<prueba^>\%FECHA%\
  echo Fuentes: %BASE_SRC%\
  echo ========================================
) >> "%LOG%"

pause
endlocal
exit /b

:correr
set NOMBRE=%~1
set DEST=%BASE_REP%/%NOMBRE%/%FECHA%
if not exist "%DEST%\resultados" mkdir "%DEST%\resultados"
echo.
echo ========================================
echo %NOMBRE%
echo ========================================
echo [%NOMBRE%] >> "%LOG%"
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=generales "%BASE_SRC%/%NOMBRE%" %PW_OPTS% --reporter=list --output="%DEST%/resultados"
if errorlevel 1 (set FAILED=1& echo    con fallos >> "%LOG%") else (echo    OK >> "%LOG%")
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%DEST%" /E /Q >nul 2>&1
call "%~dp0_Limpiar-Chrome-Playwright.bat"
exit /b
