@echo off
REM Sin EnableDelayedExpansion: borraria el "!" de los filtros de tests
setlocal
title Playwright - InconsistenciasPW (lista o puntuales) [HEADLESS]
cd /d "%~dp0..\..\.."

REM Uso: InconsistenciasPW-Lista.bat INC123                 -> corre solo esa INC (nombre o prefijo, sin .js)
REM      InconsistenciasPW-Lista.bat INC001 INC050 INC123   -> corre esas INC, una a la vez
REM      InconsistenciasPW-Lista.bat lista.txt              -> archivo con un nombre (sin .js) por linea
REM      InconsistenciasPW-Lista.bat                        -> corre todas las INC una por una (omite "* - copia.js")
REM Ojo: el nombre es filtro de Playwright; un prefijo corto como INC01 tambien toma INC010..INC019. Use el nombre completo si hace falta.
REM Cada INC deja su reporte en Reportes\InconsistenciasPW\Puntuales\<INC>\<fecha>\ y el resumen en _RESUMEN.txt.

for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_INICIO=%%i
set USUARIO=%USERNAME%
set FAILED=0
set PW_OPTS=--workers=1
set BASE_SRC=Inconsistencias/InconsistenciasPW
set BASE_REP=Reportes/InconsistenciasPW/Puntuales
set RESUMEN=%BASE_REP%/_RESUMEN_%FECHA%.txt
if not exist "%BASE_REP%" mkdir "%BASE_REP%"

echo ========================================
echo InconsistenciasPW - lista / puntuales (Playwright)
echo Fuentes: %BASE_SRC%
echo Usuario: %USUARIO%
echo Hora inicio: %HORA_INICIO%
echo Proyecto Playwright: inconsistencias
echo ========================================
echo Inicio %HORA_INICIO% - %USUARIO% >> "%RESUMEN%"

if "%~1"=="" goto :todas
if exist "%~1" goto :archivo
:args
if "%~1"=="" goto :fin
call :correr "%~n1"
shift
goto :args

:archivo
for /f "usebackq delims=" %%N in ("%~1") do call :correr "%%~nN"
goto :fin

:todas
for %%F in ("Inconsistencias\InconsistenciasPW\*.js") do (
    echo %%~nF | findstr /i "copia" >nul
    if errorlevel 1 call :correr "%%~nF"
)

:fin
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm:ss'"`) do set HORA_FIN=%%i
if %FAILED% EQU 0 (set RESULTADO=OK) else (set RESULTADO=CON ERRORES)
echo Fin %HORA_FIN% - Resultado: %RESULTADO% >> "%RESUMEN%"
echo.
echo ========================================
echo InconsistenciasPW (lista): %RESULTADO%
echo Inicio %HORA_INICIO%  Fin %HORA_FIN%
echo Resumen: %RESUMEN%
echo Reportes: Reportes\InconsistenciasPW\Puntuales\^<INC^>\%FECHA%\
echo ========================================
pause
endlocal
exit /b

:correr
set NOMBRE=%~1
if "%NOMBRE%"=="" exit /b
set DEST=%BASE_REP%/%NOMBRE: =-%/%FECHA%
if not exist "%DEST%\resultados" mkdir "%DEST%\resultados"
echo.
echo ======== %NOMBRE% ========
call "%~dp0_Limpiar-Chrome-Playwright.bat"
call node_modules\.bin\playwright test --config=EjecutablesHeadless/Playwright/playwright.headless.config.js --project=inconsistencias "%BASE_SRC%/%NOMBRE%" %PW_OPTS% --reporter=list --output="%DEST%/resultados"
if errorlevel 1 (set FAILED=1& echo FALLO %NOMBRE% >> "%RESUMEN%") else (echo OK    %NOMBRE% >> "%RESUMEN%")
if exist "Reportes\playwright" robocopy "Reportes\playwright" "%DEST%" /E /Q >nul 2>&1
exit /b
