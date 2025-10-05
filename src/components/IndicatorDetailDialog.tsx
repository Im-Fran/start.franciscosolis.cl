import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useIndicatorDetail } from '@/hooks/useIndicatorDetail';
import type { SerieValue } from '@/types/indicatorDetail';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface IndicatorDetailDialogProps {
  codigo: string | null;
  onClose: () => void;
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

export function IndicatorDetailDialog({ codigo, onClose }: IndicatorDetailDialogProps) {
  const { detail, loading, error } = useIndicatorDetail(codigo);

  const formatValue = (valor: number, unidad: string) => {
    if (unidad === 'Pesos') {
      return `$${valor.toLocaleString('es-CL', { maximumFractionDigits: 2 })}`;
    } else if (unidad === 'Porcentaje') {
      return `${valor.toFixed(2)}%`;
    } else if (unidad === 'Dólar') {
      return `$${valor.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
    }
    return valor.toLocaleString('es-CL');
  };

  const formatDate = (fecha: string) => {
    const date = new Date(fecha);
    return date.toLocaleDateString('es-CL', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const calculateChange = (current: number, previous: number) => {
    // Evitar división por cero o valores inválidos
    if (!previous || previous === 0 || !current) {
      return 0;
    }
    const change = ((current - previous) / previous) * 100;
    // Validar que el resultado sea un número finito
    return isFinite(change) ? change : 0;
  };

  const getTrendIcon = (change: number) => {
    if (change > 0.01) return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (change < -0.01) return <TrendingDown className="h-4 w-4 text-red-600" />;
    return <Minus className="h-4 w-4 text-gray-400" />;
  };

  const getTrendColor = (change: number) => {
    if (change > 0.01) return 'text-green-600';
    if (change < -0.01) return 'text-red-600';
    return 'text-gray-600';
  };

  const getPeriodLabel = () => {
    // IPC y algunos indicadores son mensuales
    if (detail?.codigo === 'ipc' || detail?.codigo === 'imacec') {
      return 'mes anterior';
    }
    return 'día anterior';
  };

  return (
    <Dialog open={!!codigo} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        {loading && (
          <div className="p-8 text-center">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Cargando detalle...</p>
          </div>
        )}

        {error && (
          <div className="p-8 text-center">
            <p className="text-red-600">Error: {error}</p>
          </div>
        )}

        {detail && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center gap-3">
                <span className="text-3xl">{indicatorIcons[detail.codigo] || '📊'}</span>
                <div>
                  <div>{detail.nombre}</div>
                  <div className="text-sm text-muted-foreground font-normal">
                    Unidad: {detail.unidad_medida}
                  </div>
                </div>
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Valor actual y cambio */}
              {detail.serie.length >= 2 && (
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-6">
                  <div className="text-sm text-muted-foreground mb-2">Valor Actual</div>
                  <div className="text-4xl font-bold mb-2">
                    {formatValue(detail.serie[0].valor, detail.unidad_medida)}
                  </div>
                  <div className="flex items-center gap-2">
                    {getTrendIcon(calculateChange(detail.serie[0].valor, detail.serie[1].valor))}
                    <span className={`text-sm font-medium ${getTrendColor(calculateChange(detail.serie[0].valor, detail.serie[1].valor))}`}>
                      {calculateChange(detail.serie[0].valor, detail.serie[1].valor) > 0 ? '+' : ''}
                      {calculateChange(detail.serie[0].valor, detail.serie[1].valor).toFixed(2)}%
                    </span>
                    <span className="text-sm text-muted-foreground">desde el {getPeriodLabel()}</span>
                  </div>
                </div>
              )}

              {/* Estadísticas rápidas */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-xs text-muted-foreground mb-1">Máximo (30 períodos)</div>
                  <div className="text-lg font-semibold">
                    {formatValue(
                      Math.max(...detail.serie.slice(0, 30).map((s: SerieValue) => s.valor)),
                      detail.unidad_medida
                    )}
                  </div>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-xs text-muted-foreground mb-1">Mínimo (30 períodos)</div>
                  <div className="text-lg font-semibold">
                    {formatValue(
                      Math.min(...detail.serie.slice(0, 30).map((s: SerieValue) => s.valor)),
                      detail.unidad_medida
                    )}
                  </div>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-xs text-muted-foreground mb-1">Promedio (30 períodos)</div>
                  <div className="text-lg font-semibold">
                    {formatValue(
                      detail.serie.slice(0, 30).reduce((sum: number, s: SerieValue) => sum + s.valor, 0) / Math.min(30, detail.serie.length),
                      detail.unidad_medida
                    )}
                  </div>
                </div>
              </div>

              {/* Gráfico simple con barras */}
              <div>
                <h3 className="font-semibold mb-3">Historial (últimos 30 registros)</h3>
                <div className="space-y-1 max-h-96 overflow-y-auto">
                  {detail.serie.slice(0, 30).map((item: SerieValue, index: number) => {
                    const maxValue = Math.max(...detail.serie.slice(0, 30).map((s: SerieValue) => s.valor));
                    const minValue = Math.min(...detail.serie.slice(0, 30).map((s: SerieValue) => s.valor));
                    const range = maxValue - minValue;
                    // Evitar división por cero para el porcentaje de la barra
                    const percentage = range > 0 ? ((item.valor - minValue) / range) * 100 : 50;
                    const changePercent = index > 0 ? calculateChange(item.valor, detail.serie[index - 1].valor) : 0;

                    return (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-24 text-muted-foreground text-xs">
                          {formatDate(item.fecha)}
                        </div>
                        <div className="flex-1 bg-muted rounded-full h-6 relative overflow-hidden">
                          <div
                            className="absolute inset-y-0 left-0 bg-primary/60 transition-all"
                            style={{ width: `${Math.max(5, percentage)}%` }}
                          />
                          <div className="absolute inset-0 flex items-center px-3 text-xs font-medium">
                            {formatValue(item.valor, detail.unidad_medida)}
                          </div>
                        </div>
                        {index > 0 && changePercent !== 0 && (
                          <div className="w-16 text-right">
                            <span className={`text-xs ${getTrendColor(changePercent)}`}>
                              {changePercent > 0 ? '+' : ''}
                              {changePercent.toFixed(2)}%
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Información adicional */}
              <div className="text-xs text-muted-foreground pt-4 border-t">
                <p>Fuente: {detail.autor}</p>
                <p>Versión API: {detail.version}</p>
                <p>Datos actualizados: {formatDate(detail.serie[0].fecha)}</p>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
