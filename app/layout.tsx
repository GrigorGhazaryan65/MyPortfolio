import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
});
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Ghazaryan Web Studio | Modern Websites That Help Businesses Grow',
  description: 'I create fast, modern and conversion-focused websites for businesses using cutting-edge technologies and AI-powered workflows. Professional web development for small businesses, startups, and service companies.',
  keywords: ['web development', 'website design', 'business websites', 'landing pages', 'SEO', 'responsive design', 'AI-powered web solutions'],
  authors: [{ name: 'Ghazaryan Web Studio' }],
  openGraph: {
    title: 'Ghazaryan Web Studio | Modern Websites That Help Businesses Grow',
    description: 'I create fast, modern and conversion-focused websites for businesses using cutting-edge technologies and AI-powered workflows.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
