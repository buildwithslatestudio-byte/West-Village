import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check, Phone } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata = {
  title: 'Services | Custom Tailoring & Alterations NYC',
  description: 'Explore our full range of tailoring services: custom suits, alterations, wedding attire, dress tailoring, and more. Serving New York City from 535 Hudson St.',
}

const services = [
  {
    title: 'Custom Suits',
    desc: 'A suit crafted entirely to your measurements is a statement unlike any other. From the choice of fabric to the cut of the lapel, every detail is decided by you — and perfected by us.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=700&q=85',
    features: ['Full body measurement session', 'Fabric selection consultation', '2–3 fitting sessions', 'Canvas or fused construction', 'Lifetime adjustment service'],
    price: 'Starting from $800',
  },
  {
    title: 'Alterations & Repairs',
    desc: 'Not every garment fits straight off the rack — and that\'s perfectly fine. Our skilled hands can reshape, resize, and restore any piece to make it fit like it was made for you.',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=700&q=85',
    features: ['Trouser & skirt hemming', 'Waist & seat adjustments', 'Sleeve shortening/lengthening', 'Zipper replacement', 'Patch & invisible mending'],
    price: 'Starting from $25',
  },
  {
    title: 'Wedding Attire',
    desc: 'Your wedding day deserves perfection. We work closely with brides, grooms, and bridal parties to ensure every outfit is tailored beautifully — down to the last button.',
    image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=700&q=85',
    features: ['Bridal gown alterations', 'Groom\'s suit tailoring', 'Bridesmaid dress fitting', 'Rush service available', 'Steaming & pressing included'],
    price: 'Starting from $150',
  },
  {
    title: 'Dress Tailoring',
    desc: 'From casual sundresses to elaborate evening gowns, we tailor every dress to your exact silhouette so you feel confident and beautiful in every setting.',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=700&q=85',
    features: ['Evening & cocktail dresses', 'Casual & everyday wear', 'Vintage & delicate fabrics', 'Custom hem styles', 'Structural adjustments'],
    price: 'Starting from $40',
  },
  {
    title: 'Jacket & Coat Tailoring',
    desc: 'Whether it\'s a blazer that needs a touch of refinement or a winter coat requiring a complete rework, our expertise with structured outerwear is second to none.',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&q=85',
    features: ['Shoulder & chest reshaping', 'Lining replacement', 'Button & trim updates', 'Length adjustments', 'Sleeve tapering'],
    price: 'Starting from $60',
  },
  {
    title: 'Shirt & Blouse Fitting',
    desc: 'A well-fitted shirt elevates any outfit. We take the guesswork out of collar gaps, boxy torsos, and billowing sleeves — ensuring your tops sit perfectly every time.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&q=85',
    features: ['Collar & cuff adjustments', 'Torso tapering', 'Dart additions', 'Back pleat modifications', 'French tuck optimization'],
    price: 'Starting from $30',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 lg:px-12 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1400&q=60"
            alt="Services background"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="section-label text-gold-400">Expert Craftsmanship</p>
          <h1 className="font-display text-5xl md:text-7xl font-light text-ivory-100 leading-tight mb-6">
            Our Tailoring
            <br />
            <em className="text-gold-400 not-italic">Services</em>
          </h1>
          <div className="w-12 h-px bg-gold-400 my-8" />
          <p className="text-ivory-200/60 text-lg leading-relaxed max-w-xl">
            From one-of-a-kind custom garments to precision alterations, 
            every service is delivered with the care and expertise that West Village 
            Tailors is known for.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 lg:px-12 bg-ivory-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 80}>
                <div className="group bg-ivory-50 border border-charcoal-900/8 hover:border-gold-400/40 overflow-hidden transition-all duration-400 hover:shadow-lg">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-charcoal-900/20 group-hover:bg-charcoal-900/10 transition-all duration-300" />
                  </div>
                  <div className="p-8">
                    <h2 className="font-display text-2xl font-light text-charcoal-900 mb-3">
                      {service.title}
                    </h2>
                    <p className="text-sm text-charcoal-700/60 leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-charcoal-700/70">
                          <Check size={13} className="text-gold-400 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between pt-4 border-t border-charcoal-900/8">
                      <span className="text-gold-500 text-sm font-medium">{service.price}</span>
                      <a
                        href="tel:+16466784009"
                        className="text-xs tracking-widest uppercase text-charcoal-700/60 hover:text-gold-400 transition-colors duration-200 flex items-center gap-1"
                      >
                        Book
                        <ArrowRight size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-12 bg-ivory-200">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateOnScroll>
            <p className="section-label">Get Started</p>
            <h2 className="section-title mb-6">
              Not Sure What You Need?
            </h2>
            <p className="text-charcoal-700/60 leading-relaxed mb-10">
              Just give us a call or stop by our studio. We'll assess your garment and 
              recommend exactly what it needs — no pressure, no guesswork.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:+16466784009" className="btn-primary text-xs">
                <Phone size={14} />
                Call Us: (646) 678-4009
              </a>
              <Link href="/contact" className="btn-outline text-xs">
                Find Us
                <ArrowRight size={14} />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
