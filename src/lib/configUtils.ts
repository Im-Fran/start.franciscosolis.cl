import type { AppConfig } from '@/types';

/**
 * Fusiona de manera profunda dos objetos, dando prioridad a los valores de 'source'
 * pero manteniendo la estructura completa de 'target'
 */
function deepMerge<T>(target: T, source: Partial<T>): T {
  const result = { ...target };

  for (const key in source) {
    const sourceValue = source[key];
    const targetValue = target[key];

    if (sourceValue !== undefined && sourceValue !== null) {
      if (
        typeof sourceValue === 'object' &&
        !Array.isArray(sourceValue) &&
        typeof targetValue === 'object' &&
        !Array.isArray(targetValue) &&
        targetValue !== null
      ) {
        // Fusión recursiva para objetos anidados
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        (result as Record<string, unknown>)[key] = deepMerge(targetValue, sourceValue as Record<string, unknown>);
      } else {
        // Usar el valor de source directamente
        (result as Record<string, unknown>)[key] = sourceValue;
      }
    }
  }

  return result;
}

/**
 * Migra y valida la configuración de la aplicación
 */
export function migrateAppConfig(stored: unknown, defaults: AppConfig): AppConfig {
  // Si no hay configuración guardada, usar defaults
  if (!stored || typeof stored !== 'object') {
    return { ...defaults };
  }

  // Fusionar configuración guardada con defaults
  const merged = deepMerge(defaults, stored as Partial<AppConfig>);

  // Validaciones y migraciones específicas
  const storedObj = stored as Record<string, unknown>;

  // Migración: Si no existe clockConfig pero existe showClock, crear clockConfig
  if (!storedObj.clockConfig && typeof storedObj.showClock === 'boolean') {
    merged.clockConfig = {
      enabled: storedObj.showClock,
      format: 'time-with-seconds-with-date',
    };
  }

  // Sincronizar showClock con clockConfig.enabled
  if (merged.clockConfig) {
    merged.showClock = merged.clockConfig.enabled;
  }

  // Validar arrays críticos
  if (!Array.isArray(merged.shortcuts)) {
    merged.shortcuts = [...defaults.shortcuts];
  }

  if (!Array.isArray(merged.cuts)) {
    merged.cuts = [...defaults.cuts];
  }

  // Validar economicIndicators
  if (!merged.economicIndicators || typeof merged.economicIndicators !== 'object') {
    merged.economicIndicators = { ...defaults.economicIndicators };
  } else {
    if (!Array.isArray(merged.economicIndicators.selectedIndicators)) {
      merged.economicIndicators.selectedIndicators = [...defaults.economicIndicators.selectedIndicators];
    }
    // La verificación de enabled ya no es necesaria porque deepMerge se encarga
  }

  // Validar background
  if (!merged.background || typeof merged.background !== 'object') {
    merged.background = { ...defaults.background };
  }

  // Validar searchEngine
  const validEngines = ['google', 'duckduckgo', 'bing', 'yahoo', 'chatgpt'];
  if (!validEngines.includes(merged.searchEngine)) {
    merged.searchEngine = defaults.searchEngine;
  }

  return merged;
}
