'use client'

import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cssVars } from '@/lib/utils'

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) => {
      if (typeof child === 'string' || typeof child === 'number') return String(child)
      if (isValidElement(child)) return textOf((child as ReactElement<{ children?: ReactNode }>).props.children)
      return ''
    })
    .join('')

/** Wraps every word (also inside nested elements such as <em>) so it can rise in one by one. */
function splitWords(node: ReactNode, counter: { i: number }): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === 'string') {
      return child
        .split(/(\s+)/)
        .filter(Boolean)
        .map((part, k) =>
          /^\s+$/.test(part) ? (
            ' '
          ) : (
            <span key={k} className="wd" aria-hidden="true">
              <span style={cssVars({ '--i': counter.i++ })}>{part}</span>
            </span>
          ),
        )
    }
    if (isValidElement(child)) {
      const el = child as ReactElement<{ children?: ReactNode }>
      return cloneElement(el, undefined, splitWords(el.props.children, counter))
    }
    return child
  })
}

/** Section <h2> whose words rise into view one after another. */
export default function Heading({ children }: { children: ReactNode }) {
  const [ref, inView] = useInView<HTMLHeadingElement>()
  return (
    <>
      <h2 ref={ref} className={`hd${inView ? ' in' : ''}`} aria-label={textOf(children)}>
        {splitWords(children, { i: 0 })}
      </h2>
      <style jsx global>{`
        .hd .wd {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding: 0.12em 0;
          padding-inline: 0.12em;
          margin-bottom: -0.12em;
          margin-inline: -0.12em;
        }
        .hd .wd > span {
          display: inline-block;
        }
        .js .hd .wd > span {
          translate: 0 115%;
          rotate: 6deg;
          transform-origin: 0 100%;
        }
        .js .hd.in .wd > span {
          translate: 0 0;
          rotate: 0deg;
          transition: translate 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--i) * 80ms),
            rotate 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--i) * 80ms);
        }
      `}</style>
    </>
  )
}
