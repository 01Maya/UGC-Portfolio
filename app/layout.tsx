import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fraunces } from 'next/font/google'
import StyledJsxRegistry from './registry'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-dm-sans',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['italic'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-fraunces',
})

export const metadata: Metadata = {
  title: 'Daisy Belle | UGC Creator',
  description: 'Daisy Belle is a UGC creator making beauty, food and lifestyle videos for brands.',
  openGraph: {
    title: 'Daisy Belle | UGC Creator',
    description: 'Vertical videos that people watch to the end.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light',
  themeColor: '#FFF9F2',
}

// Marks the document as JS-enabled before first paint so reveal animations
// start hidden only when they can actually run (content stays visible without JS).
const JS_FLAG = "document.documentElement.classList.add('js')"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <StyledJsxRegistry>{children}</StyledJsxRegistry>
      </body>
    </html>
  )
}
