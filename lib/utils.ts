import type { CSSProperties, MouseEvent } from 'react'

export const EMAIL = 'hello@daisybelle.com'

export const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))

/** Typed helper for inline CSS custom properties, e.g. style={cssVars({ '--i': 2 })} */
export const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion:reduce)').matches

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer:fine)').matches

/** Placeholder links (href="#") keep the user on the page. */
export const stopPlaceholder = (e: MouseEvent<HTMLAnchorElement>) => {
  if (e.currentTarget.getAttribute('href') === '#') e.preventDefault()
}
