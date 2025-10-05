import { useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { AppConfig } from '@/types';
import { DEFAULT_CUTS } from '@/data/defaultCuts';
import { migrateAppConfig } from '@/lib/configUtils';

const defaultConfig: AppConfig = {
  searchEngine: 'duckduckgo',
  background: {
    type: 'random-landscape',
  },
  shortcuts: [
    { id: '1', name: 'GitHub', url: 'https://github.com' },
    { id: '2', name: 'Gmail', url: 'https://mail.google.com' },
    { id: '3', name: 'YouTube', url: 'https://youtube.com' },
    { id: '4', name: 'Twitter', url: 'https://twitter.com' },
    { id: '5', name: 'LinkedIn', url: 'https://linkedin.com' },
    { id: '6', name: 'Reddit', url: 'https://reddit.com' },
  ],
  cuts: DEFAULT_CUTS,
  economicIndicators: {
    enabled: true,
    selectedIndicators: ['dolar', 'euro', 'uf', 'bitcoin'],
  },
  showClock: true,
  clockConfig: {
    enabled: true,
    format: 'time-with-seconds-with-date',
  },
};

export function useAppConfig() {
  const [rawConfig, setRawConfig] = useLocalStorage('startpage-config', defaultConfig);

  // Usar useMemo para migrar la configuración sin causar re-renders
  const migratedConfig = useMemo(() => {
    return migrateAppConfig(rawConfig, defaultConfig);
  }, [rawConfig]);

  const setConfig = (newConfig: AppConfig | ((prev: AppConfig) => AppConfig)) => {
    const configToSet = typeof newConfig === 'function' ? newConfig(migratedConfig) : newConfig;
    const finalConfig = migrateAppConfig(configToSet, defaultConfig);
    setRawConfig(finalConfig);
  };

  return [migratedConfig, setConfig] as const;
}
