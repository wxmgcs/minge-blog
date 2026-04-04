import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Minge Blog',
  description: 'A Next.js MDX blog',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <div className="min-h-screen">
          <header className="border-b">
            <div className="container mx-auto px-4 py-6">
              <h1 className="text-2xl font-bold">
                <a href="/">Minge Blog</a>
              </h1>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
          <footer className="border-t mt-auto">
            <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
              © 2026 Minge Blog
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
