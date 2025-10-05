import { useEffect, useState } from "react";

/**
 * Hook para detectar teclas de acceso rápido
 */
export function useKeyboardShortcut(key: string, callback: () => void, ctrlKey = false) {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (ctrlKey && e.ctrlKey && e.key === key) {
        e.preventDefault();
        callback();
      } else if (!ctrlKey && e.key === key) {
        callback();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [key, callback, ctrlKey]);
}

/**
 * Hook para obtener la hora actual
 */
export function useCurrentTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return time;
}