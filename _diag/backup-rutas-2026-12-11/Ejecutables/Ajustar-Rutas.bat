@echo off
title Ajustar rutas de las pruebas (Hgi360Enterprise / Hgi360Legacy / Hgi360Standard)
cd /d "%~dp0.."
node Ejecutables\scripts\ajustar-rutas.js %*
pause
