import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatNumber = (value: number): string => {
  return value.toLocaleString('fr-FR')
}

export const formatAmount = (amount: number, unit?: string): string => {
  const formattedNumber = formatNumber(amount)
  return unit ? `${formattedNumber} ${unit}` : formattedNumber
}

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}
