import Link from 'next/link'
import Image from 'next/image'
import { Phone, MapPin, ArrowRight, Star, Scissors, Award, Clock, Heart } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata = {
  title: 'West Village Tailors | Expert Tailoring in New York City',
  description: 'George & Mina bring decades of tailoring expertise to the West Village. Custom suits, alterations, wedding attire, and more. Visit us at 535 Hudson St, NYC.',
}

const services = [
  {
    title: 'Custom Suits',
    desc: 'Bespoke suits crafted to your exact measurements and style preferences.',
    icon: '🧵',
  },
  {
    title: 'Alterations',
    desc: 'Expert alterations on any garment — from simple hems to complete restyling.',
    icon: '✂️',
  },
  {
    title: 'Wedding Attire',
    desc: 'Make your special day perfect with tailored bridal and formal wear.',
    icon: '💍',
  },
  {
    title: 'Dress Tailoring',
    desc: 'From everyday wear to evening gowns, perfectly fitted to your figure.',
    icon: '👗',
  },
]

const whyUs = [
  {
    icon: Award,
    title: '5-Star Rated',
    desc: 'Consistently rated 5 stars by our loyal New York customers.',
  },
  {
    icon: Scissors,
    title: 'Master Craftspeople',
    desc: 'George & Mina bring decades of tailoring knowledge to every garment.',
  },
  {
    icon: Heart,
    title: 'Personal Service',
    desc: 'Family-owned and operated — you\'re always treated like a neighbor.',
  },
  {
    icon: Clock,
    title: 'Quick Turnaround',
    desc: 'We respect your time with efficient service without sacrificing quality.',
  },
]

const testimonials = [
  {
    text: 'Great service — the owners are incredibly friendly and knowledgeable in their craft. I couldn\'t have asked for a better experience.',
    author: 'Sarah M.',
    location: 'West Village, NYC',
    stars: 5,
  },
  {
    text: 'They gave me an easy, elegant solution to a clothing issue I had no idea how to tackle. Absolute professionals.',
    author: 'James T.',
    location: 'Manhattan, NYC',
    stars: 5,
  },
  {
    text: 'The quality of work here is exceptional. George and Mina truly care about every detail — my suit fits perfectly now.',
    author: 'David K.',
    location: 'Chelsea, NYC',
    stars: 5,
  },
]

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=85"
            alt="Tailoring atelier"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-charcoal-900/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/80 via-charcoal-900/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-8 animate-fade-in">
              <div className="w-8 h-px bg-gold-400" />
              <span className="text-gold-400 text-xs tracking-ultra-wide uppercase font-medium">
                New York City · Since 2010
              </span>
            </div>

            <h1
              className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-ivory-100 leading-[1.05] mb-8"
              style={{ animationDelay: '0.1s' }}
            >
              The Art of
              <br />
              <em className="text-gold-400 not-italic">Perfect Fit</em>
            </h1>

            <p className="text-ivory-200/80 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-lg">
              George & Mina have been crafting perfectly fitted garments for New Yorkers 
              since 2010. From bespoke suits to delicate alterations — every stitch matters.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="tel:+16466784009" className="btn-gold gap-2 text-xs">
                <Phone size={15} />
                (646) 678-4009
              </a>
              <Link href="/services" className="btn-outline border-ivory-100 text-ivory-100 hover:bg-ivory-100 hover:text-charcoal-900 text-xs">
                Our Services
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="flex items-center gap-2 mt-10">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-gold-400 text-gold-400" />
                ))}
              </div>
              <span className="text-ivory-200/70 text-sm">
                5.0 · 395 Google Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-gold-400 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ─── SERVICES PREVIEW ─── */}
      <section className="py-28 px-6 lg:px-12 bg-ivory-100">
        <div className="max-w-7xl mx-auto">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <p className="section-label">What We Do</p>
              <h2 className="section-title">
                Tailoring Services
                <br />
                <em className="text-gold-400 not-italic">for Every Occasion</em>
              </h2>
              <div className="divider-gold mx-auto" />
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 100}>
                <div className="group p-8 border border-charcoal-900/10 hover:border-gold-400 bg-ivory-50 hover:bg-white transition-all duration-400 cursor-default">
                  <div className="text-3xl mb-5">{service.icon}</div>
                  <h3 className="font-display text-xl font-light text-charcoal-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-charcoal-700/60 leading-relaxed">
                    {service.desc}
                  </p>
                  <div className="w-6 h-px bg-gold-400 mt-6 transition-all duration-300 group-hover:w-12" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll delay={400}>
            <div className="text-center mt-12">
              <Link href="/services" className="btn-outline text-xs">
                View All Services
                <ArrowRight size={14} />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ─── ABOUT STRIP ─── */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-80 lg:h-auto min-h-[480px]">
            <Image
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=85"
              alt="George and Mina, master tailors"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="bg-charcoal-900 p-12 lg:p-20 flex flex-col justify-center">
            <AnimateOnScroll>
              <p className="section-label text-gold-400">Our Story</p>
              <h2 className="font-display text-4xl lg:text-5xl font-light text-ivory-100 leading-tight mb-6">
                Craftsmanship
                <br />
                <em className="text-gold-400 not-italic">Runs in the Family</em>
              </h2>
              <div className="w-10 h-px bg-gold-400 mb-8" />
              <p className="text-ivory-200/60 text-base leading-relaxed mb-8">
                George and Mina have spent decades perfecting the art of tailoring. 
                Tucked away in the heart of the West Village, their atelier is a place 
                where quality craftsmanship meets genuine hospitality.
              </p>
              <Link href="/about" className="btn-gold text-xs self-start">
                Our Story
                <ArrowRight size={14} />
              </Link>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-28 px-6 lg:px-12 bg-ivory-200">
        <div className="max-w-7xl mx-auto">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <p className="section-label">Our Promise</p>
              <h2 className="section-title">
                Why New Yorkers
                <br />
                <em className="text-gold-400 not-italic">Choose Us</em>
              </h2>
              <div className="divider-gold mx-auto" />
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 100}>
                <div className="text-center group">
                  <div className="w-14 h-14 border border-gold-400/40 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold-400 transition-all duration-300">
                    <item.icon size={20} className="text-gold-400 group-hover:text-charcoal-900 transition-colors duration-300" />
                  </div>
                  <h3 className="font-display text-xl font-light text-charcoal-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal-700/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-28 px-6 lg:px-12 bg-ivory-100">
        <div className="max-w-7xl mx-auto">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <p className="section-label">Client Reviews</p>
              <h2 className="section-title">
                What Our Clients
                <br />
                <em className="text-gold-400 not-italic">Are Saying</em>
              </h2>
              <div className="divider-gold mx-auto" />
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimateOnScroll key={i} delay={i * 120}>
                <div className="p-8 bg-ivory-50 border border-charcoal-900/8 hover:border-gold-400/30 transition-all duration-300 group">
                  <div className="flex mb-5">
                    {[...Array(t.stars)].map((_, j) => (
                      <Star key={j} size={13} className="fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <blockquote className="font-display text-lg font-light text-charcoal-800 italic leading-relaxed mb-6">
                    "{t.text}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gold-400/20 rounded-full flex items-center justify-center">
                      <span className="text-gold-500 text-sm font-medium">
                        {t.author[0]}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-charcoal-900">{t.author}</div>
                      <div className="text-xs text-charcoal-700/50">{t.location}</div>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ─── GALLERY PREVIEW ─── */}
      <section className="py-28 px-6 lg:px-12 bg-ivory-200">
        <div className="max-w-7xl mx-auto">
          <AnimateOnScroll>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <p className="section-label">Our Work</p>
                <h2 className="section-title">
                  A Glimpse of
                  <br />
                  <em className="text-gold-400 not-italic">Our Craft</em>
                </h2>
              </div>
              <Link href="/gallery" className="btn-outline text-xs self-start md:self-auto">
                Full Gallery
                <ArrowRight size={14} />
              </Link>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80',
              'https://images.unsplash.com/photo-1512353087810-25dfcd100962?w=600&q=80',
              'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80',
              'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
            ].map((src, i) => (
              <AnimateOnScroll key={i} delay={i * 80}>
                <div className="relative aspect-square overflow-hidden group">
                  <Image
                    src={src}
                    alt={`Gallery image ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/30 transition-all duration-300" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT CTA ─── */}
      <section className="py-28 px-6 lg:px-12 bg-charcoal-900 texture-overlay">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <AnimateOnScroll>
            <p className="section-label text-gold-400">Ready to Begin?</p>
            <h2 className="font-display text-4xl md:text-6xl font-light text-ivory-100 leading-tight mb-6">
              Let's Create Something
              <br />
              <em className="text-gold-400 not-italic">Extraordinary</em>
            </h2>
            <div className="w-12 h-px bg-gold-400 mx-auto my-8" />
            <p className="text-ivory-200/60 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Whether you need a bespoke suit or a simple alteration, we're here to help. 
              Visit us in the West Village or give us a call.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:+16466784009" className="btn-gold text-xs">
                <Phone size={15} />
                Call (646) 678-4009
              </a>
              <Link href="/contact" className="btn-outline border-ivory-200/30 text-ivory-200 hover:bg-ivory-100 hover:text-charcoal-900 text-xs">
                Get Directions
                <MapPin size={14} />
              </Link>
            </div>
            <div className="flex items-center justify-center gap-2 mt-8">
              <MapPin size={14} className="text-gold-400" />
              <span className="text-ivory-200/50 text-sm">
                535 Hudson St, New York, NY 10014
              </span>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
