'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Scissors } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // All pages have dark hero backgrounds — navbar starts transparent over dark
  const isTransparentDark = !scrolled

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ivory-50/97 backdrop-blur-md border-b border-gold-400/20 shadow-sm'
          : 'bg-gradient-to-b from-charcoal-900/50 to-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">

        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 border border-gold-400 flex items-center justify-center transition-all duration-300 group-hover:bg-gold-400">
            <Scissors
              size={14}
              className="text-gold-400 group-hover:text-charcoal-900 transition-colors duration-300"
            />
          </div>
          <div>
            <div
              className={`font-display text-lg font-light tracking-wider leading-none transition-colors duration-300 ${
                isTransparentDark ? 'text-ivory-100' : 'text-charcoal-900'
              }`}
            >
              West Village Tailors
            </div>
            <div className="text-[10px] tracking-widest text-gold-400 uppercase font-medium">
              George & Mina
            </div>
          </div>
        </Link>

        {/* ── Desktop Nav ── */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs tracking-widest uppercase font-medium transition-all duration-300 relative group ${
                pathname === link.href
                  ? 'text-gold-400'
                  : isTransparentDark
                  ? 'text-ivory-100/75 hover:text-ivory-100'
                  : 'text-charcoal-700 hover:text-charcoal-900'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-gold-400 transition-all duration-300 ${
                  pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}

          {/* Call Now CTA */}
          <a
            href="tel:+16466784009"
            className={`text-xs tracking-widest uppercase font-medium px-6 py-3 transition-all duration-300 ${
              isTransparentDark
                ? 'bg-ivory-100 text-charcoal-900 hover:bg-gold-400 hover:text-charcoal-900'
                : 'bg-charcoal-900 text-ivory-100 hover:bg-gold-400 hover:text-charcoal-900'
            }`}
          >
            Call Now
          </a>
        </div>

        {/* ── Mobile Menu Toggle ── */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 transition-all duration-200 hover:scale-110 ${
            isTransparentDark ? 'text-ivory-100' : 'text-charcoal-900'
          }`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* ── Mobile Menu Drawer ── */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-charcoal-900/97 backdrop-blur-md border-t border-gold-400/20`}
      >
        <div className="px-6 py-6 flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-widest uppercase font-medium py-4 border-b border-ivory-200/10 flex items-center justify-between transition-colors duration-200 ${
                pathname === link.href
                  ? 'text-gold-400'
                  : 'text-ivory-200/80 hover:text-ivory-100'
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <span className="w-5 h-px bg-gold-400" />
              )}
            </Link>
          ))}

          <a
            href="tel:+16466784009"
            className="mt-6 bg-gold-400 text-charcoal-900 text-center text-xs tracking-widest uppercase font-medium py-4 hover:bg-gold-500 transition-colors duration-200"
          >
            Call Now: (646) 678-4009
          </a>
        </div>
      </div>
    </header>
  )
}
