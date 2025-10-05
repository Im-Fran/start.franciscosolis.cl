import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { HelpCircle, Keyboard, Search, Settings, Hash, Command } from 'lucide-react';

interface HelpDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function HelpDialog({ open, onOpenChange }: HelpDialogProps = {}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="bg-white/80 backdrop-blur-sm hover:bg-white/90"
          title="Ayuda (Ctrl+/ o ?)"
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <HelpCircle className="h-6 w-6" />
            Guía de Uso
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Atajos de Teclado */}
          <section>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Keyboard className="h-5 w-5" />
              Atajos de Teclado
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Enfocar búsqueda</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">Ctrl</kbd>
                  <span className="text-xs text-muted-foreground">+</span>
                  <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">E</kbd>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Enfocar búsqueda</span>
                <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">/</kbd>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Abrir configuración</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">Ctrl</kbd>
                  <span className="text-xs text-muted-foreground">+</span>
                  <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">K</kbd>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Mostrar ayuda</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">Ctrl</kbd>
                  <span className="text-xs text-muted-foreground">+</span>
                  <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">/</kbd>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Mostrar ayuda</span>
                <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">?</kbd>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Cerrar modales</span>
                <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">Esc</kbd>
              </div>
            </div>
          </section>

          {/* Navegación en Búsqueda */}
          <section>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Search className="h-5 w-5" />
              Navegación en Búsqueda
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Navegar sugerencias</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">↑</kbd>
                  <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">↓</kbd>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Autocompletar</span>
                <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">Tab</kbd>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Ejecutar búsqueda</span>
                <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">Enter</kbd>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Cerrar sugerencias</span>
                <kbd className="px-2 py-1 bg-background border border-border rounded text-xs">Esc</kbd>
              </div>
            </div>
          </section>

          {/* DuckDuckGo Bangs */}
          <section>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Hash className="h-5 w-5" />
              DuckDuckGo Bangs
            </h3>
            <p className="text-muted-foreground mb-3">
              Usa el prefijo <code className="bg-muted px-2 py-1 rounded font-mono">!</code> para buscar directamente en sitios específicos:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              <div><code className="text-primary">!g</code> Google</div>
              <div><code className="text-primary">!yt</code> YouTube</div>
              <div><code className="text-primary">!w</code> Wikipedia</div>
              <div><code className="text-primary">!gh</code> GitHub</div>
              <div><code className="text-primary">!a</code> Amazon</div>
              <div><code className="text-primary">!so</code> StackOverflow</div>
              <div><code className="text-primary">!reddit</code> Reddit</div>
              <div><code className="text-primary">!tw</code> Twitter/X</div>
              <div><code className="text-primary">!maps</code> Google Maps</div>
              <div><code className="text-primary">!translate</code> Google Translate</div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Ejemplo: <code className="bg-muted px-1 rounded">!yt como cocinar pasta</code>
            </p>
          </section>

          {/* Comandos Personalizados */}
          <section>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Command className="h-5 w-5" />
              Comandos Personalizados
            </h3>
            <p className="text-muted-foreground mb-3">
              Usa el prefijo <code className="bg-muted px-2 py-1 rounded font-mono">?</code> para acceder a tus comandos configurados:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              <div><code className="text-primary">?yt</code> YouTube</div>
              <div><code className="text-primary">?gh</code> GitHub</div>
              <div><code className="text-primary">?reddit</code> Reddit</div>
              <div><code className="text-primary">?wiki</code> Wikipedia</div>
              <div><code className="text-primary">?tw</code> Twitter</div>
              <div><code className="text-primary">?maps</code> Google Maps</div>
              <div><code className="text-primary">?npm</code> NPM</div>
              <div><code className="text-primary">?so</code> StackOverflow</div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Ejemplo: <code className="bg-muted px-1 rounded">?yt tutorial react</code>
            </p>
          </section>

          {/* Configuración */}
          <section>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Personalización
            </h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>• Cambia el motor de búsqueda predeterminado</li>
              <li>• Personaliza el fondo (paisajes, colores, imágenes)</li>
              <li>• Agrega tus propios atajos de sitios web</li>
              <li>• Configura comandos de búsqueda personalizados</li>
              <li>• Activa/desactiva widgets (reloj, indicadores económicos)</li>
              <li>• Selecciona qué indicadores económicos mostrar</li>
            </ul>
          </section>

          {/* Tips */}
          <section>
            <h3 className="text-lg font-semibold mb-3">💡 Tips</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>• Los favicons de los atajos se obtienen automáticamente</li>
              <li>• Usa Tab para autocompletar comandos en la búsqueda</li>
              <li>• Los indicadores económicos se actualizan cada 5 minutos</li>
              <li>• Todas las configuraciones se guardan localmente</li>
              <li>• La búsqueda incluye sugerencias inteligentes</li>
            </ul>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
