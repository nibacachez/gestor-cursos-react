#!/bin/bash
# Script de inicialización rápida para el Gestor de Cursos React
# Ejecutar: bash setup.sh

echo "🚀 Gestor de Cursos React - Setup"
echo "=================================="
echo ""

# Instalar dependencias si node_modules no existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
    echo "✅ Dependencias instaladas"
else
    echo "✅ Dependencias ya existen"
fi

echo ""
echo "🎯 Opciones de ejecución:"
echo ""
echo "  npm run dev       → Servidor de desarrollo (http://localhost:5173)"
echo "  npm run build     → Compilar para producción"
echo "  npm run preview   → Previsualizar build"
echo "  npm run lint      → Análisis de código"
echo ""
echo "Ejecuta uno de los comandos anteriores para continuar."
