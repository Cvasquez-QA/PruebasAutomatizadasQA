@echo off
REM Cierra solo el Chrome lanzado por Playwright (perfiles temporales en Temp\playwright_chromiumdev_profile-*),
REM no el Chrome normal del usuario. Tambien borra esas carpetas de perfil que quedaron huerfanas.
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Where-Object { $_.CommandLine -like '*\playwright_chromiumdev_profile-*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }; Start-Sleep -Milliseconds 500; Get-ChildItem -Path $env:TEMP -Directory -Filter 'playwright_chromiumdev_profile-*' -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue" >nul 2>&1
exit /b 0
