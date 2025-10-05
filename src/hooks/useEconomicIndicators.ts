import { useState, useEffect } from 'react';
import type { IndicadoresResponse } from '@/types/indicators';

const API_URL = 'https://mindicador.cl/api';

export function useEconomicIndicators() {
  const [indicators, setIndicators] = useState<IndicadoresResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIndicators = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Error al obtener indicadores');
        }
        const data = await response.json();
        setIndicators(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    fetchIndicators();
    // Actualizar cada 5 minutos
    const interval = setInterval(fetchIndicators, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return { indicators, loading, error };
}

