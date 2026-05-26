import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format a date as "18 MAI 2026" — uppercase, day month year, pt-BR.
 * Used em /craft, /thoughts e /now (após unificação 26/05).
 */
export function formatDate(date: Date | string) {
  const d = typeof date === 'string' ? new Date(date) : date
  return d
    .toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
    .replace(/\./g, '')
}
