import './globals.css'
import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { AuthProvider } from '@/lib/auth-context'

export const metadata: Metadata = {
  title: '369 Treaty',
  description: 'Human-AI Peace Treaty - A Living Document',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <AuthProvider>
          <div className="flex">
            <Navigation />
            <main className="flex-1 p-8 ml-64">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
