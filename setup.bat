@echo off
REM Script de inicializacion rapida para Gestor de Cursos React
REM Ejecutar: setup.bat

echo.
echo ========================================
echo    GESTOR DE CURSOS REACT - SETUP
echo ========================================
echo.

REM Verificar si node_modules existe
if not exist "node_modules" (
    echo [*] Instalando dependencias...
    call npm install
    if %errorlevel% neq 0 (
        echo [X] Error en npm install
        pause
        exit /b 1
    )
    echo [+] Dependencias instaladas
) else (
    echo [+] Dependencias ya existen
)

echo.
echo [*] Opciones de ejecucion:
echo.
echo    npm run dev       ^> Servidor de desarrollo (http://localhost:5173^)
echo    npm run build     ^> Compilar para produccion
echo    npm run preview   ^> Previsualizar build
echo    npm run lint      ^> Analisis de codigo
echo.
echo Ejecuta uno de los comandos anteriores para continuar.
echo.
pause
