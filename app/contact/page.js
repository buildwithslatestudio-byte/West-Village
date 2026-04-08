'use client'
import { useState, useRef } from 'react'
import { Phone, MapPin, Clock, Mail, CheckCircle, AlertCircle, Send } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

const hours = [
  { day: 'Monday – Friday', time: '9:00 AM – 5:30 PM', open: true },
  { day: 'Saturday', time: '10:00 AM – 4:00 PM', open: true },
  { day: 'Sunday', time: 'Closed', open: false },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'
  const formRef = useRef(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      // EmailJS integration — replace with your actual IDs
      // import emailjs from 'emailjs-com'
      // await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')

      // Simulated delay for demo
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setStatus('success')
      setForm({ name: '', email: '', phone: '', service: '', message: '' })
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 lg:px-12 bg-charcoal-900">
        <div className="max-w-7xl mx-auto">
          <AnimateOnScroll>
            <p className="section-label text-gold-400">Get in Touch</p>
            <h1 className="font-display text-5xl md:text-7xl font-light text-ivory-100 leading-tight mb-6">
              Visit Us or
              <br />
              <em className="text-gold-400 not-italic">Drop Us a Line</em>
            </h1>
            <div className="w-12 h-px bg-gold-400 my-8" />
            <p className="text-ivory-200/60 text-lg leading-relaxed max-w-lg">
              Whether you&apos;re planning a visit or have a quick question — we&apos;re always happy to hear from you.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 px-6 lg:px-12 bg-ivory-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Info Panel */}
          <div className="lg:col-span-2 space-y-10">
            <AnimateOnScroll>
              {/* Phone */}
              <div>
                <p className="section-label">Phone</p>
                <a
                  href="tel:+16466784009"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 border border-gold-400/40 flex items-center justify-center group-hover:bg-gold-400 transition-all duration-300">
                    <Phone size={16} className="text-gold-400 group-hover:text-charcoal-900 transition-colors" />
                  </div>
                  <div>
                    <div className="font-display text-2xl font-light text-charcoal-900 group-hover:text-gold-500 transition-colors">
                      (646) 678-4009
                    </div>
                    <div className="text-xs text-charcoal-700/50 tracking-wider">Click to call</div>
                  </div>
                </a>
              </div>

              {/* Address */}
              <div>
                <p className="section-label">Address</p>
                <a
                  href="https://maps.google.com/?q=535+Hudson+St,+New+York,+NY+10014"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 border border-gold-400/40 flex items-center justify-center group-hover:bg-gold-400 transition-all duration-300 mt-1 shrink-0">
                    <MapPin size={16} className="text-gold-400 group-hover:text-charcoal-900 transition-colors" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-light text-charcoal-900 group-hover:text-gold-500 transition-colors leading-snug">
                      535 Hudson Street<br />New York, NY 10014
                    </div>
                    <div className="text-xs text-charcoal-700/50 tracking-wider mt-1">West Village, Manhattan</div>
                  </div>
                </a>
              </div>

              {/* Hours */}
              <div>
                <p className="section-label">Hours</p>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 border border-gold-400/40 flex items-center justify-center mt-1 shrink-0">
                    <Clock size={16} className="text-gold-400" />
                  </div>
                  <div className="space-y-2">
                    {hours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between gap-6">
                        <span className="text-sm text-charcoal-700/70">{h.day}</span>
                        <span className={`text-sm font-medium ${h.open ? 'text-charcoal-900' : 'text-charcoal-700/40'}`}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <p className="section-label">Email</p>
                <a
                  href="mailto:info@westvillagetailors.com"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 border border-gold-400/40 flex items-center justify-center group-hover:bg-gold-400 transition-all duration-300">
                    <Mail size={16} className="text-gold-400 group-hover:text-charcoal-900 transition-colors" />
                  </div>
                  <div className="font-display text-lg font-light text-charcoal-900 group-hover:text-gold-500 transition-colors">
                    info@westvillagetailors.com
                  </div>
                </a>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <AnimateOnScroll delay={100}>
              <div className="bg-ivory-50 border border-charcoal-900/8 p-8 md:p-10">
                <h2 className="font-display text-3xl font-light text-charcoal-900 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-sm text-charcoal-700/50 mb-8">
                  We&apos;ll get back to you within 24 hours.
                </p>

                {status === 'success' && (
                  <div className="flex items-center gap-3 bg-green-50 border border-green-200 px-5 py-4 mb-6 text-green-700 text-sm">
                    <CheckCircle size={16} />
                    Thank you! Your message has been sent. We&apos;ll be in touch soon.
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex items-center gap-3 bg-red-50 border border-red-200 px-5 py-4 mb-6 text-red-700 text-sm">
                    <AlertCircle size={16} />
                    Something went wrong. Please try calling us at (646) 678-4009.
                  </div>
                )}

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs tracking-widest uppercase text-charcoal-700/60 font-medium block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full bg-white border border-charcoal-900/15 px-4 py-3 text-sm text-charcoal-900 placeholder-charcoal-700/30 focus:outline-none focus:border-gold-400 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="text-xs tracking-widest uppercase text-charcoal-700/60 font-medium block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-white border border-charcoal-900/15 px-4 py-3 text-sm text-charcoal-900 placeholder-charcoal-700/30 focus:outline-none focus:border-gold-400 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs tracking-widest uppercase text-charcoal-700/60 font-medium block mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="(212) 000-0000"
                        className="w-full bg-white border border-charcoal-900/15 px-4 py-3 text-sm text-charcoal-900 placeholder-charcoal-700/30 focus:outline-none focus:border-gold-400 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="text-xs tracking-widest uppercase text-charcoal-700/60 font-medium block mb-2">
                        Service Needed
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full bg-white border border-charcoal-900/15 px-4 py-3 text-sm text-charcoal-900 focus:outline-none focus:border-gold-400 transition-colors duration-200 appearance-none"
                      >
                        <option value="">Select a service…</option>
                        <option value="custom-suit">Custom Suit</option>
                        <option value="alterations">Alterations & Repairs</option>
                        <option value="wedding">Wedding Attire</option>
                        <option value="dress">Dress Tailoring</option>
                        <option value="jacket">Jacket & Coat</option>
                        <option value="shirt">Shirt & Blouse</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs tracking-widest uppercase text-charcoal-700/60 font-medium block mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your garment and what you need…"
                      className="w-full bg-white border border-charcoal-900/15 px-4 py-3 text-sm text-charcoal-900 placeholder-charcoal-700/30 focus:outline-none focus:border-gold-400 transition-colors duration-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary text-xs w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-3.5 h-3.5 border border-ivory-100/30 border-t-ivory-100 rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-xs text-charcoal-700/40 text-center">
                    Or call us directly at{' '}
                    <a href="tel:+16466784009" className="text-gold-400 hover:text-gold-500 transition-colors">
                      (646) 678-4009
                    </a>
                  </p>
                </form>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="px-6 lg:px-12 pb-28 bg-ivory-100">
        <div className="max-w-7xl mx-auto">
          <AnimateOnScroll>
            <div className="border border-charcoal-900/8 overflow-hidden">
              <iframe
                title="West Village Tailors Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.4!2d-74.006!3d40.7330!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259f33bea01b1%3A0xbedcce5e4d08cb8d!2s535%20Hudson%20St%2C%20New%20York%2C%20NY%2010014!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
