import { useState, useRef, useEffect } from 'react';
import { useAppConfig } from '@/hooks/useAppConfig';
import { useGlobalKeyboardShortcuts } from '@/hooks/useGlobalKeyboardShortcuts';
import { BackgroundManager } from '@/components/BackgroundManager';
import { SearchBar, type SearchBarRef } from '@/components/SearchBar';
import { ShortcutsGrid } from '@/components/ShortcutsGrid';
import { SettingsDialog } from '@/components/SettingsDialog';
import { Clock } from '@/components/Clock';
import { EconomicIndicators } from '@/components/EconomicIndicators';
import { HelpDialog } from '@/components/HelpDialog';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';

export const Home = () => {
  const [config, setConfig] = useAppConfig();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const searchBarRef = useRef<SearchBarRef>(null);

  // Auto-focus en la barra de búsqueda al cargar la página
  useEffect(() => {
    const timer = setTimeout(() => {
      searchBarRef.current?.focus();
    }, 100); // Pequeño delay para asegurar que el componente esté completamente montado

    return () => clearTimeout(timer);
  }, []);

  // Funciones para los atajos de teclado
  const handleOpenSettings = () => setSettingsOpen(true);
  const handleCloseSettings = () => setSettingsOpen(false);
  const handleFocusSearch = () => {
    searchBarRef.current?.focus();
    searchBarRef.current?.select();
  };
  const handleOpenHelp = () => setHelpOpen(true);

  // Hook para manejar atajos de teclado globales
  useGlobalKeyboardShortcuts({
    onOpenSettings: handleOpenSettings,
    onCloseSettings: handleCloseSettings,
    onFocusSearch: handleFocusSearch,
    onOpenHelp: handleOpenHelp,
    settingsOpen,
  });

  return (
    <div className="min-h-screen relative">
      <BackgroundManager config={config.background} />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        <div className="absolute top-4 right-4 flex gap-2">
          <HelpDialog open={helpOpen} onOpenChange={setHelpOpen} />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSettingsOpen(true)}
            className="bg-white/80 backdrop-blur-sm hover:bg-white/90"
            title="Configuración (Ctrl+K)"
          >
            <Settings className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex flex-col items-center gap-8 w-full max-w-6xl">
          {config.showClock && <Clock format={config.clockConfig.format} />}

          {config.economicIndicators.enabled && (
            <EconomicIndicators selectedIndicators={config.economicIndicators.selectedIndicators} />
          )}

          <div className="text-center space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
              Francisco Solis's Start Page
            </h1>
            <p className="text-lg text-white/90 drop-shadow">
              Tu página de inicio personalizada
            </p>
          </div>

          <SearchBar
            ref={searchBarRef}
            searchEngine={config.searchEngine}
            cuts={config.cuts}
          />

          <ShortcutsGrid shortcuts={config.shortcuts} />
        </div>
      </div>

      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        config={config}
        onConfigChange={setConfig}
      />
    </div>
  );
};
