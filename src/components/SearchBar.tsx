import { useState, useRef, useEffect, forwardRef, useImperativeHandle, type KeyboardEvent } from 'react';
import { Input } from '@/components/ui/input';
import type { SearchEngine, Cut } from '@/types';
import { Search, Command, Hash } from 'lucide-react';

interface SearchBarProps {
  searchEngine: SearchEngine;
  cuts: Cut[];
}

export interface SearchBarRef {
  focus: () => void;
  select: () => void;
}

interface Suggestion {
  type: 'cut' | 'bang' | 'search';
  text: string;
  description: string;
  icon: React.ReactNode;
}

const searchEngineUrls: Record<SearchEngine, string> = {
  google: 'https://www.google.com/search?q={query}',
  duckduckgo: 'https://duckduckgo.com/?q={query}',
  bing: 'https://www.bing.com/search?q={query}',
  yahoo: 'https://search.yahoo.com/search?p={query}',
  chatgpt: 'https://chat.openai.com/?q={query}',
};

// DuckDuckGo Bangs populares
const popularBangs = [
  { command: '!g', description: 'Buscar en Google' },
  { command: '!yt', description: 'Buscar en YouTube' },
  { command: '!w', description: 'Buscar en Wikipedia' },
  { command: '!gh', description: 'Buscar en GitHub' },
  { command: '!a', description: 'Buscar en Amazon' },
  { command: '!so', description: 'Buscar en StackOverflow' },
  { command: '!reddit', description: 'Buscar en Reddit' },
  { command: '!tw', description: 'Buscar en Twitter/X' },
  { command: '!maps', description: 'Buscar en Google Maps' },
  { command: '!translate', description: 'Traducir con Google' },
];

// Sugerencias de búsqueda comunes
const commonSearches = [
  'clima hoy',
  'noticias Chile',
  'precio dólar',
  'traducir',
  'calculadora',
  'maps',
  'gmail',
  'youtube',
];

export const SearchBar = forwardRef<SearchBarRef, SearchBarProps>(
  ({ searchEngine, cuts }, ref) => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);

    // Exponer métodos através de ref
    useImperativeHandle(ref, () => ({
      focus: () => {
        inputRef.current?.focus();
      },
      select: () => {
        inputRef.current?.select();
      },
    }));

    // Generar sugerencias basadas en el query
    useEffect(() => {
      if (!query.trim()) {
        setSuggestions([]);
        setShowSuggestions(false);
        return;
      }

      const newSuggestions: Suggestion[] = [];

      // Si empieza con ?, mostrar comandos personalizados
      if (query.startsWith('?')) {
        const searchTerm = query.slice(1).toLowerCase();
        cuts
          .filter(cut => cut.command.toLowerCase().includes(searchTerm) ||
                        cut.description?.toLowerCase().includes(searchTerm))
          .slice(0, 5)
          .forEach(cut => {
            newSuggestions.push({
              type: 'cut',
              text: `?${cut.command}`,
              description: cut.description || 'Comando personalizado',
              icon: <Command className="h-4 w-4" />
            });
          });
      }
      // Si empieza con !, mostrar DuckDuckGo Bangs
      else if (query.startsWith('!')) {
        const searchTerm = query.slice(1).toLowerCase();
        popularBangs
          .filter(bang => bang.command.slice(1).toLowerCase().includes(searchTerm) ||
                         bang.description.toLowerCase().includes(searchTerm))
          .slice(0, 5)
          .forEach(bang => {
            newSuggestions.push({
              type: 'bang',
              text: bang.command,
              description: bang.description,
              icon: <Hash className="h-4 w-4" />
            });
          });
      }
      // Si no empieza con prefijo, mostrar sugerencias comunes
      else {
        commonSearches
          .filter(search => search.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 5)
          .forEach(search => {
            newSuggestions.push({
              type: 'search',
              text: search,
              description: `Buscar "${search}" en ${searchEngine}`,
              icon: <Search className="h-4 w-4" />
            });
          });
      }

      setSuggestions(newSuggestions);
      setShowSuggestions(newSuggestions.length > 0);
      setSelectedIndex(-1);
    }, [query, cuts, searchEngine]);

    // Manejar navegación con teclado (mejorado)
    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (!showSuggestions || suggestions.length === 0) {
        if (e.key === 'Enter') {
          e.preventDefault();
          executeSearch(query);
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => {
          const newIndex = prev < suggestions.length - 1 ? prev + 1 : 0;
          return newIndex;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => {
          const newIndex = prev > 0 ? prev - 1 : suggestions.length - 1;
          return newIndex;
        });
      } else if (e.key === 'Tab') {
        if (selectedIndex >= 0) {
          e.preventDefault();
          const suggestion = suggestions[selectedIndex];
          if (suggestion.type === 'search') {
            executeSearch(suggestion.text);
          } else {
            setQuery(suggestion.text + ' ');
            setShowSuggestions(false);
            setSelectedIndex(-1);
          }
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setShowSuggestions(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
      } else if (e.key === 'Enter') {
        e.preventDefault();

        let finalQuery = query;
        if (selectedIndex >= 0) {
          finalQuery = suggestions[selectedIndex].text;
        }

        executeSearch(finalQuery);
        setShowSuggestions(false);
      }
    };

    const executeSearch = (searchQuery: string) => {
      if (!searchQuery.trim()) return;

      // Check if query starts with ! (DuckDuckGo Bangs)
      if (searchQuery.startsWith('!')) {
        const url = `https://duckduckgo.com/?q=${encodeURIComponent(searchQuery)}`;
        window.location.href = url;
        return;
      }

      // Check if query starts with ? (Custom cuts)
      if (searchQuery.startsWith('?')) {
        const [command, ...rest] = searchQuery.slice(1).split(' ');
        const searchTerm = rest.join(' ');

        const cut = cuts.find(c => c.command === command);
        if (cut && searchTerm) {
          const url = cut.url.replace('{query}', encodeURIComponent(searchTerm));
          window.location.href = url;
          return;
        }
      }

      // Regular search
      const url = searchEngineUrls[searchEngine].replace('{query}', encodeURIComponent(searchQuery));
      window.location.href = url;
    };

    const handleSuggestionClick = (suggestion: Suggestion) => {
      if (suggestion.type === 'search') {
        executeSearch(suggestion.text);
        setShowSuggestions(false);
      } else {
        setQuery(suggestion.text + ' ');
        setShowSuggestions(false);
        inputRef.current?.focus();
      }
    };

    return (
      <div className="relative w-full max-w-2xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 z-10" />
          <Input
            ref={inputRef}
            type="text"
            placeholder={`Buscar con ${searchEngine}, !bangs o ?comando...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (query.trim() && suggestions.length > 0) {
                setShowSuggestions(true);
              }
            }}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            className="w-full h-14 pl-12 pr-4 text-lg bg-white/90 backdrop-blur-sm border-2 focus:border-primary transition-all duration-200 shadow-lg hover:shadow-xl focus:shadow-xl"
            aria-label="Barra de búsqueda con autocompletado"
            aria-expanded={showSuggestions}
            aria-autocomplete="list"
            role="combobox"
          />
        </div>

        {/* Sugerencias */}
        {showSuggestions && suggestions.length > 0 && (
          <div
            className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md border border-gray-200 rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto"
            role="listbox"
            aria-label="Sugerencias de búsqueda"
          >
            {suggestions.map((suggestion, index) => (
              <button
                key={`${suggestion.type}-${suggestion.text}`}
                onClick={() => handleSuggestionClick(suggestion)}
                className={`w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors duration-150 flex items-center gap-3 ${
                  index === selectedIndex ? 'bg-primary/10 border-l-2 border-primary' : ''
                } ${index === 0 ? 'rounded-t-lg' : ''} ${
                  index === suggestions.length - 1 ? 'rounded-b-lg' : 'border-b border-gray-100'
                }`}
                role="option"
                aria-selected={index === selectedIndex}
                tabIndex={-1}
              >
                <div className="flex-shrink-0 text-gray-500">
                  {suggestion.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">
                    {suggestion.text}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {suggestion.description}
                  </div>
                </div>
                {suggestion.type !== 'search' && (
                  <div className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                    Tab
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
);

SearchBar.displayName = 'SearchBar';
