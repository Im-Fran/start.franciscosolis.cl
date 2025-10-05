// Configuración adicional de utilidades
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina clases de Tailwind de manera inteligente
 * Resuelve conflictos y merge clases correctamente
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Genera un ID único
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

/**
 * Formatea una URL para asegurar que tenga protocolo
 */
export function formatUrl(url: string): string {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return `https://${url}`;
  }
  return url;
}

/**
 * Valida si una URL es válida
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(formatUrl(url));
    return true;
  } catch {
    return false;
  }
}

/**
 * Obtiene el favicon de un sitio web usando favicon.is
 */
export function getFavicon(url: string): string {
  try {
    const domain = new URL(formatUrl(url)).hostname;
    return `https://favicon.is/${domain}`;
  } catch {
    return "https://favicon.is/example.com"; // favicon por defecto
  }
}
