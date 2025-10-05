# Widgets - Guía de Uso

## 🎛️ Widgets Disponibles

### ⏰ Reloj

El widget de reloj muestra la hora y fecha actual en tiempo real.

**Características:**
- Actualización automática cada segundo
- Formato de hora: 24 horas (HH:MM)
- Formato de fecha: completo en español
- Ejemplo: "sábado, 5 de octubre de 2025"

**Configuración:**
1. Abre configuración (⚙️)
2. Ve a la pestaña "Widgets"
3. Activa/Desactiva el reloj

### 💰 Indicadores Económicos

Muestra indicadores económicos chilenos en tiempo real usando la API de [mindicador.cl](https://mindicador.cl).

**Indicadores Disponibles:**

| Indicador | Descripción | Unidad |
|-----------|-------------|--------|
| 💵 Dólar | Dólar observado | Pesos chilenos |
| 💶 Euro | Euro | Pesos chilenos |
| 📊 UF | Unidad de Fomento | Pesos chilenos |
| 📈 UTM | Unidad Tributaria Mensual | Pesos chilenos |
| ₿ Bitcoin | Bitcoin | Dólares USD |
| 🔶 Cobre | Libra de Cobre | Dólares USD |
| 🏦 TPM | Tasa Política Monetaria | Porcentaje |
| 🛒 IPC | Índice de Precios al Consumidor | Porcentaje |

**Características:**
- Actualización automática cada 5 minutos
- Valores formateados según tipo de moneda
- Animación de carga (skeleton)
- Tooltips con nombres completos
- Responsive design

**Configuración:**
1. Abre configuración (⚙️)
2. Ve a la pestaña "Widgets"
3. Activa "Indicadores Económicos"
4. Selecciona los indicadores que quieres ver
5. Haz clic en los botones para agregar/quitar indicadores

**Predeterminados:**
Por defecto se muestran: Dólar, Euro, UF y Bitcoin

## 🔧 Personalización Avanzada

### Cambiar Indicadores Predeterminados

Edita `src/hooks/useAppConfig.ts`:

```typescript
economicIndicators: {
  enabled: true,
  selectedIndicators: ['dolar', 'uf', 'bitcoin'], // Tus favoritos
},
```

### Cambiar Intervalo de Actualización

Edita `src/hooks/useEconomicIndicators.ts`:

```typescript
// Actualizar cada 10 minutos en lugar de 5
const interval = setInterval(fetchIndicators, 10 * 60 * 1000);
```

### Agregar Más Indicadores

La API de mindicador.cl proporciona más indicadores. Puedes agregarlos en:

1. `src/types/indicators.ts` - Agrega el tipo
2. `src/components/SettingsDialog.tsx` - Agrega a `availableIndicators`
3. `src/components/EconomicIndicators.tsx` - Agrega icono y label

## 📱 API de Mindicador

**Endpoint:** `https://mindicador.cl/api`

**Formato de Respuesta:**
```json
{
  "version": "1.7.0",
  "autor": "mindicador.cl",
  "fecha": "2025-10-05T16:00:00.000Z",
  "dolar": {
    "codigo": "dolar",
    "nombre": "Dólar observado",
    "unidad_medida": "Pesos",
    "fecha": "2025-10-03T03:00:00.000Z",
    "valor": 961.54
  }
}
```

**Límites y Consideraciones:**
- Sin autenticación requerida
- Sin límite de requests conocido
- Actualización de datos según Banco Central de Chile
- Algunos indicadores se actualizan diariamente, otros mensualmente

## 🎨 Estilos

Los widgets usan:
- `bg-white/90` - Fondo blanco semi-transparente
- `backdrop-blur-sm` - Efecto de desenfoque
- `shadow-md` - Sombra media
- `hover:shadow-lg` - Sombra grande al hover
- Responsive con flexbox

## 🚀 Futuras Mejoras

Ideas para expandir los widgets:

- [ ] Widget de clima
- [ ] Widget de tareas (To-Do)
- [ ] Widget de notas rápidas
- [ ] Widget de calendario
- [ ] Widget de criptomonedas (múltiples)
- [ ] Widget de noticias RSS
- [ ] Gráficos históricos de indicadores
- [ ] Alertas de cambios importantes
- [ ] Exportar indicadores a CSV
- [ ] Comparación entre períodos

## 🐛 Troubleshooting

**Los indicadores no cargan:**
- Verifica tu conexión a internet
- La API de mindicador.cl puede estar temporalmente inactiva
- Revisa la consola del navegador para errores

**Los valores no se actualizan:**
- Los indicadores se actualizan cada 5 minutos automáticamente
- Recarga la página para forzar una actualización
- Algunos indicadores del Banco Central se actualizan solo en días hábiles

**El reloj está desincronizado:**
- El reloj usa la hora del sistema de tu computadora
- Verifica que tu hora del sistema esté correcta

