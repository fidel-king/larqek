import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const geistMono = Geist_Mono({ 
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'LARQEK - Laboratoire Régional Qualité des Eaux de Kankan',
  description: 'Le Laboratoire Régional Qualité des Eaux de Kankan assure le suivi et l\'analyse de la qualité des eaux en Haute Guinée. Services d\'analyse physico-chimique, microbiologique et surveillance environnementale.',
  keywords: ['LARQEK', 'qualité des eaux', 'Kankan', 'Guinée', 'analyse eau', 'environnement', 'laboratoire'],
  authors: [{ name: 'LARQEK' }],
  openGraph: {
    title: 'LARQEK - Laboratoire Régional Qualité des Eaux de Kankan',
    description: 'Suivi et analyse de la qualité des eaux en Haute Guinée',
    type: 'website',
    locale: 'fr_GN',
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
    <html lang="fr" className={`${inter.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
