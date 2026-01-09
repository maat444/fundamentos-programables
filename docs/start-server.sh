#!/usr/bin/env bash
# Script para iniciar un servidor local en Mac/Linux

echo ""
echo "==================================="
echo "Fundamentos de Programacion"
echo "==================================="
echo ""

# Verificar si Python está instalado
if ! command -v python3 &> /dev/null; then
    if ! command -v python &> /dev/null; then
        echo "ERROR: Python no está instalado"
        echo ""
        echo "Instala Python desde: https://www.python.org/downloads/"
        exit 1
    fi
    PYTHON_CMD="python"
else
    PYTHON_CMD="python3"
fi

echo "✓ Python detectado"
echo ""
echo "Iniciando servidor en http://localhost:8000"
echo ""
echo "Presiona CTRL+C para detener el servidor"
echo ""

sleep 2

# Abrir navegador automáticamente si es posible
if command -v open &> /dev/null; then
    open http://localhost:8000
elif command -v xdg-open &> /dev/null; then
    xdg-open http://localhost:8000
fi

$PYTHON_CMD -m http.server 8000
