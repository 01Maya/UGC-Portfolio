'use client'

import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { useMagnetic } from '@/hooks/useMagnetic'

type Shared = {
  variant?: 'solid' | 'ghost'
  /** Removes the hard drop shadow (used inside the navigation island). */
  flat?: boolean
  /** Button follows the pointer slightly while hovered. */
  magnetic?: boolean
  className?: string
  children: ReactNode
}
type AnchorProps = Shared &
  Omit<ComponentPropsWithoutRef<'a'>, keyof Shared | 'href'> & { href: string }
type NativeProps = Shared &
  Omit<ComponentPropsWithoutRef<'button'>, keyof Shared | 'href'> & { href?: undefined }

export type ButtonProps = AnchorProps | NativeProps

const buildClass = ({ variant = 'solid', flat, className }: Shared) =>
  ['btn', variant === 'ghost' && 'ghost', flat && 'flat', className].filter(Boolean).join(' ')

export default function Button(props: ButtonProps) {
  const setRef = useMagnetic(props.magnetic ?? false)
  const cls = buildClass(props)

  if (props.href !== undefined) {
    const { variant, flat, magnetic, className, children, ...anchor } = props
    return (
      <>
        <a ref={setRef} className={cls} {...anchor}>
          {children}
        </a>
        <ButtonStyles />
      </>
    )
  }

  const { variant, flat, magnetic, className, children, ...button } = props
  return (
    <>
      <button ref={setRef} className={cls} {...button}>
        {children}
      </button>
      <ButtonStyles />
    </>
  )
}

function ButtonStyles() {
  return (
    <style jsx global>{`
      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 52px;
        padding: 0 28px;
        border: 0;
        border-radius: 999px;
        font: 700 1rem var(--sans);
        letter-spacing: 0.01em;
        background: var(--lav);
        color: var(--ink);
        box-shadow: inset 0 0 0 2px var(--ink);
        text-decoration: none;
        cursor: pointer;
        transition: translate 0.2s, scale 0.2s;
      }
      .btn:hover {
        translate: 0 -2px;
        scale: 1.03;
      }
      .btn:active {
        scale: 0.97;
      }
      .btn.ghost {
        background: transparent;
        color: inherit;
        box-shadow: inset 0 0 0 2px currentColor;
      }
      .btn:not(.ghost) {
        box-shadow: inset 0 0 0 2px var(--ink), 0 4px 0 var(--ink);
      }
      .btn.flat:not(.ghost) {
        box-shadow: none;
      }
      .btn:not(.ghost):hover {
        translate: 0 2px;
        scale: 1;
        box-shadow: inset 0 0 0 2px var(--ink), 0 2px 0 var(--ink);
      }
      .btn:not(.ghost):active {
        translate: 0 4px;
        box-shadow: inset 0 0 0 2px var(--ink), 0 0 0 var(--ink);
      }
      @media (hover: hover) and (pointer: fine) {
        .btn.ghost:hover {
          background: var(--lav);
          color: var(--ink);
        }
      }
    `}</style>
  )
}
