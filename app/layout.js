import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingButtons from '@/components/FloatingButtons'

export const metadata = {
  title: {
    default: 'West Village Tailors | George & Mina | New York',
    template: '%s | West Village Tailors',
  },
  description: 'West Village Tailors – George & Mina. Expert custom tailoring, alterations, and bespoke suits in New York City. Located at 535 Hudson St, NYC. 5-star rated tailor.',
  keywords: ['tailor NYC', 'custom suits New York', 'alterations West Village', 'bespoke tailoring Manhattan', 'West Village Tailors', 'George Mina tailor'],
  authors: [{ name: 'West Village Tailors' }],
  creator: 'Slate Studio',
  openGraph: {
    title: 'West Village Tailors | George & Mina',
    description: 'Expert custom tailoring, alterations, and bespoke suits in New York City.',
    url: 'https://westvillagetailors.com',
    siteName: 'West Village Tailors',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-ivory-100 text-charcoal-900 font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  )
}
