import { useState } from 'react';
import { useEconomicIndicators } from '@/hooks/useEconomicIndicators';
import type { Indicador } from '@/types/indicators';
import { IndicatorDetailDialog } from './IndicatorDetailDialog';

interface EconomicIndicatorsProps {
  selectedIndicators: string[];
}

const indicatorIcons: Record<string, string> = {
  dolar: '💵',
  euro: '💶',
  uf: '📊',
  utm: '📈',
  bitcoin: '₿',
  libra_cobre: '🔶',
  tpm: '🏦',
  ipc: '🛒',
};

const indicatorLabels: Record<string, string> = {
  dolar: 'Dólar',
  euro: 'Euro',
  uf: 'UF',
  utm: 'UTM',
  bitcoin: 'Bitcoin',
  libra_cobre: 'Cobre',
  tpm: 'TPM',
  ipc: 'IPC',
};

export function EconomicIndicators({ selectedIndicators }: EconomicIndicatorsProps) {
  const { indicators, loading, error } = useEconomicIndicators();
  const [selectedIndicatorCode, setSelectedIndicatorCode] = useState<string | null>(null);

  if (!selectedIndicators.length) return null;

  if (loading) {
    return (
      <div className="flex gap-3 flex-wrap justify-center">
        {selectedIndicators.map((key) => (
          <div
            key={key}
            className="bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2 min-w-[120px] animate-pulse"
          >
            <div className="h-4 bg-gray-200 rounded w-16 mb-1"></div>
            <div className="h-6 bg-gray-200 rounded w-20"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error || !indicators) {
    return null;
  }

  const formatValue = (indicador: Indicador) => {
    if (indicador.unidad_medida === 'Pesos') {
      return `$${indicador.valor.toLocaleString('es-CL', { maximumFractionDigits: 2 })}`;
    } else if (indicador.unidad_medida === 'Porcentaje') {
      return `${indicador.valor.toFixed(2)}%`;
    } else if (indicador.unidad_medida === 'Dólar') {
      return `$${indicador.valor.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
    }
    return indicador.valor.toLocaleString('es-CL');
  };

  return (
    <>
      <div className="flex gap-3 flex-wrap justify-center">
        {selectedIndicators.map((key) => {
          const indicador = indicators[key as keyof typeof indicators] as Indicador | undefined;

          if (!indicador || typeof indicador !== 'object' || !('valor' in indicador)) {
            return null;
          }

          return (
            <button
              key={key}
              onClick={() => setSelectedIndicatorCode(key)}
              className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-md hover:shadow-xl transition-all min-w-[120px] hover:scale-105 cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{indicatorIcons[key] || '📊'}</span>
                <span className="text-xs font-medium text-gray-600">
                  {indicatorLabels[key] || indicador.nombre}
                </span>
              </div>
              <div className="text-lg font-bold text-gray-900">
                {formatValue(indicador)}
              </div>
            </button>
          );
        })}
      </div>

      <IndicatorDetailDialog
        codigo={selectedIndicatorCode}
        onClose={() => setSelectedIndicatorCode(null)}
      />
    </>
  );
}
