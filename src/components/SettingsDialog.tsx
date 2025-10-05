import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { AppConfig, SearchEngine, BackgroundType, Shortcut, Cut } from '@/types';
import { Plus, Trash2 } from 'lucide-react';
import { getFavicon } from '@/lib/utils';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  config: AppConfig;
  onConfigChange: (config: AppConfig) => void;
}

const availableIndicators = [
  { key: 'dolar', label: 'Dólar', icon: '💵' },
  { key: 'euro', label: 'Euro', icon: '💶' },
  { key: 'uf', label: 'UF', icon: '📊' },
  { key: 'utm', label: 'UTM', icon: '📈' },
  { key: 'bitcoin', label: 'Bitcoin', icon: '₿' },
  { key: 'libra_cobre', label: 'Cobre', icon: '🔶' },
  { key: 'tpm', label: 'TPM', icon: '🏦' },
  { key: 'ipc', label: 'IPC', icon: '🛒' },
];

export function SettingsDialog({ open, onOpenChange, config, onConfigChange }: SettingsDialogProps) {
  const [activeTab, setActiveTab] = useState<'search' | 'background' | 'shortcuts' | 'cuts' | 'widgets'>('search');

  const updateSearchEngine = (engine: SearchEngine) => {
    onConfigChange({ ...config, searchEngine: engine });
  };

  const updateBackgroundType = (type: BackgroundType) => {
    onConfigChange({ ...config, background: { ...config.background, type } });
  };

  const updateBackgroundColor = (color: string) => {
    onConfigChange({
      ...config,
      background: { ...config.background, staticColor: color }
    });
  };

  const updateCustomImage = (url: string) => {
    onConfigChange({
      ...config,
      background: { ...config.background, customImage: url }
    });
  };

  const addShortcut = () => {
    const newShortcut: Shortcut = {
      id: Date.now().toString(),
      name: 'Nuevo Atajo',
      url: 'https://example.com',
    };
    onConfigChange({ ...config, shortcuts: [...config.shortcuts, newShortcut] });
  };

  const updateShortcut = (id: string, updates: Partial<Shortcut>) => {
    onConfigChange({
      ...config,
      shortcuts: config.shortcuts.map(s => s.id === id ? { ...s, ...updates } : s),
    });
  };

  const deleteShortcut = (id: string) => {
    onConfigChange({
      ...config,
      shortcuts: config.shortcuts.filter(s => s.id !== id),
    });
  };

  const addCut = () => {
    const newCut: Cut = {
      id: Date.now().toString(),
      command: 'cmd',
      url: 'https://example.com/search?q={query}',
      description: 'Nuevo comando',
    };
    onConfigChange({ ...config, cuts: [...config.cuts, newCut] });
  };

  const updateCut = (id: string, updates: Partial<Cut>) => {
    onConfigChange({
      ...config,
      cuts: config.cuts.map(c => c.id === id ? { ...c, ...updates } : c),
    });
  };

  const deleteCut = (id: string) => {
    onConfigChange({
      ...config,
      cuts: config.cuts.filter(c => c.id !== id),
    });
  };

  const toggleIndicator = (key: string) => {
    const selected = config.economicIndicators.selectedIndicators;
    const newSelected = selected.includes(key)
      ? selected.filter(k => k !== key)
      : [...selected, key];

    onConfigChange({
      ...config,
      economicIndicators: {
        ...config.economicIndicators,
        selectedIndicators: newSelected,
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Configuración</DialogTitle>
        </DialogHeader>

        <div className="flex gap-2 border-b mb-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('search')}
            className={`px-4 py-2 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'search' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'
            }`}
          >
            Buscador
          </button>
          <button
            onClick={() => setActiveTab('background')}
            className={`px-4 py-2 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'background' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'
            }`}
          >
            Fondo
          </button>
          <button
            onClick={() => setActiveTab('shortcuts')}
            className={`px-4 py-2 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'shortcuts' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'
            }`}
          >
            Atajos
          </button>
          <button
            onClick={() => setActiveTab('cuts')}
            className={`px-4 py-2 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'cuts' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'
            }`}
          >
            Cuts
          </button>
          <button
            onClick={() => setActiveTab('widgets')}
            className={`px-4 py-2 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'widgets' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'
            }`}
          >
            Widgets
          </button>
        </div>

        {activeTab === 'search' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Motor de búsqueda predeterminado</h3>
            <div className="grid grid-cols-2 gap-3">
              {(['google', 'duckduckgo', 'bing', 'yahoo', 'chatgpt'] as SearchEngine[]).map((engine) => (
                <Button
                  key={engine}
                  variant={config.searchEngine === engine ? 'default' : 'outline'}
                  onClick={() => updateSearchEngine(engine)}
                  className="capitalize"
                >
                  {engine}
                </Button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'background' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Tipo de fondo</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={config.background.type === 'random-landscape' ? 'default' : 'outline'}
                onClick={() => updateBackgroundType('random-landscape')}
              >
                Paisajes Aleatorios
              </Button>
              <Button
                variant={config.background.type === 'static-color' ? 'default' : 'outline'}
                onClick={() => updateBackgroundType('static-color')}
              >
                Color Estático
              </Button>
              <Button
                variant={config.background.type === 'custom-image' ? 'default' : 'outline'}
                onClick={() => updateBackgroundType('custom-image')}
              >
                Imagen Personalizada
              </Button>
              <Button
                variant={config.background.type === 'ai-generated' ? 'default' : 'outline'}
                onClick={() => updateBackgroundType('ai-generated')}
              >
                IA Generada
              </Button>
            </div>

            {config.background.type === 'static-color' && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Color</label>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={config.background.staticColor || '#1a1a1a'}
                    onChange={(e) => updateBackgroundColor(e.target.value)}
                    className="w-20 h-10"
                  />
                  <Input
                    type="text"
                    value={config.background.staticColor || '#1a1a1a'}
                    onChange={(e) => updateBackgroundColor(e.target.value)}
                    className="flex-1"
                  />
                </div>
              </div>
            )}

            {config.background.type === 'custom-image' && (
              <div className="space-y-2">
                <label className="text-sm font-medium">URL de imagen</label>
                <Input
                  type="text"
                  placeholder="https://example.com/image.jpg"
                  value={config.background.customImage || ''}
                  onChange={(e) => updateCustomImage(e.target.value)}
                />
              </div>
            )}
          </div>
        )}

        {activeTab === 'shortcuts' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-lg">Atajos personalizados</h3>
              <Button onClick={addShortcut} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Agregar
              </Button>
            </div>
            <div className="space-y-3">
              {config.shortcuts.map((shortcut) => (
                <div key={shortcut.id} className="flex gap-2 items-start p-3 border rounded-lg">
                  <div className="w-12 h-12 flex items-center justify-center border rounded-md bg-muted/50">
                    <img
                      src={getFavicon(shortcut.url)}
                      alt={`${shortcut.name} favicon`}
                      className="w-6 h-6 object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <span className="text-sm hidden">🔗</span>
                  </div>
                  <Input
                    placeholder="Nombre"
                    value={shortcut.name}
                    onChange={(e) => updateShortcut(shortcut.id, { name: e.target.value })}
                    className="flex-1"
                  />
                  <Input
                    placeholder="URL"
                    value={shortcut.url}
                    onChange={(e) => updateShortcut(shortcut.id, { url: e.target.value })}
                    className="flex-[2]"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => deleteShortcut(shortcut.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'cuts' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-lg">Comandos de búsqueda rápida</h3>
              <Button onClick={addCut} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Agregar
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Usa ?comando seguido de tu búsqueda. Ejemplo: ?yt video aleatorio
            </p>
            <div className="space-y-3">
              {config.cuts.map((cut) => (
                <div key={cut.id} className="flex gap-2 items-start p-3 border rounded-lg">
                  <div className="flex items-center">
                    <span className="text-lg font-bold mr-1">?</span>
                    <Input
                      placeholder="cmd"
                      value={cut.command}
                      onChange={(e) => updateCut(cut.id, { command: e.target.value })}
                      className="w-24"
                    />
                  </div>
                  <Input
                    placeholder="Descripción"
                    value={cut.description || ''}
                    onChange={(e) => updateCut(cut.id, { description: e.target.value })}
                    className="flex-1"
                  />
                  <Input
                    placeholder="URL con {query}"
                    value={cut.url}
                    onChange={(e) => updateCut(cut.id, { url: e.target.value })}
                    className="flex-[2]"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => deleteCut(cut.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'widgets' && (
          <div className="space-y-6">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Reloj</h3>
                <Button
                  variant={config.showClock ? 'default' : 'outline'}
                  onClick={() => onConfigChange({ ...config, showClock: !config.showClock })}
                >
                  {config.showClock ? 'Activado' : 'Desactivado'}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Muestra la hora actual en la página principal con diferentes formatos
              </p>

              {config.showClock && (
                <div className="space-y-3">
                  <p className="text-sm font-medium">Formato del reloj:</p>
                  <div className="space-y-2">
                    <Button
                      variant={config.clockConfig.format === 'time-only' ? 'default' : 'outline'}
                      onClick={() => onConfigChange({
                        ...config,
                        clockConfig: { ...config.clockConfig, format: 'time-only' }
                      })}
                      className="w-full justify-start text-sm"
                    >
                      Solo Hora (14:30)
                    </Button>
                    <Button
                      variant={config.clockConfig.format === 'time-with-blinking-seconds' ? 'default' : 'outline'}
                      onClick={() => onConfigChange({
                        ...config,
                        clockConfig: { ...config.clockConfig, format: 'time-with-blinking-seconds' }
                      })}
                      className="w-full justify-start text-sm"
                    >
                      Hora con segundos parpadeantes (14:30 ↔ 14:30:45)
                    </Button>
                    <Button
                      variant={config.clockConfig.format === 'time-with-seconds' ? 'default' : 'outline'}
                      onClick={() => onConfigChange({
                        ...config,
                        clockConfig: { ...config.clockConfig, format: 'time-with-seconds' }
                      })}
                      className="w-full justify-start text-sm"
                    >
                      Hora con segundos visibles (14:30:45)
                    </Button>
                    <Button
                      variant={config.clockConfig.format === 'time-with-visible-blinking-seconds' ? 'default' : 'outline'}
                      onClick={() => onConfigChange({
                        ...config,
                        clockConfig: { ...config.clockConfig, format: 'time-with-visible-blinking-seconds' }
                      })}
                      className="w-full justify-start text-sm"
                    >
                      Hora con segundos visibles y parpadeantes (14:30:45 ↔ 14:30:  )
                    </Button>
                    <div className="border-t pt-2 mt-3">
                      <p className="text-xs text-muted-foreground mb-2">Con fecha:</p>
                    </div>
                    <Button
                      variant={config.clockConfig.format === 'time-only-with-date' ? 'default' : 'outline'}
                      onClick={() => onConfigChange({
                        ...config,
                        clockConfig: { ...config.clockConfig, format: 'time-only-with-date' }
                      })}
                      className="w-full justify-start text-sm"
                    >
                      Solo Hora + Fecha
                    </Button>
                    <Button
                      variant={config.clockConfig.format === 'time-with-blinking-seconds-with-date' ? 'default' : 'outline'}
                      onClick={() => onConfigChange({
                        ...config,
                        clockConfig: { ...config.clockConfig, format: 'time-with-blinking-seconds-with-date' }
                      })}
                      className="w-full justify-start text-sm"
                    >
                      Hora con segundos parpadeantes + Fecha
                    </Button>
                    <Button
                      variant={config.clockConfig.format === 'time-with-seconds-with-date' ? 'default' : 'outline'}
                      onClick={() => onConfigChange({
                        ...config,
                        clockConfig: { ...config.clockConfig, format: 'time-with-seconds-with-date' }
                      })}
                      className="w-full justify-start text-sm"
                    >
                      Hora con segundos visibles + Fecha
                    </Button>
                    <Button
                      variant={config.clockConfig.format === 'time-with-visible-blinking-seconds-with-date' ? 'default' : 'outline'}
                      onClick={() => onConfigChange({
                        ...config,
                        clockConfig: { ...config.clockConfig, format: 'time-with-visible-blinking-seconds-with-date' }
                      })}
                      className="w-full justify-start text-sm"
                    >
                      Hora con segundos visibles y parpadeantes + Fecha
                    </Button>
                  </div>
                </div>
              )}
            </section>

            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Indicadores Económicos</h3>
                <Button
                  variant={config.economicIndicators.enabled ? 'default' : 'outline'}
                  onClick={() => onConfigChange({
                    ...config,
                    economicIndicators: {
                      ...config.economicIndicators,
                      enabled: !config.economicIndicators.enabled,
                    },
                  })}
                >
                  {config.economicIndicators.enabled ? 'Activado' : 'Desactivado'}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Muestra indicadores económicos chilenos en tiempo real (mindicador.cl)
              </p>

              {config.economicIndicators.enabled && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Indicadores a mostrar:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {availableIndicators.map((indicator) => (
                      <Button
                        key={indicator.key}
                        variant={
                          config.economicIndicators.selectedIndicators.includes(indicator.key)
                            ? 'default'
                            : 'outline'
                        }
                        onClick={() => toggleIndicator(indicator.key)}
                        className="justify-start"
                      >
                        <span className="mr-2">{indicator.icon}</span>
                        {indicator.label}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        <div className="flex justify-end pt-4 border-t">
          <Button onClick={() => onOpenChange(false)}>Cerrar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
