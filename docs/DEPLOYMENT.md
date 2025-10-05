# Deployment Guide

## 🚀 Despliegue en Vercel

1. Instala Vercel CLI:
```bash
bun install -g vercel
```

2. Despliega:
```bash
vercel
```

3. Para producción:
```bash
vercel --prod
```

## 🔥 Despliegue en Netlify

1. Build el proyecto:
```bash
bun run build
```

2. Instala Netlify CLI:
```bash
bun install -g netlify-cli
```

3. Despliega:
```bash
netlify deploy --prod --dir=dist
```

## 📦 Despliegue en GitHub Pages

1. Agrega a `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/start.franciscosolis.cl/',
  // ...resto de config
})
```

2. Build:
```bash
bun run build
```

3. Despliega a gh-pages:
```bash
bun install -g gh-pages
gh-pages -d dist
```

## 🐳 Docker

1. Crea `Dockerfile`:
```dockerfile
FROM oven/bun:1 as builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install
COPY . .
RUN bun run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

2. Build y run:
```bash
docker build -t start-page .
docker run -p 80:80 start-page
```

## ☁️ Despliegue en Cloudflare Pages

1. Conecta tu repositorio en Cloudflare Pages
2. Configura:
   - Build command: `bun run build`
   - Build output: `dist`
   - Node version: 18+

## 🌐 Variables de Entorno

Si necesitas configurar variables de entorno, crea `.env`:

```env
VITE_API_KEY=tu_api_key
VITE_CUSTOM_DOMAIN=https://tudominio.com
```

## 📊 Monitoreo

Recomendaciones para monitoreo:
- Google Analytics
- Plausible Analytics
- Umami Analytics (self-hosted)

## 🔒 HTTPS

Todos los proveedores mencionados proveen HTTPS automáticamente.

## 🔄 CI/CD

Ejemplo de GitHub Actions (`.github/workflows/deploy.yml`):

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```
import * as React from "react"
import { cn } from "@/lib/utils"

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    />
  )
)
Label.displayName = "Label"

export { Label }

