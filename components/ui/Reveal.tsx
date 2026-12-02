'use client'

import { createElement, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cssVars } from '@/lib/utils'

type RevealProps = {
  /** Element/tag to render. */
  as?: ElementType
  /** Stagger slot (0–3), multiplied by 90ms. */
  index?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
} & Record<string, unknown>

/** Fades and lifts its element into place the first time it scrolls into view. */
export default function Reveal({
  as = 'div',
  index = 0,
  className = '',
  style,
  children,
  ...rest
}: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <>
      {createElement(
        as,
        {
          ...rest,
          ref,
          className: `${className} rise${inView ? ' in' : ''}`.trim(),
          style: { ...cssVars({ '--i': index }), ...style },
        },
        children,
      )}
      <style jsx global>{`
        .js .rise {
          opacity: 0;
          translate: 0 36px;
          scale: 0.96;
        }
        .js .rise.in {
          opacity: 1;
          translate: 0 0;
          scale: 1;
          transition: opacity 0.7s, translate 0.9s cubic-bezier(0.2, 0.8, 0.2, 1),
            scale 0.9s cubic-bezier(0.34, 1.4, 0.64, 1);
          transition-delay: calc(var(--i, 0) * 90ms);
        }
      `}</style>
    </>
  )
}
