'use client'

import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import LeadForm from '@/components/LeadForm'
import MeuhedetContactLink from '@/components/MeuhedetContactLink'
import { gtag } from '@/components/GoogleAnalytics'
import {
  BoldBreadcrumbs,
  BoldCtaRow,
  BoldHeading,
  BoldSection,
  BoldTitle,
  INK,
  SURFACES,
  YELLOW,
  display,
} from '@/components/home/boldTheme'
import { seoConfig, getContactEmailTo, getContactPhoneTel } from '@/config/seo.config'

const phoneNumber = seoConfig.contact.phone
const phoneTel = getContactPhoneTel()
const whatsappNumber = '972508838982'
const whatsappMessage = encodeURIComponent('שלום, אני מעוניין/ת לקבוע תור')
const address = 'יקינטון 3, מרכז כלניות, אשדוד'
const mapsDestination = '31.783106159195388,34.65489203389065'
const googleMapsHref = `https://www.google.com/maps/dir/?api=1&destination=${mapsDestination}`
const wazeHref = `https://waze.com/ul?q=${mapsDestination}&navigate=yes`
const emailHref = `mailto:${getContactEmailTo()}?subject=${encodeURIComponent('פנייה מאתר פיזיותרפיה.פלוס')}`

const paper = SURFACES.paper
const cardStyle = { borderColor: INK, boxShadow: `4px 4px 0 ${INK}`, background: '#fff' }

function trackEmail(label: string) {
  try {
    gtag.event('email_click', 'engagement', label)
  } catch {
    // ignore
  }
}

/** One clinic-detail card: yellow icon square, title, body. */
function DetailCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 rounded-md border-2 p-5" style={cardStyle}>
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center border-2" style={{ background: YELLOW, borderColor: INK }}>
        {icon}
      </div>
      <div className="min-w-0">
        <h3 className="m-0! mb-1!" style={{ color: INK, fontSize: '1.2rem', lineHeight: 1.3, fontWeight: 800, letterSpacing: 0 }}>
          {title}
        </h3>
        {children}
      </div>
    </div>
  )
}

export default function ContactPage() {
  const ink = SURFACES.ink
  return (
    <div style={{ background: paper.bg }}>
      {/* Hero */}
      <section className="relative overflow-hidden py-12 sm:py-16" style={{ background: ink.bg }}>
        <div className="container mx-auto px-5 relative">
          <BoldBreadcrumbs items={[{ label: 'דף בית', href: '/' }, { label: 'צור קשר', href: '/contact' }]} />
          <BoldTitle eyebrow="פיזיותרפיה.פלוס · אשדוד">צור קשר</BoldTitle>
          <p className="m-0! mt-5! mb-7! max-w-2xl" style={{ color: ink.sub, fontSize: '1.15rem', lineHeight: 1.7 }}>
            אנחנו כאן כדי לעזור – התקשרו, כתבו ב-WhatsApp או השאירו פרטים ונחזור אליכם
          </p>
          <BoldCtaRow page="contact" section="hero" whatsappText="שלום, אני מעוניין/ת לקבוע תור" />
        </div>
      </section>

      {/* Lead form + clinic details */}
      <BoldSection surface="paper" id="lead-form" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div style={{ boxShadow: `8px 8px 0 ${INK}` }}>
            <LeadForm source="contact" />
          </div>

          <div>
            <BoldHeading surface="paper" index="01" label="הקליניקה" title="פרטי הקליניקה" />
            <div className="space-y-5">
              <DetailCard icon={<MapPin className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />} title="כתובת">
                <p className="m-0!" style={{ color: paper.sub, fontSize: '1rem', lineHeight: 1.6 }}>
                  {address}
                </p>
                <p className="m-0! mt-2!" style={{ color: paper.sub, fontSize: '0.95rem', lineHeight: 1.6 }}>
                  מגיעים אלינו מטופלים מאשדוד, גן יבנה, יבנה, אשקלון ובאר טוביה. ביקורי בית ניתנים באשדוד בלבד.
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm font-bold">
                  <a
                    href={googleMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                    style={{ color: INK }}
                    aria-label="נווט עם Google Maps"
                  >
                    Google Maps
                  </a>
                  <a
                    href={wazeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                    style={{ color: INK }}
                    aria-label="נווט עם Waze"
                  >
                    Waze
                  </a>
                </div>
              </DetailCard>

              <DetailCard icon={<Phone className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />} title="טלפון">
                <MeuhedetContactLink
                  page="contact"
                  type="phone"
                  href={`tel:${phoneTel}`}
                  section="contact_page_card"
                  className="text-lg font-extrabold underline-offset-4 hover:underline"
                >
                  <span dir="ltr" className="inline-block" style={{ color: INK }}>
                    {phoneNumber}
                  </span>
                </MeuhedetContactLink>
              </DetailCard>

              <DetailCard icon={<MessageCircle className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />} title="WhatsApp">
                <p className="m-0! mb-3!" style={{ color: paper.sub, fontSize: '1rem', lineHeight: 1.6 }}>
                  שלחו לנו הודעה לקביעת תור
                </p>
                <MeuhedetContactLink
                  page="contact"
                  type="whatsapp"
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  section="contact_page_card"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border-2 border-[#14161F] bg-[#25D366] px-4 py-2.5 font-extrabold text-[#14161F] shadow-[3px_3px_0_#14161F] hover:translate-x-[-2px] hover:translate-y-[2px] transition-all"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  פתח WhatsApp
                </MeuhedetContactLink>
              </DetailCard>

              {seoConfig.contact.email && (
                <DetailCard icon={<Mail className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />} title="אימייל">
                  <p className="m-0! mb-3!" style={{ fontSize: '1rem', lineHeight: 1.6 }}>
                    <a
                      href={emailHref}
                      onClick={() => trackEmail('contact_page')}
                      className="font-bold underline-offset-4 hover:underline break-all"
                      style={{ color: INK }}
                      aria-label={`שלח אימייל ל-${seoConfig.contact.email}`}
                    >
                      {seoConfig.contact.email}
                    </a>
                  </p>
                  <a
                    href={emailHref}
                    onClick={() => trackEmail('contact_page_button')}
                    className="inline-flex items-center gap-2 rounded-md border-2 border-[#14161F] bg-[#14161F] px-4 py-2.5 font-bold shadow-[3px_3px_0_#FFD23F] hover:opacity-90 transition-opacity"
                    aria-label={`שלח אימייל ל-${seoConfig.contact.email}`}
                  >
                    <Mail className="h-5 w-5" style={{ color: YELLOW }} aria-hidden="true" />
                    <span style={{ color: '#F3EEE5' }}>שלח אימייל</span>
                  </a>
                </DetailCard>
              )}

              <DetailCard icon={<Clock className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />} title="שעות פעילות">
                <p className="m-0!" style={{ color: paper.sub, fontSize: '1rem', lineHeight: 1.8 }}>
                  ראשון–חמישי:{' '}
                  <span dir="ltr" className="inline-block">
                    08:00–20:00
                  </span>
                  <br />
                  שישי:{' '}
                  <span dir="ltr" className="inline-block">
                    08:00–14:00
                  </span>
                  <br />
                  שבת: סגור
                </p>
              </DetailCard>
            </div>
          </div>
        </div>
      </BoldSection>

      {/* Directions */}
      <BoldSection surface="yellow">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className={`${display.className} text-2xl leading-none mb-1`} style={{ color: INK }}>
              02
            </div>
            <h2
              className={`${display.className} m-0!`}
              style={{ color: INK, fontSize: 'clamp(2.8rem, 9vw, 4.5rem)', lineHeight: 0.9, fontWeight: 700, letterSpacing: 0 }}
            >
              איך להגיע
            </h2>
            <p className="m-0! mt-2!" style={{ color: SURFACES.yellow.sub, fontSize: '1rem', lineHeight: 1.6 }}>
              {address} · חניה נוחה בסמוך
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={googleMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border-2 border-[#14161F] bg-[#14161F] px-6 py-3 font-bold shadow-[4px_4px_0_#F3EEE5] hover:opacity-90 transition-opacity"
              aria-label="פתח ניווט ב-Google Maps"
            >
              <MapPin className="h-5 w-5 flex-shrink-0" style={{ color: YELLOW }} aria-hidden="true" />
              <span className="whitespace-nowrap" style={{ color: '#F3EEE5' }}>
                פתח ב-Google Maps
              </span>
            </a>
            <a
              href={wazeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border-2 border-[#14161F] bg-[#33CCFF] px-6 py-3 font-bold text-[#14161F] shadow-[4px_4px_0_#14161F] hover:opacity-90 transition-opacity"
              aria-label="פתח ניווט ב-Waze"
            >
              <Navigation className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">נווט ב-Waze</span>
            </a>
          </div>
        </div>
      </BoldSection>
    </div>
  )
}
