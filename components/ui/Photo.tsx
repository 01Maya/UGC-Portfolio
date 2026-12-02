'use client'

import { useInView } from '@/hooks/useInView'

type PhotoProps = {
  src: string
  alt?: string
  /** Wipe the image in (clip-path) when it scrolls into view. */
  reveal?: boolean
  className?: string
}

/** Rounded image frame with an optional reveal wipe. Size/radius are set by the parent. */
export default function Photo({ src, alt = '', reveal = true, className = '' }: PhotoProps) {
  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.15,
    rootMargin: '0px',
    observe: 'parent',
  })
  const cls = ['ph', reveal && 'rv', reveal && inView && 'in', className].filter(Boolean).join(' ')
  return (
    <>
      <div ref={ref} className={cls}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </div>
      <style jsx global>{`
        .ph {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          background: var(--pink);
        }
        .ph img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .js .ph.rv {
          clip-path: inset(0 0 100% 0 round var(--pr, 16px));
        }
        .js .ph.rv.in {
          clip-path: inset(0 0 0 0 round var(--pr, 16px));
          transition: clip-path 1s cubic-bezier(0.77, 0, 0.18, 1);
        }
      `}</style>
    </>
  )
}
