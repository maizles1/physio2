'use client'

import { useState } from 'react'
import Link from 'next/link'
import { seoConfig, getContactEmailTo, getContactPhoneTel } from '@/config/seo.config'
import { gtag } from './GoogleAnalytics'
import { toast } from '@/lib/toast'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { INK, PAPER, YELLOW, display } from '@/components/home/boldTheme'

export default function Footer() {
  const phoneNumber = seoConfig.contact.phone
  const phoneTel = getContactPhoneTel()
  const whatsappNumber = '972508838982'
  const whatsappMessage = encodeURIComponent('שלום, אני מעוניין/ת לקבוע תור')
  const address = 'יקינטון 3, מרכז כלניות, אשדוד'
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterLoading, setNewsletterLoading] = useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const email = newsletterEmail.trim()
    if (!email || newsletterLoading) return
    setNewsletterLoading(true)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        toast.error(data?.error || 'שגיאה בהרשמה. נסו שוב.')
        return
      }
      if (data.message === 'already_subscribed') {
        toast.info('כתובת המייל כבר רשומה אצלנו.')
      } else {
        toast.success('נרשמתם בהצלחה לעדכונים.')
        setNewsletterEmail('')
      }
    } catch {
      toast.error('שגיאה בהרשמה. נסו שוב.')
    } finally {
      setNewsletterLoading(false)
    }
  }

  const quickLinks = [
    { href: '/', label: 'דף בית' },
    { href: '/about', label: 'אודות הקליניקה' },
    { href: '/services', label: 'השירותים שלנו' },
    { href: '/meuhedet', label: 'פציעות ספורט – מאוחדת' },
    { href: '/vertigo-ashdod', label: 'טיפול בורטיגו וסחרחורות' },
    { href: '/misrad-habitachon', label: 'פיזיותרפיה לזכאי משרד הביטחון' },
    { href: '/blog', label: 'בלוג ומאמרים' },
    { href: '/testimonials', label: 'המלצות מטופלים' },
    { href: '/faq', label: 'שאלות נפוצות' },
  ]
  const serviceLinks = [
    { href: '/services/back-pain-ashdod', label: 'טיפול בכאבי גב' },
    { href: '/services/shoulder-pain-ashdod', label: 'טיפול בכאבי כתף' },
    { href: '/services/neck-pain-ashdod', label: 'טיפול בכאבי צוואר' },
    { href: '/services/knee-pain-ashdod', label: 'טיפול בכאבי ברך' },
    { href: '/services/post-surgery-ashdod', label: 'שיקום לאחר ניתוחים' },
    { href: '/services/tmj-ashdod', label: 'טיפול במפרק הלסת' },
    { href: '/services/home-visits-ashdod', label: 'ביקורי בית באשדוד' },
    { href: '/services/sports-injuries-ashdod', label: 'פציעות ספורט וליווי ספורטאים' },
  ]
  const headingStyle = { color: PAPER, fontSize: '1.9rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 } as const
  const linkClass = 'hover:underline underline-offset-4 transition-colors'
  const muted = 'rgba(243,238,229,0.78)'

  return (
    <footer style={{ background: INK, color: PAPER }}>
      {/* Brand band */}
      <div className="border-b" style={{ borderColor: 'rgba(243,238,229,0.15)' }}>
        <div className="container mx-auto px-5 py-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className={`${display.className} leading-[0.9]`} style={{ fontSize: 'clamp(3rem, 9vw, 5rem)', color: PAPER }}>
              פיזיותרפיה.פלוס
            </div>
            <div className={`${display.className} leading-none mt-1`} style={{ fontSize: 'clamp(1.8rem, 5vw, 2.6rem)', color: YELLOW }}>
              שיקום ברמה אולימפית. באשדוד.
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                try {
                  gtag.event('whatsapp_click', 'engagement', 'footer')
                } catch {
                  // ignore
                }
              }}
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 font-extrabold text-[#14161F] shadow-[4px_4px_0_#FFD23F]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              כתבו לנו ב-WhatsApp
            </a>
            <a
              href={`tel:${phoneTel}`}
              onClick={() => {
                try {
                  gtag.clickToCall(phoneNumber)
                } catch {
                  // ignore
                }
              }}
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#F3EEE5] px-5 py-3 font-bold"
              style={{ color: PAPER }}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {phoneNumber}
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h2 className={`${display.className} m-0! mb-4!`} style={headingStyle}>
              אודות הקליניקה
            </h2>
            <p className="m-0! mb-4!" style={{ color: muted, fontSize: '0.95rem', lineHeight: 1.75 }}>
              מכון פיזיותרפיה פרטי באשדוד, בניהולו הקליני של אנדריי מייזלס (M.Sc), לשעבר פיזיותרפיסט נבחרת ישראל בג׳ודו. אבחון
              מדויק, מדידות כוח ותוכנית שיקום אקטיבית.
            </p>
            {(seoConfig.social?.facebook || seoConfig.social?.instagram) && (
              <div className="flex gap-3">
                {seoConfig.social?.facebook && (
                  <a
                    href={seoConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="פייסבוק - בקר בדף שלנו בפייסבוק"
                    className="w-10 h-10 flex items-center justify-center hover:opacity-80 transition-opacity"
                    style={{ background: YELLOW, color: INK }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                )}
                {seoConfig.social?.instagram && (
                  <a
                    href={seoConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="אינסטגרם - בקר בפרופיל שלנו באינסטגרם"
                    className="w-10 h-10 flex items-center justify-center hover:opacity-80 transition-opacity"
                    style={{ background: YELLOW, color: INK }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick links */}
          <div>
            <h2 className={`${display.className} m-0! mb-4!`} style={headingStyle}>
              קישורים מהירים
            </h2>
            <ul className="list-none m-0! p-0! space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href} className="m-0!">
                  <Link href={l.href} className={linkClass} style={{ color: muted }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className={`${display.className} m-0! mb-4!`} style={headingStyle}>
              השירותים שלנו
            </h2>
            <ul className="list-none m-0! p-0! space-y-2">
              {serviceLinks.map((l) => (
                <li key={l.href} className="m-0!">
                  <Link href={l.href} className={linkClass} style={{ color: muted }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className={`${display.className} m-0! mb-4!`} style={headingStyle}>
              יצירת קשר
            </h2>
            <ul className="list-none m-0! p-0! space-y-3 text-[0.95rem]">
              <li className="m-0! flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: YELLOW }} aria-hidden="true" />
                <div>
                  <div style={{ color: PAPER }}>{address}</div>
                  <div className="mt-1 text-sm" style={{ color: PAPER, opacity: 0.85 }}>
                    מטופלים מאשדוד, גן יבנה, יבנה, אשקלון ובאר טוביה
                  </div>
                  <div className="mt-1 flex gap-5">
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=31.783106159195388,34.65489203389065"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1.5 text-sm font-bold underline underline-offset-4"
                      style={{ color: YELLOW }}
                      aria-label="נווט עם Google Maps"
                    >
                      Google Maps
                    </a>
                    <a
                      href="https://waze.com/ul?q=31.783106159195388,34.65489203389065&navigate=yes"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1.5 text-sm font-bold underline underline-offset-4"
                      style={{ color: YELLOW }}
                      aria-label="נווט עם Waze"
                    >
                      Waze
                    </a>
                  </div>
                </div>
              </li>
              <li className="m-0! flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" style={{ color: YELLOW }} aria-hidden="true" />
                <a
                  href={`tel:${phoneTel}`}
                  onClick={() => {
                    try {
                      gtag.clickToCall(phoneNumber)
                    } catch (error) {
                      if (process.env.NODE_ENV === 'development') {
                        console.warn('Google Analytics tracking failed:', error)
                      }
                    }
                  }}
                  className={linkClass}
                  style={{ color: PAPER }}
                >
                  {phoneNumber}
                </a>
              </li>
              {seoConfig.contact.email && (
                <li className="m-0! flex items-center gap-3">
                  <Mail className="w-5 h-5 flex-shrink-0" style={{ color: YELLOW }} aria-hidden="true" />
                  <a
                    href={`mailto:${getContactEmailTo()}?subject=${encodeURIComponent('פנייה מאתר פיזיותרפיה.פלוס')}`}
                    onClick={() => {
                      try {
                        gtag.event('email_click', 'engagement', 'footer')
                      } catch {
                        // ignore
                      }
                    }}
                    className={linkClass}
                    style={{ color: PAPER }}
                    aria-label={`שלח אימייל ל-${seoConfig.contact.email}`}
                  >
                    {seoConfig.contact.email}
                  </a>
                </li>
              )}
              <li className="m-0! flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: YELLOW }} aria-hidden="true" />
                <div style={{ color: PAPER }}>
                  ראשון–חמישי:{' '}
                  <span dir="ltr" className="inline-block">
                    08:00–20:00
                  </span>
                  <br />
                  שישי:{' '}
                  <span dir="ltr" className="inline-block">
                    08:00–14:00
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter signup */}
        <div className="border-t mt-10 pt-8" style={{ borderColor: 'rgba(243,238,229,0.15)' }}>
          <h2 className={`${display.className} m-0! mb-4!`} style={headingStyle}>
            עדכונים ומאמרים חדשים
          </h2>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="כתובת המייל שלכם"
              required
              disabled={newsletterLoading}
              className="flex-1 rounded-md border-2 border-[#F3EEE5] bg-transparent px-4 py-2.5 text-sm text-[#F3EEE5] placeholder-[#F3EEE5]/60 focus:border-[#FFD23F] outline-none disabled:opacity-70"
              aria-label="כתובת מייל להרשמה לעדכונים"
            />
            <button
              type="submit"
              disabled={newsletterLoading}
              className="rounded-md bg-[#FFD23F] text-[#14161F] font-extrabold px-6 py-2.5 text-sm min-h-[44px] disabled:opacity-70 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
            >
              {newsletterLoading ? 'שולח...' : 'הרשמה'}
            </button>
          </form>
        </div>

        {/* Bottom bar */}
        <div className="border-t mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm" style={{ borderColor: 'rgba(243,238,229,0.15)' }}>
          <div style={{ color: muted }}>© {new Date().getFullYear()} פיזיותרפיה.פלוס. כל הזכויות שמורות.</div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/ru" lang="ru" hrefLang="ru" className={linkClass} style={{ color: muted }}>
              Русский
            </Link>
            <Link href="/en" lang="en" hrefLang="en" className={linkClass} style={{ color: muted }}>
              English
            </Link>
            <Link href="/accessibility" className={linkClass} style={{ color: muted }}>
              הצהרת נגישות
            </Link>
            <Link href="/privacy" className={linkClass} style={{ color: muted }}>
              מדיניות פרטיות
            </Link>
            <Link href="/terms" className={linkClass} style={{ color: muted }}>
              תנאי שימוש
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
