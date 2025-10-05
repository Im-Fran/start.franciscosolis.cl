import type { Shortcut } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { getFavicon } from '@/lib/utils';

interface ShortcutsGridProps {
  shortcuts: Shortcut[];
}

export function ShortcutsGrid({ shortcuts }: ShortcutsGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 w-full max-w-4xl">
      {shortcuts.map((shortcut) => (
        <a
          key={shortcut.id}
          href={shortcut.url}
          className="group"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card className="h-full bg-white/80 backdrop-blur-sm hover:bg-white/90 transition-all hover:scale-105 hover:shadow-lg">
            <CardContent className="flex flex-col items-center justify-center p-6 space-y-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <img
                  src={getFavicon(shortcut.url)}
                  alt={`${shortcut.name} favicon`}
                  className="w-8 h-8 object-contain rounded-md"
                  onError={(e) => {
                    // Fallback si el favicon falla al cargar
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <span className="text-2xl hidden">🔗</span>
              </div>
              <span className="text-sm font-medium text-center">{shortcut.name}</span>
            </CardContent>
          </Card>
        </a>
      ))}
    </div>
  );
}
