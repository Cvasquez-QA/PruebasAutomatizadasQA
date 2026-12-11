@echo off
title Ajustar rutas de las pruebas (Pruebas\PW / Pruebas\TestCafe / Inconsistencias)
cd /d "%~dp0.."
node Ejecutables\scripts\ajustar-rutas.js %*
pause
