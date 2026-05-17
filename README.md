# Gestor de Cursos React

Aplicación SPA (Single Page Application) para gestionar cursos con React, Vite, localStorage y buenas prácticas de seguridad.

## Características

✨ **Funcionalidades principales:**
- 📚 Listado dinámico de cursos desde API (JSONPlaceholder)
- 🔍 Búsqueda y filtrado de cursos por docente
- ⭐ Sistema de favoritos con persistencia en localStorage
- 🌙 Modo oscuro/claro con almacenamiento de preferencia
- 🔒 Sanitización de contenido HTML para prevenir XSS
- ⚡ Componentes React optimizados con hooks personalizados
- 📱 Diseño responsive y accesible

## Instalación y Ejecución

### Requisitos
- Node.js 16+ 
- npm 8+

### Pasos

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en: `http://localhost:5173`

3. **Compilar para producción:**
   ```bash
   npm run build
   ```
   Los archivos compilados estarán en la carpeta `dist/`

4. **Previsualizar build de producción:**
   ```bash
   npm run preview
   ```

5. **Ejecutar linter:**
   ```bash
   npm run lint
   ```

## Estructura del Proyecto

```
src/
├── components/        # Componentes React reutilizables
│   ├── Header.jsx     # Encabezado de la aplicación
│   ├── CourseList.jsx # Lista de cursos
│   ├── CourseCard.jsx # Tarjeta individual de curso
│   ├── TeacherFilter.jsx # Filtro de cursos por docente
│   └── SearchBar.jsx  # Barra de búsqueda
├── hooks/             # Custom hooks
│   └── useLocalStorage.js  # Hook para localStorage
├── services/          # Servicios y APIs
│   └── courseService.js    # Integración con API de cursos
├── utils/             # Utilidades
│   └── sanitize.js    # Funciones de sanitización XSS
├── App.jsx            # Componente principal
├── main.jsx           # Punto de entrada
├── App.css            # Estilos de la aplicación
└── index.css          # Estilos globales
```

## Tecnologías Utilizadas

- **React 19.2** - Librería de UI
- **Vite 6** - Bundler y dev server
- **Axios** - Cliente HTTP
- **CSS3** - Estilos responsive
- **ESLint** - Linting de código

## Desafíos Implementados

- **Desafío 1:** Filtro por docente con componente `TeacherFilter`
- **Desafío 2:** Contador de favoritos agrupados por docente con `useMemo`
- **Desafío 3:** Modo oscuro persistente con `useLocalStorage`

## Buenas Prácticas Implementadas

✅ **Seguridad:**
- Sanitización de contenido HTML para prevenir ataques XSS
- Validación de tipos de datos
- Manejo seguro de localStorage

✅ **Performance:**
- Optimización con `useMemo` para evitar re-renders innecesarios
- Lazy loading de datos
- Code splitting automático con Vite

✅ **Mantenibilidad:**
- Componentes pequeños y reutilizables
- Separación de concerns (servicios, hooks, utilidades)
- Código limpio y bien documentado

## Notas de Desarrollo

- Los cursos se obtienen de JSONPlaceholder (API pública de prueba)
- Los favoritos se persisten en localStorage del navegador
- El tema oscuro se persiste en las preferencias del usuario
- No se almacenan datos sensibles en localStorage

## Análisis de Calidad

El proyecto incluye el archivo `sonar-project.properties` para integrar con SonarQube y realizar análisis de calidad de código. Se puede ejecutar SonarQube usando Docker Compose y luego lanzar el escaneo con la herramienta oficial:

1. Levantar los servicios de SonarQube:

```bash
docker compose up -d
```

2. Ejecutar el escaneo desde el proyecto:

```bash
npx @sonar/scan
```

Esto permite analizar métricas, vulnerabilidades y duplicaciones en el código.
