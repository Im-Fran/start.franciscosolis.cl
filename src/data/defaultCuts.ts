import type { Cut } from '@/types';

/**
 * Comandos predefinidos personalizados con prefijo ?
 * Los DuckDuckGo Bangs (prefijo !) están integrados nativamente
 */
export const DEFAULT_CUTS: Cut[] = [
  {
    id: '1',
    command: 'yt',
    url: 'https://www.youtube.com/results?search_query={query}',
    description: 'Buscar en YouTube',
  },
  {
    id: '2',
    command: 'gh',
    url: 'https://github.com/search?q={query}',
    description: 'Buscar en GitHub',
  },
  {
    id: '3',
    command: 'reddit',
    url: 'https://www.reddit.com/search?q={query}',
    description: 'Buscar en Reddit',
  },
  {
    id: '4',
    command: 'wiki',
    url: 'https://en.wikipedia.org/wiki/Special:Search?search={query}',
    description: 'Buscar en Wikipedia',
  },
  {
    id: '5',
    command: 'tw',
    url: 'https://twitter.com/search?q={query}',
    description: 'Buscar en Twitter/X',
  },
  {
    id: '6',
    command: 'maps',
    url: 'https://www.google.com/maps/search/{query}',
    description: 'Buscar en Google Maps',
  },
  {
    id: '7',
    command: 'npm',
    url: 'https://www.npmjs.com/search?q={query}',
    description: 'Buscar paquetes NPM',
  },
  {
    id: '8',
    command: 'mdn',
    url: 'https://developer.mozilla.org/es/search?q={query}',
    description: 'Buscar en MDN',
  },
  {
    id: '9',
    command: 'so',
    url: 'https://stackoverflow.com/search?q={query}',
    description: 'Buscar en StackOverflow',
  },
  {
    id: '10',
    command: 'translate',
    url: 'https://translate.google.com/?sl=auto&tl=es&text={query}',
    description: 'Traducir con Google',
  },
];

/**
 * DuckDuckGo Bangs más populares para referencia
 * Estos funcionan automáticamente con el prefijo !
 *
 * Ejemplos:
 * !g - Google
 * !yt - YouTube
 * !w - Wikipedia
 * !gh - GitHub
 * !a - Amazon
 * !so - StackOverflow
 * !reddit - Reddit
 * !imdb - IMDB
 * !maps - Google Maps
 * !tw - Twitter
 * !ig - Instagram
 * !fb - Facebook
 * !li - LinkedIn
 * !pin - Pinterest
 * !netflix - Netflix
 * !spotify - Spotify
 * !steam - Steam
 * !ebay - eBay
 * !wolframalpha - WolframAlpha
 * !translate - Google Translate
 * !images - Google Images
 * !news - Google News
 * !scholar - Google Scholar
 * !books - Google Books
 * !drive - Google Drive
 * !gmail - Gmail
 * !calendar - Google Calendar
 * !weather - Weather
 *
 * Ver lista completa: https://duckduckgo.com/bangs
 */

