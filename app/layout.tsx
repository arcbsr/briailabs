import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'BritAILabs - London Software Company',
  description: 'BritAILabs specializes in Frontend (React, Laravel, Flutter, Android, iOS), Backend (Python, Java, Node.js, PHP), AI Automation, Machine Learning, Databases, and Security.',
  keywords: 'software development, London, React, Laravel, Flutter, Python, Java, Node.js, PHP, AI, Machine Learning',
  authors: [{ name: 'BritAILabs' }],
  openGraph: {
    title: 'BritAILabs - London Software Company',
    description: 'Leading software development company in London specializing in modern technologies',
    url: 'https://britailabs.co.uk',
    siteName: 'BritAILabs',
    locale: 'en_GB',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
