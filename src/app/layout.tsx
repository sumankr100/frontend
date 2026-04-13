import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Neighborhood Library',
  description: 'A modern library management system',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="shell">
          <aside className="sidebar">
            <h1>LibFlow</h1>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link href="/" className="nav-item">Dashboard</Link>
              <Link href="/books" className="nav-item">Books</Link>
              <Link href="/members" className="nav-item">Members</Link>
              <Link href="/loans" className="nav-item">Loans</Link>
            </nav>
          </aside>
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
