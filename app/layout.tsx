import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Carthaginian Congress 2025 | Technology & Innovation Summit',
  description: 'Join us for the most prestigious technology and innovation congress, where ancient wisdom meets futuristic vision. Experience the convergence of minds that will shape tomorrow.',
  keywords: 'congress, technology, innovation, carthaginian, summit, conference',
  authors: [{ name: 'Carthaginian Congress Organization' }],
  openGraph: {
    title: 'Carthaginian Congress 2025',
    description: 'Technology & Innovation Summit - Where Ancient Wisdom Meets Futuristic Vision',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Carthaginian Congress 2025',
    description: 'Technology & Innovation Summit - Where Ancient Wisdom Meets Futuristic Vision',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <div className="relative min-h-screen">
          {/* Background Pattern - Dark Gold Theme */}
          <div className="fixed inset-0 opacity-5 pointer-events-none">
            <div className="absolute inset-0" 
                 style={{
                   backgroundImage: `
                     radial-gradient(circle at 25% 25%, #B45309 2px, transparent 2px),
                     radial-gradient(circle at 75% 75%, #D97706 2px, transparent 2px)
                   `,
                   backgroundSize: '50px 50px'
                 }} 
            />
          </div>
          
          {/* Main Content */}
          <main className="relative z-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
