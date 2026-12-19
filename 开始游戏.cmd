@echo off
setlocal
where node.exe >nul 2>&1
if errorlevel 1 goto offline
node.exe "%~dp0launcher.cjs"
if not errorlevel 1 exit /b 0
:offline
start "" "%~dp0index.html"
