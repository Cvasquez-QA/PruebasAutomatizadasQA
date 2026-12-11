@echo off
setlocal EnableExtensions
title Sincronizar PruebasAutomatizadasQA con GitHub
cd /d "%~dp0.."
set CODIGO=0

rem Uso: doble clic (pide el mensaje del commit) o Sincronizar-Git.bat "mensaje del commit"
for /f "delims=" %%i in ('powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'"') do set "FECHA=%%i"
set "MENSAJE=%~1"
if "%MENSAJE%"=="" set /p "MENSAJE=Mensaje del commit (Enter = automatico): "
if "%MENSAJE%"=="" set "MENSAJE=Sincronizacion automatica %FECHA%"

for /f "delims=" %%b in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "RAMA=%%b"
if "%RAMA%"=="" (
    echo No hay repositorio git en esta carpeta.
    goto :error
)
if /i not "%RAMA%"=="main" (
    echo La rama actual es %RAMA% y este archivo solo sincroniza main. Cambia a main con: git checkout main
    goto :error
)

echo.
echo [1/5] Sacando del indice lo que no debe subirse...
rem Si alguna vez se versionaron, se quitan del commit (siguen en disco). Ver .gitignore.
git rm -r --cached --ignore-unmatch --quiet node_modules 2>nul
git rm -r --cached --ignore-unmatch --quiet Reportes 2>nul
git rm -r --cached --ignore-unmatch --quiet test-results 2>nul
git rm -r --cached --ignore-unmatch --quiet playwright-report 2>nul
git rm -r --cached --ignore-unmatch --quiet _diag 2>nul
git rm -r --cached --ignore-unmatch --quiet _tmp_diag 2>nul
git rm --cached --ignore-unmatch --quiet .env 2>nul
git rm --cached --ignore-unmatch --quiet usuarios.json 2>nul
git rm --cached --ignore-unmatch --quiet credentials.json 2>nul
git rm --cached --ignore-unmatch --quiet secrets.json 2>nul

echo [2/5] Agregando cambios (respetando .gitignore)...
git add -A || goto :error

rem Cinturon de seguridad: por si algo se cuelo en el staging
git reset -q -- node_modules Reportes test-results playwright-report _diag _tmp_diag .env usuarios.json credentials.json secrets.json 2>nul
git diff --cached --name-only | findstr /I /R /C:"^node_modules/" /C:"^Reportes/" /C:"^test-results/" /C:"^_diag/" /C:"^_tmp_diag/" /C:"^\.env$" /C:"usuarios\.json$" /C:"credentials\.json$" /C:"secrets\.json$" >nul
if not errorlevel 1 (
    echo.
    echo *** BLOQUEADO: hay archivos prohibidos en el staging. No se hara commit ni push. ***
    git diff --cached --name-only | findstr /I /R /C:"^node_modules/" /C:"^Reportes/" /C:"^test-results/" /C:"^_diag/" /C:"^_tmp_diag/" /C:"^\.env$" /C:"usuarios\.json$" /C:"credentials\.json$" /C:"secrets\.json$"
    goto :error
)

echo.
echo Archivos que entraran en el commit:
git diff --cached --name-status
echo.

git diff --cached --quiet
if errorlevel 1 (
    echo [3/5] Creando commit: %MENSAJE%
    git commit -m "%MENSAJE%" || goto :error
) else if exist ".git\MERGE_HEAD" (
    echo [3/5] Cerrando el merge pendiente...
    git commit --no-edit || goto :error
) else (
    echo [3/5] No hay cambios locales para commit.
)

echo [4/5] Trayendo cambios de GitHub...
git pull --no-rebase --no-edit origin main
if errorlevel 1 (
    echo.
    echo Hubo conflictos al traer los cambios de GitHub. Resuelvelos, haz commit y vuelve a ejecutar este archivo.
    git status --short
    goto :error
)

echo [5/5] Subiendo a GitHub...
git push origin main || goto :error

echo.
echo Sincronizacion terminada.
git log --oneline -3
goto :fin

:error
echo.
echo *** La sincronizacion NO se completo. Revisa los mensajes de arriba. ***
set CODIGO=1

:fin
if "%~1"=="" pause
exit /b %CODIGO%
