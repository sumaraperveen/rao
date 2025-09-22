import './globals.css'
import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Math Academy',
  description: 'Learn math with us!',
}

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <header className="bg-blue-100 shadow p-4">
          <nav className="max-w-6xl mx-auto flex gap-6">
            <Link href="/" className="text-blue-700 font-medium">Home</Link>
            <Link href="/about" className="text-blue-700 font-medium">About</Link>
            <Link href="/contact" className="text-blue-700 font-medium">Contact</Link>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  )
}

export default RootLayout
