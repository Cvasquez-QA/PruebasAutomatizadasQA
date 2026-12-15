@echo off
REM Sin EnableDelayedExpansion: borraria el "!" de los filtros de tests
setlocal
title Playwright - HappgiLite Administrativo (por carpetas) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Uso: HappgiLite-AdministrativoPW.bat            -> corre todas las carpetas de AdministrativoLite
REM      HappgiLite-AdministrativoPW.bat "1.Maestros" -> corre solo esa carpeta
REM Las pruebas usan testHappgiLiteAdminConfig (test.happgi.com, empresa 8901, AutAdmin).
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set FAILED=0
set PW_CONFIG=EjecutablesHeadless/Playwright/playwright.happgi.headless.config.js
set PW_OPTS=--config=%PW_CONFIG% --project=happgilite-administrativo --workers=1
set BASE_SRC=Pruebas\PW\HappgiLitePW\AdministrativoLite
set BASE_REP=Reportes\HappgiLitePW\Administrativo
set LOG=%BASE_REP%\ejecucion_%FECHA%.log
if not exist "%BASE_REP%" mkdir "%BASE_REP%"

echo ======================================== > "%LOG%"
echo HappgiLite Administrativo PW - inicio %HORA_INICIO% >> "%LOG%"
echo ======================================== >> "%LOG%"

if not "%~1"=="" (
    call :correr "%~1"
) else (
    for /d %%D in ("%BASE_SRC%\*") do call :correr "%%~nxD"
)

for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i
if %FAILED% EQU 0 (set RESULTADO=OK) else (set RESULTADO=CON ERRORES)
echo Resultado: %RESULTADO%  Fin: %HORA_FIN% >> "%LOG%"
echo.
echo ========================================
echo HappgiLite Administrativo PW: %RESULTADO%
echo Inicio %HORA_INICIO%  Fin %HORA_FIN%
echo Reportes y resultados.json en %BASE_REP%\^<carpeta^>\%FECHA%\
echo ========================================
endlocal
exit /b

:correr
set CARPETA=%~1
set DEST=%BASE_REP%\%CARPETA: =-%\%FECHA%
if not exist "%DEST%\resultados" mkdir "%DEST%\resultados"
echo.
echo ======== %CARPETA% ========
echo [%CARPETA%] >> "%LOG%"
call "%~dp0_Limpiar-Chrome-Playwright.bat"
set PLAYWRIGHT_JSON_OUTPUT_NAME=%DEST%\resultados.json
call node_modules\.bin\playwright test "%BASE_SRC:\=/%/%CARPETA%" %PW_OPTS% --reporter=list,json --output="%DEST%\resultados"
if errorlevel 1 (set FAILED=1& echo    con fallos >> "%LOG%") else (echo    OK >> "%LOG%")
exit /b
