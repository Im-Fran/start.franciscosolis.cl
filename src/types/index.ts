export type SearchEngine = 'google' | 'duckduckgo' | 'bing' | 'yahoo' | 'chatgpt';

export type BackgroundType =
  | 'random-landscape'
  | 'static-color'
  | 'custom-image'
  | 'custom-images-slideshow'
  | 'ai-generated';

export type ClockFormat =
  | 'time-only'
  | 'time-with-blinking-seconds'
  | 'time-with-seconds'
  | 'time-with-visible-blinking-seconds'
  | 'time-only-with-date'
  | 'time-with-blinking-seconds-with-date'
  | 'time-with-seconds-with-date'
  | 'time-with-visible-blinking-seconds-with-date';

export interface BackgroundConfig {
  type: BackgroundType;
  staticColor?: string;
  customImage?: string;
  customImages?: string[];
  slideshowInterval?: number; // in seconds
}

export interface ClockConfig {
  enabled: boolean;
  format: ClockFormat;
}

export interface Shortcut {
  id: string;
  name: string;
  url: string;
  icon?: string;
}

export interface Cut {
  id: string;
  command: string;
  url: string; // URL template with {query} placeholder
  description?: string;
}

export interface EconomicIndicatorsConfig {
  enabled: boolean;
  selectedIndicators: string[];
}

export interface AppConfig {
  searchEngine: SearchEngine;
  background: BackgroundConfig;
  shortcuts: Shortcut[];
  cuts: Cut[];
  economicIndicators: EconomicIndicatorsConfig;
  showClock: boolean;
  clockConfig: ClockConfig;
}
