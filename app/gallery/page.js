import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata = {
  title: 'Gallery | Our Tailoring Work | West Village Tailors',
  description: 'Browse our portfolio of custom suits, elegant alterations, and bespoke garments crafted at West Village Tailors in New York City.',
}

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=85',
    alt: 'Custom bespoke suit',
    category: 'Custom Suits',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=85',
    alt: 'Tailoring detail close-up',
    category: 'Craftsmanship',
  },
  {
    src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=85',
    alt: 'Jacket fitting',
    category: 'Jacket Fitting',
  },
  {
    src: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=85',
    alt: 'Shirt alteration',
    category: 'Alterations',
  },
  {
    src: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=85',
    alt: 'Evening dress fitting',
    category: 'Dress Tailoring',
    span: 'md:col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=85',
    alt: 'Professional suit',
    category: 'Custom Suits',
  },
  {
    src: 'https://images.unsplash.com/photo-1512353087810-25dfcd100962?w=600&q=85',
    alt: 'Fabric selection',
    category: 'Fabric & Material',
  },
  {
    src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=600&q=85',
    alt: 'Wedding attire',
    category: 'Wedding Attire',
  },
  {
    src: 'https://images.unsplash.com/photo-1605289982774-9a6fef564df8?w=600&q=85',
    alt: 'Tailor studio',
    category: 'Our Studio',
  },
  {
    src: 'https://images.unsplash.com/photo-1535207010348-71e47296838a?w=600&q=85',
    alt: 'Sewing detail',
    category: 'Craftsmanship',
  },
  {
    src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=85',
    alt: 'Fashion tailoring',
    category: 'Fashion',
    span: 'md:col-span-2',
  },
]

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-16 px-6 lg:px-12 bg-ivory-100">
        <div className="max-w-7xl mx-auto">
          <AnimateOnScroll>
            <p className="section-label">Portfolio</p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h1 className="font-display text-5xl md:text-7xl font-light text-charcoal-900 leading-tight">
                Our Work,
                <br />
                <em className="text-gold-400 not-italic">Our Craft</em>
              </h1>
              <p className="text-charcoal-700/60 max-w-xs leading-relaxed text-sm md:text-base">
                A curated look at some of our finest work — each piece a story of 
                transformation and meticulous attention to detail.
              </p>
            </div>
            <div className="divider-gold mt-8" />
          </AnimateOnScroll>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 lg:px-12 pb-28 bg-ivory-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[280px]">
            {galleryImages.map((img, i) => (
              <AnimateOnScroll key={i} delay={i * 60} className={img.span || ''}>
                <div className="relative w-full h-full overflow-hidden group">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/50 transition-all duration-400 flex items-end p-6">
                    <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                      <div className="text-xs tracking-widest uppercase text-gold-400 font-medium mb-1">
                        {img.category}
                      </div>
                      <div className="text-ivory-100 text-sm font-light">{img.alt}</div>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-12 bg-charcoal-900">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateOnScroll>
            <p className="section-label text-gold-400">Your Turn</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-ivory-100 leading-tight mb-6">
              Ready for Your Own
              <br />
              <em className="text-gold-400 not-italic">Transformation?</em>
            </h2>
            <p className="text-ivory-200/50 leading-relaxed mb-10">
              Book a consultation with George & Mina and experience the West Village 
              Tailors difference for yourself.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:+16466784009" className="btn-gold text-xs">
                Call (646) 678-4009
              </a>
              <Link href="/contact" className="btn-outline border-ivory-200/20 text-ivory-200 hover:bg-ivory-100 hover:text-charcoal-900 text-xs">
                Get Directions
                <ArrowRight size={14} />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
