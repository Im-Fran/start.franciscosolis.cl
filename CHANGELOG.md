# Changelog

## [1.2.0] - 2025-10-05

### Nuevas Características
- ⏰ **Reloj en Tiempo Real**: Muestra la hora y fecha actual actualizándose cada segundo
- 💰 **Indicadores Económicos Chilenos**: Integración con API de mindicador.cl
  - Dólar, Euro, UF, UTM, Bitcoin, Cobre, TPM, IPC
  - Actualización automática cada 5 minutos
  - Selección personalizable de indicadores a mostrar
  - Formato de valores según tipo de moneda
- 🎛️ **Nueva Pestaña de Widgets**: Control de visualización de reloj e indicadores
- 📊 **Skeleton Loading**: Estados de carga con animaciones para indicadores

### Mejoras
- Configuración persistente para widgets
- Interfaz mejorada con más opciones de personalización

## [1.1.0] - 2025-10-05

### Nuevas Características
- 🦆 **DuckDuckGo Bangs**: Soporte completo para más de 13,000 bangs con prefijo `!`
  - Acceso directo a miles de sitios web
  - Ejemplos: `!g`, `!yt`, `!w`, `!gh`, `!a`, `!so`, etc.
  - Ver todos en [duckduckgo.com/bangs](https://duckduckgo.com/bangs)
- Actualizado el placeholder de búsqueda para incluir bangs
- Documentación extendida sobre bangs en el diálogo de ayuda

### Mejoras
- Mejor documentación de comandos disponibles
- Lista de bangs populares en el código fuente

## [1.0.0] - 2025-10-05

### Características Iniciales

#### 🔍 Búsqueda
- Motor de búsqueda personalizable (Google, DuckDuckGo, Bing, Yahoo, ChatGPT)
- Sistema de comandos rápidos con prefijo `?`
- 10 comandos predefinidos (YouTube, GitHub, Reddit, Wikipedia, Twitter, Maps, NPM, MDN, StackOverflow, Translate)

#### 🎨 Fondos
- Imágenes aleatorias de paisajes (Unsplash)
- Selector de color estático
- Soporte para imágenes personalizadas
- Gradientes generados por IA

#### ⚡ Atajos
- Grid responsive de atajos rápidos
- Personalización completa (nombre, URL, icono)
- 6 atajos predefinidos

#### 🛠️ Interfaz
- Reloj en tiempo real con fecha
- Modal de configuración con pestañas
- Diálogo de ayuda integrado
- Atajos de teclado (Ctrl+K para configuración, Esc para cerrar)
- Diseño responsive y moderno

#### 💾 Persistencia
- LocalStorage para guardar configuración
- Sin pérdida de datos al recargar

#### 🚀 Tecnología
- React 19 + TypeScript
- Vite para desarrollo ultrarrápido
- TailwindCSS 4 para estilos
- Bun como runtime
- ShadCN UI para componentes
- Soporte PWA básico
