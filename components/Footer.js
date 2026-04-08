import Link from 'next/link'
import { Scissors, Phone, MapPin, Clock, Instagram, Facebook } from 'lucide-react'

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

const services = [
  'Custom Suits',
  'Alterations & Repairs',
  'Wedding Attire',
  'Dress Tailoring',
  'Jacket Fitting',
  'Trouser Hemming',
]

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-ivory-200">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 border border-gold-400 flex items-center justify-center">
                <Scissors size={14} className="text-gold-400" />
              </div>
              <div>
                <div className="font-display text-lg font-light text-ivory-100 leading-none">
                  West Village Tailors
                </div>
                <div className="text-[10px] tracking-widest text-gold-400 uppercase font-medium">
                  George & Mina
                </div>
              </div>
            </div>
            <p className="text-sm text-ivory-200/60 leading-relaxed mb-6">
              Bringing the art of fine tailoring to New York City's West Village since 2010. 
              Every stitch, a commitment to excellence.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 border border-ivory-200/20 flex items-center justify-center text-ivory-200/50 hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
              >
                <Instagram size={15} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 border border-ivory-200/20 flex items-center justify-center text-ivory-200/50 hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-gold-400 mb-6 font-medium">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory-200/60 hover:text-ivory-100 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-gold-400/40 group-hover:w-6 group-hover:bg-gold-400 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-gold-400 mb-6 font-medium">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s} className="text-sm text-ivory-200/60 flex items-center gap-2">
                  <span className="w-1 h-1 bg-gold-400/50 rounded-full" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-gold-400 mb-6 font-medium">
              Visit Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <span className="text-sm text-ivory-200/60 leading-relaxed">
                  535 Hudson St<br />
                  New York, NY 10014
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-gold-400 shrink-0" />
                <a
                  href="tel:+16466784009"
                  className="text-sm text-ivory-200/60 hover:text-gold-400 transition-colors duration-200"
                >
                  (646) 678-4009
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <div className="text-sm text-ivory-200/60 leading-relaxed">
                  <div>Mon–Fri: 9:00 AM – 5:30 PM</div>
                  <div>Saturday: 10:00 AM – 4:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory-200/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ivory-200/30 tracking-wider">
            © {new Date().getFullYear()} West Village Tailors. All rights reserved.
          </p>
          <p className="text-xs text-ivory-200/30 tracking-wider">
            Website by{' '}
            <span className="text-gold-400/70 hover:text-gold-400 transition-colors cursor-default">
              Slate Studio
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
