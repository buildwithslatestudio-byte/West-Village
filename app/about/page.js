import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata = {
  title: 'About Us | George & Mina — West Village Tailors',
  description: 'Learn the story of George & Mina, master tailors serving New York City\'s West Village with unparalleled craftsmanship, passion, and personal care since 2010.',
}

const values = [
  {
    title: 'Craftsmanship First',
    desc: 'Every stitch is placed with intention. We never rush a garment — because quality takes the time it takes.',
  },
  {
    title: 'Personal Relationships',
    desc: 'We remember our clients, their preferences, and their stories. You\'re not a ticket number here.',
  },
  {
    title: 'Honest Advice',
    desc: 'We\'ll tell you what a garment truly needs — even if that means a simpler solution than you expected.',
  },
  {
    title: 'Lifelong Learning',
    desc: 'Fashion evolves. We stay current with modern techniques while honouring time-tested craft traditions.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-0 overflow-hidden bg-ivory-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            <div className="pb-16">
              <p className="section-label">Our Story</p>
              <h1 className="font-display text-5xl md:text-7xl font-light text-charcoal-900 leading-tight mb-6">
                Meet George
                <br />
                <em className="text-gold-400 not-italic">& Mina</em>
              </h1>
              <div className="divider-gold" />
              <p className="text-charcoal-700/70 text-lg leading-relaxed">
                Two master tailors. One vision: to bring genuine craftsmanship back to the heart of New York City.
              </p>
            </div>
            <div className="relative h-80 lg:h-[520px]">
              <Image
                src="https://lh3.googleusercontent.com/p/AF1QipNDyJkltVit0wAmHqpgGoJ30XE8_3ahFTTAGS0M=s1360-w1360-h1020-rw"
                alt="Tailoring studio interior"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-28 px-6 lg:px-12 bg-ivory-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll>
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=85"
                  alt="Fine tailoring detail"
                  width={600}
                  height={700}
                  className="object-cover w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-gold-400 p-8 hidden lg:block">
                  <div className="text-center">
                    <div className="font-display text-4xl font-light text-charcoal-900">15+</div>
                    <div className="text-xs tracking-widest uppercase text-charcoal-800 font-medium">Years of Excellence</div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={150}>
              <div>
                <p className="section-label">Who We Are</p>
                <h2 className="section-title mb-8">
                  A Family Built on
                  <br />
                  <em className="text-gold-400 not-italic">Dedication</em>
                </h2>

                <div className="space-y-5 text-charcoal-700/70 text-base leading-relaxed">
                  <p>
                    West Village Tailors was born from a simple belief: that everyone deserves clothes that fit beautifully. 
                    George and Mina, husband and wife, opened their studio on Hudson Street over a decade ago with nothing 
                    more than their expertise, their tools, and an unwavering dedication to their craft.
                  </p>
                  <p>
                    George apprenticed under a master tailor in Europe before bringing his skills to the United States. 
                    Mina, equally trained and talented, specializes in delicate fabrics and women's wear. Together, 
                    they complement each other perfectly — and their clients feel it in every fitting.
                  </p>
                  <p>
                    Today, they serve a loyal clientele of New Yorkers who know that the best-kept tailoring secret 
                    in the West Village is just around the corner at 535 Hudson Street.
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-10 p-6 bg-ivory-200 border-l-2 border-gold-400">
                  <div className="flex shrink-0">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <p className="text-sm text-charcoal-700/70 italic">
                    "Rated 5.0 stars across 395 Google Reviews — a testament to years of trust."
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 px-6 lg:px-12 bg-charcoal-900">
        <div className="max-w-7xl mx-auto">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <p className="section-label text-gold-400">What Drives Us</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-ivory-100 leading-tight">
                Our Core
                <br />
                <em className="text-gold-400 not-italic">Values</em>
              </h2>
              <div className="divider-gold mx-auto" />
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <AnimateOnScroll key={v.title} delay={i * 100}>
                <div className="border border-ivory-200/10 p-8 hover:border-gold-400/40 transition-all duration-300">
                  <div className="w-6 h-px bg-gold-400 mb-6" />
                  <h3 className="font-display text-xl font-light text-ivory-100 mb-4">
                    {v.title}
                  </h3>
                  <p className="text-sm text-ivory-200/50 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-12 bg-ivory-100">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateOnScroll>
            <p className="section-label">Visit Us</p>
            <h2 className="section-title mb-6">
              Come See Us in the
              <br />
              <em className="text-gold-400 not-italic">West Village</em>
            </h2>
            <p className="text-charcoal-700/60 leading-relaxed mb-10">
              Our studio is open Monday through Saturday. Drop in or give us a call — 
              we'd love to meet you and talk about your garment.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-xs">
                Get Directions
                <ArrowRight size={14} />
              </Link>
              <Link href="/services" className="btn-outline text-xs">
                Our Services
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
