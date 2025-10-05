import { useState, useEffect } from 'react';
import type { IndicadorDetalle } from '@/types/indicatorDetail';

const API_BASE_URL = 'https://mindicador.cl/api';

export function useIndicatorDetail(codigo: string | null) {
  const [detail, setDetail] = useState<IndicadorDetalle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!codigo) {
      setDetail(null);
      return;
    }

    const fetchDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/${codigo}`);
        if (!response.ok) {
          throw new Error('Error al obtener detalle del indicador');
        }
        const data = await response.json();
        setDetail(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
        setDetail(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [codigo]);

  return { detail, loading, error };
}

