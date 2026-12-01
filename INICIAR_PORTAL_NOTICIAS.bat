@echo off
chcp 65001 > nul
title AURUM NEWS - Portal de Noticias Gold Editorial
cd /d "%~dp0"

echo ============================================================================
echo   AURUM NEWS - The Gold Standard in Global Journalism
echo   Iniciando servidor local en http://localhost:3000
echo ============================================================================
echo.

where node > nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js no esta instalado o no se encuentra en el PATH.
    echo Descarga Node.js LTS desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [INFO] Instalando dependencias por primera vez...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Fallo la instalacion de dependencias con npm install.
        pause
        exit /b 1
    )
)

if not exist ".env" (
    if exist ".env.example" (
        copy ".env.example" ".env" > nul
        echo [INFO] Se creo .env a partir de .env.example en Modo Demostracion.
    )
)

echo [INFO] Abriendo http://localhost:3000 en el navegador...
start "" "http://localhost:3000"

echo [INFO] Ejecutando node server.js (Presiona Ctrl+C para detener el servidor)
echo.
node server.js
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] El servidor se detuvo con errores. Revisa el mensaje superior.
    pause
)
