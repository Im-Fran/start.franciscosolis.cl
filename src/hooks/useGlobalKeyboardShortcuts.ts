import { useEffect, useRef } from 'react';

interface GlobalKeyboardShortcutsProps {
  onOpenSettings: () => void;
  onCloseSettings: () => void;
  onFocusSearch: () => void;
  onOpenHelp: () => void;
  settingsOpen: boolean;
}

export function useGlobalKeyboardShortcuts({
  onOpenSettings,
  onCloseSettings,
  onFocusSearch,
  onOpenHelp,
  settingsOpen,
}: GlobalKeyboardShortcutsProps) {

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevenir atajos si hay un input activo (excepto para algunos casos específicos)
      const activeElement = document.activeElement;
      const isInputActive = activeElement?.tagName === 'INPUT' ||
                           activeElement?.tagName === 'TEXTAREA' ||
                           activeElement?.getAttribute('contenteditable') === 'true';

      // Ctrl + K: Abrir configuración
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        if (settingsOpen) {
          onCloseSettings();
        } else {
          onOpenSettings();
        }
        return;
      }

      // Ctrl + E: Enfocar búsqueda
      if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        onFocusSearch();
        return;
      }

      // Ctrl + /: Mostrar ayuda
      if (e.ctrlKey && e.key === '/') {
        e.preventDefault();
        onOpenHelp();
        return;
      }

      // Escape: Cerrar modales o desenfocar búsqueda
      if (e.key === 'Escape') {
        e.preventDefault();
        if (settingsOpen) {
          onCloseSettings();
        } else if (isInputActive) {
          // Desenfocar elemento activo
          (activeElement as HTMLElement)?.blur();
        }
        return;
      }

      // Solo permitir estos atajos si no hay input activo
      if (!isInputActive) {
        // / : Enfocar búsqueda (como GitHub, Gmail, etc.)
        if (e.key === '/') {
          e.preventDefault();
          onFocusSearch();
          return;
        }

        // ? : Mostrar ayuda
        if (e.key === '?') {
          e.preventDefault();
          onOpenHelp();
          return;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSettings, onCloseSettings, onFocusSearch, onOpenHelp, settingsOpen]);
}

// Hook para obtener referencia del input de búsqueda
export function useSearchInputRef() {
  const searchInputRef = useRef<HTMLInputElement>(null);

  const focusSearch = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.select();
  };

  return { searchInputRef, focusSearch };
}
