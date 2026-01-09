@echo off
REM Script para iniciar un servidor local en Windows

echo.
echo ===================================
echo Fundamentos de Programacion
echo ===================================
echo.
echo Iniciando servidor local...
echo.

REM Verificar si Python está instalado
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python no está instalado o no está en el PATH
    echo.
    echo Descarga Python desde: https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)

echo ✓ Python detectado
echo.
echo Abriendo servidor en http://localhost:8000
echo.
echo Presiona CTRL+C para detener el servidor
echo.

timeout /t 2 /nobreak
start http://localhost:8000

python -m http.server 8000

pause
