# 🚀 Guía Rápida - Gestor de Cursos React

## ⚡ Ejecución Rápida

### Opción 1: Desarrollo (Con Hot Reload)
```bash
npm install  # Solo la primera vez
npm run dev
```
Luego abre: **http://localhost:5173**

### Opción 2: Compilar para Producción
```bash
npm run build
npm run preview
```

## 📋 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia servidor dev con hot reload |
| `npm run build` | Compila para producción |
| `npm run preview` | Previsualiza el build de producción |
| `npm run lint` | Ejecuta análisis de código |

## ✨ Características

- ✅ Búsqueda y filtrado de cursos
- ✅ Sistema de favoritos  
- ✅ Modo oscuro/claro
- ✅ API REST integrada
- ✅ Datos persistentes en localStorage
- ✅ Sanitización XSS

## 🗂️ Estructura de Carpetas

```
src/
├── components/        # Componentes React
├── hooks/            # Custom hooks (useLocalStorage)
├── services/         # API (courseService)
├── utils/            # Funciones auxiliares (sanitize)
├── App.jsx           # Componente principal
└── main.jsx          # Punto de entrada
```

## 🐛 Problemas Comunes

**El servidor no inicia:**
- Verifica que tengas Node.js 16+ instalado
- Elimina la carpeta `node_modules` y `package-lock.json`
- Ejecuta `npm install` de nuevo

**Puerto 5173 en uso:**
- Ejecuta `npm run dev -- --port 3000` para usar otro puerto

## 📚 Más Información

Ver [README.md](./README.md) para documentación completa.
