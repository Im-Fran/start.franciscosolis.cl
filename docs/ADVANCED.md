# Configuración Avanzada

## Agregar Nuevos Motores de Búsqueda

Edita `src/components/SearchBar.tsx` y agrega tu motor de búsqueda:

```typescript
const searchEngineUrls: Record<SearchEngine, string> = {
  // ...existing engines
  custom: 'https://tumotor.com/search?q={query}',
};
```

También actualiza el tipo en `src/types/index.ts`:

```typescript
export type SearchEngine = 'google' | 'duckduckgo' | 'bing' | 'yahoo' | 'chatgpt' | 'custom';
```

## Crear Comandos Personalizados Avanzados

Los comandos pueden usar cualquier parámetro en la URL:

```typescript
{
  command: 'npm',
  url: 'https://www.npmjs.com/search?q={query}',
  description: 'Search NPM packages'
}
```

## Integrar APIs para Fondos

Para usar una API de fondos diferente, edita `src/components/BackgroundManager.tsx`:

```typescript
const LANDSCAPE_API = 'https://tu-api.com/random-image';
```

## Slideshow de Imágenes

Para configurar un slideshow con múltiples imágenes:

1. Ve a Configuración → Fondo
2. Selecciona "Slideshow"
3. En el código, agrega las URLs:

```typescript
{
  type: 'custom-images-slideshow',
  customImages: [
    'https://example.com/image1.jpg',
    'https://example.com/image2.jpg',
    'https://example.com/image3.jpg',
  ],
  slideshowInterval: 30 // segundos
}
```

## Temas Personalizados

Modifica las variables CSS en `src/index.css` para crear temas personalizados:

```css
:root {
  --primary: oklch(0.5 0.2 250); /* Color primario personalizado */
  --background: oklch(1 0 0);
}

.dark {
  --background: oklch(0.1 0 0);
}
```

## Teclas de Acceso Rápido

Puedes agregar teclas de acceso rápido editando `src/pages/home/home.tsx`:

```typescript
useEffect(() => {
  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.ctrlKey && e.key === 'k') {
      setSettingsOpen(true);
    }
  };
  
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, []);
```

## Exportar/Importar Configuración

Para exportar tu configuración:

```javascript
const config = localStorage.getItem('startpage-config');
console.log(config);
```

Para importar:

```javascript
const config = { /* tu configuración */ };
localStorage.setItem('startpage-config', JSON.stringify(config));
```

