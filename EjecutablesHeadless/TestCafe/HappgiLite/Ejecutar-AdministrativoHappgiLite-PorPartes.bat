@echo off
setlocal
title TestCafe - HappgiLite Administrativo (por carpetas) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Uso: Ejecutar-AdministrativoHappgiLite-PorPartes.bat            -> corre todas las carpetas de AdministrativoLite
REM      Ejecutar-AdministrativoHappgiLite-PorPartes.bat "1.Maestros" -> corre solo esa carpeta
REM Las pruebas usan testHappgiLiteAdminConfig (test.happgi.com, empresa 8901, AutAdmin).
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set FAILED=0
set TC_OPTS=--concurrency 1 --test-execution-timeout 600000 --assertion-timeout 15000 --selector-timeout 5000 --page-load-timeout 5000 --browser-init-timeout 30000 --ajax-request-timeout 5000
set BASE_SRC=Pruebas\TestCafe\HappgiLite\AdministrativoLite
set BASE_REP=Reportes\HappgiLite\Administrativo
set LOG=%BASE_REP%\ejecucion_%FECHA%.log
if not exist "%BASE_REP%" mkdir "%BASE_REP%"

echo ======================================== > "%LOG%"
echo HappgiLite Administrativo TC - inicio %HORA_INICIO% >> "%LOG%"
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
echo HappgiLite Administrativo TC: %RESULTADO%
echo Inicio %HORA_INICIO%  Fin %HORA_FIN%
echo Reportes HTML en %BASE_REP%\^<carpeta^>\%FECHA%\
echo ========================================
endlocal
exit /b

:correr
set CARPETA=%~1
if not exist "%BASE_SRC%\%CARPETA%" (
    echo [%CARPETA%] [OMITIDA] no existe >> "%LOG%"
    exit /b
)
set DEST=%BASE_REP%\%CARPETA: =-%\%FECHA%
if not exist "%DEST%" mkdir "%DEST%"
echo.
echo ======== %CARPETA% ========
echo [%CARPETA%] >> "%LOG%"
call "%~dp0..\..\_Limpiar-Chrome-TestCafe.bat"
call node_modules\.bin\testcafe "chrome:headless --window-size=1920,1080" "%BASE_SRC:\=/%/%CARPETA%" %TC_OPTS% --reporter spec,html:%DEST:\=/%/%CARPETA: =-%_%FECHA%.html
if errorlevel 1 (set FAILED=1& echo    con fallos >> "%LOG%") else (echo    OK >> "%LOG%")
exit /b
