import { useEffect, useState } from 'react';
import type { BackgroundConfig } from '@/types';
import {AI_GENERATED_API, PICSUM_API} from "@/constants";

interface BackgroundManagerProps {
  config: BackgroundConfig;
}

export function BackgroundManager({ config }: BackgroundManagerProps) {
  const [currentImage, setCurrentImage] = useState<string>('');

  useEffect(() => {
    if (config.type === 'random-landscape') {
      // Use current day as seed to get a new image each day
      setCurrentImage(PICSUM_API.replace('{t}', new Date().toISOString().split('T')[0]));
    } else if (config.type === 'custom-image' && config.customImage) {
      setCurrentImage(config.customImage);
    } else if (config.type === 'custom-images-slideshow' && config.customImages) {
      setCurrentImage(config.customImages[0]);

      let currentIndex = 0;
      const interval = setInterval(() => {
        currentIndex = (currentIndex + 1) % config.customImages!.length;
        setCurrentImage(config.customImages![currentIndex]);
      }, (config.slideshowInterval || 30) * 1000);

      return () => clearInterval(interval);
    } else if (config.type === 'ai-generated') {
      setCurrentImage(AI_GENERATED_API)
    }
  }, [config]);

  const getBackgroundStyle = () => {
    switch (config.type) {
      case 'static-color':
        return { backgroundColor: config.staticColor || '#1a1a1a' };
      case 'random-landscape':
      case 'custom-image':
      case 'custom-images-slideshow':
        return {
          backgroundImage: `url(${currentImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        };
      case 'ai-generated':
        return {
          backgroundImage: `url(${currentImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px) brightness(0.8)',
        }
      default:
        return {};
    }
  };

  return (
    <div
      className="fixed inset-0 -z-10 transition-all duration-1000"
      style={getBackgroundStyle()}
    >
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}
