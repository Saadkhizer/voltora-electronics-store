import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// shadcn-style class merge helper: combine conditional classes and
// resolve Tailwind conflicts (e.g. "px-2 px-4" -> "px-4").
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
