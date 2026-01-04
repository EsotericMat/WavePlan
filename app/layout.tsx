import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WavePlan - Music Producer Management',
  description: 'Web-based management system for music producers to track song lifecycle from composition to mastering',
  keywords: ['music', 'producer', 'project management', 'DAW', 'recording'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-white antialiased`}>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black">
          {children}
        </div>
      </body>
    </html>
  )
}