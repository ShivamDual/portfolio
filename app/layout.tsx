import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-ibd7.netlify.app'),
  title: 'Shivam Prasad Raut',
  description: 'Student developer in Kathmandu. Builds SAR Cosmos, FoodCheck AI, Shiksha and CyberSuraksha. NASA Space Apps 2026 Global Nominee.',
  openGraph: { title: 'Shivam Prasad Raut', description: 'Software for glacial lake floods, school learning, food waste and online scams.', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Shivam Prasad Raut, student developer in Kathmandu' }] },
  twitter: { card: 'summary_large_image', title: 'Shivam Prasad Raut', description: 'Software for glacial lake floods, school learning, food waste and online scams.', images: ['/og.png'] },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#060d1c' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
