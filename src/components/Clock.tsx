import { useCurrentTime } from '@/hooks/useKeyboardShortcut';
import { useState, useEffect } from 'react';
import type { ClockFormat } from '@/types';

interface ClockProps {
  format: ClockFormat;
}

export function Clock({ format }: ClockProps) {
  const time = useCurrentTime();
  const [showSeconds, setShowSeconds] = useState(true);

  // Manejo del parpadeo de segundos
  useEffect(() => {
    if (format.includes('blinking')) {
      const interval = setInterval(() => {
        setShowSeconds(prev => !prev);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setShowSeconds(true);
    }
  }, [format]);

  const getTimeString = () => {
    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const seconds = time.getSeconds().toString().padStart(2, '0');

    switch (format) {
      case 'time-only':
      case 'time-only-with-date':
        return `${hours}:${minutes}`;

      case 'time-with-blinking-seconds':
      case 'time-with-blinking-seconds-with-date':
        return showSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;

      case 'time-with-seconds':
      case 'time-with-seconds-with-date':
        return `${hours}:${minutes}:${seconds}`;

      case 'time-with-visible-blinking-seconds':
      case 'time-with-visible-blinking-seconds-with-date':
        return `${hours}:${minutes}:${showSeconds ? seconds : '  '}`;

      default:
        return `${hours}:${minutes}`;
    }
  };

  const shouldShowDate = () => {
    return format.includes('with-date');
  };

  const getDateString = () => {
    return time.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="text-white text-center mb-8">
      <div className="text-7xl font-bold drop-shadow-lg font-mono">
        {getTimeString()}
      </div>
      {shouldShowDate() && (
        <div className="text-xl mt-2 drop-shadow">
          {getDateString()}
        </div>
      )}
    </div>
  );
}
