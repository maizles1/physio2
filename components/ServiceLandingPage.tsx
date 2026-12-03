import Link from 'next/link'
import { ArrowLeft, Check } from 'lucide-react'
import ServiceInlineCta from '@/components/ServiceInlineCta'
import HomeBacklink from '@/components/HomeBacklink'
import ServiceImage from '@/components/ServiceImage'
import { BoldContact } from '@/components/home/BoldSections'
import {
  BoldBreadcrumbs,
  BoldCtaRow,
  BoldFaqList,
  BoldHeading,
  BoldSection,
  BoldTitle,
  INK,
  PAPER,
  SURFACES,
  YELLOW,
  display,
} from '@/components/home/boldTheme'
import { getReviewForService } from '@/config/manual-reviews.config'
import { GOOGLE_RATING_DISPLAY } from '@/config/google-business.config'
import type { ServiceLandingPageData } from '@/config/service-pages.config'
import { absUrl } from '@/config/service-pages.config'
import { getAshdodAreaServed, getClinicAreaServed, getClinicEntityRef } from '@/config/geo.config'
import { seoConfig } from '@/config/seo.config'

/** Pre-selects the matching option in the lead form. */
const LEAD_AREA_BY_SLUG: Record<string, string> = {
  'back-pain-ashdod': 'כאבי גב',
  'shoulder-pain-ashdod': 'כאבי כתף',
  'neck-pain-ashdod': 'כאבי צוואר',
  'knee-pain-ashdod': 'כאבי ברך',
  'post-surgery-ashdod': 'שיקום אחרי ניתוח',
  'tmj-ashdod': 'כאבי לסת',
  'home-visits-ashdod': 'ביקור בית',
  'sports-injuries-ashdod': 'פציעת ספורט',
}

type ServiceLandingPageProps = {
  page: ServiceLandingPageData
}

/** Medium-size display heading for blocks inside a section (still an <h2>). */
function BlockTitle({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <h2
      className={`${display.className} m-0! mb-4!`}
      style={{ color, fontSize: 'clamp(2.2rem, 7vw, 3rem)', lineHeight: 0.95, fontWeight: 700, letterSpacing: 0 }}
    >
      {children}
    </h2>
  )
}

function CheckList({ items, color, check }: { items: string[]; color: string; check: string }) {
  return (
    <ul className="list-none m-0! p-0! space-y-3">
      {items.map((item) => (
        <li key={item} className="m-0! flex items-start gap-3">
          <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center" style={{ background: check }} aria-hidden="true">
            <Check className="h-4 w-4" style={{ color: INK }} strokeWidth={3} />
          </span>
          <span className="text-[1.05rem] leading-relaxed" style={{ color }}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function ServiceLandingPage({ page }: ServiceLandingPageProps) {
  const pageUrl = absUrl(`/services/${page.slug}`)
  const review = getReviewForService(page.slug)
  const clinicRef = getClinicEntityRef()
  const serviceArea = page.hubId === 'home-visits' ? getAshdodAreaServed() : getClinicAreaServed()
  const trackPage = `service/${page.slug}`
  const paper = SURFACES.paper
  const ink = SURFACES.ink

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: page.schemaName,
    serviceType: page.serviceType,
    description: page.schemaDescription,
    url: pageUrl,
    image: absUrl(page.imagePath),
    provider: clinicRef,
    areaServed: serviceArea,
    audience: {
      '@type': 'PeopleAudience',
      geographicArea: serviceArea,
    },
    termsOfService: absUrl('/terms'),
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: pageUrl,
      servicePhone: seoConfig.contact.phoneTel,
      serviceLocation: page.hubId === 'home-visits' ? getAshdodAreaServed() : clinicRef,
    },
    hoursAvailable: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '08:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Friday',
        opens: '08:00',
        closes: '14:00',
      },
    ],
    ...(page.conditions.length > 0 ? { additionalType: 'https://schema.org/MedicalProcedure' } : {}),
  }

  const procedureSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: page.schemaName,
    description: page.schemaDescription,
    url: pageUrl,
    procedureType: page.schemaName,
    medicalSpecialty: {
      '@type': 'MedicalSpecialty',
      name: 'Physical Therapy',
    },
    howPerformed: page.approach,
    followup: page.includes.join(', '),
    preparation: 'מומלץ להביא מסמכים רפואיים רלוונטיים אם קיימים.',
    condition: page.conditions,
    provider: clinicRef,
    areaServed: serviceArea,
  }

  const faqSchema =
    page.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }} />
      {faqSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /> : null}

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: INK }}>
        <div className="container mx-auto px-5 relative pt-5 pb-12 sm:pt-10 lg:py-16">
          <BoldBreadcrumbs
            items={[
              { label: 'דף בית', href: '/' },
              { label: 'שירותים', href: '/services' },
              { label: page.navTitle, href: `/services/${page.slug}` },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-14 items-center">
            <div>
              <BoldTitle eyebrow="פיזיותרפיה.פלוס · אשדוד">{page.h1}</BoldTitle>
              <p className="m-0! mt-5! max-w-xl" style={{ color: ink.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
                {page.lead}
              </p>
              <div className="mt-3 text-[0.95rem] font-bold" style={{ color: PAPER }}>
                בניהולו הקליני של <span style={{ color: YELLOW }}>אנדריי מייזלס (M.Sc)</span>, לשעבר פיזיותרפיסט נבחרת ישראל בג׳ודו
              </div>
              <div className="mt-6">
                <BoldCtaRow surface="ink" page={trackPage} section="hero" whatsappText={page.whatsappMessage} />
              </div>
            </div>
            <div className="relative mx-auto w-[92%] max-w-lg lg:w-full pt-4 pb-6">
              <div className="absolute inset-x-0 top-4 bottom-6 translate-x-4 translate-y-4" style={{ background: YELLOW }} aria-hidden="true" />
              <div className="relative aspect-[4/3] overflow-hidden ring-[6px] ring-white shadow-2xl">
                <ServiceImage
                  src={page.imagePath}
                  fallbackSrc={page.fallbackImagePath}
                  alt={page.imageAlt}
                  className="object-cover w-full h-full"
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  priority
                />
              </div>
              <div className="absolute top-1 right-8 h-7 w-24 rotate-[8deg] opacity-85" style={{ background: YELLOW }} aria-hidden="true" />
            </div>
          </div>
        </div>
        {/* Quick facts */}
        <div style={{ background: YELLOW }}>
          <ul className="container mx-auto px-5 py-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 list-none m-0!">
            {[
              <>
                תור תוך{' '}
                <span dir="ltr" className="inline-block">
                  24–48
                </span>{' '}
                שעות
              </>,
              <>{GOOGLE_RATING_DISPLAY} בגוגל</>,
              <>מרכז כלניות, אשדוד</>,
            ].map((item, i) => (
              <li key={i} className={`${display.className} m-0! flex items-center gap-6 text-[1.6rem] leading-none`} style={{ color: INK }}>
                {i > 0 && (
                  <span aria-hidden="true" style={{ color: '#1E78B8' }}>
                    ✦
                  </span>
                )}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About the treatment */}
      <BoldSection surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-start">
          <div className="max-w-2xl">
            <BoldHeading surface="paper" index="01" label="על הטיפול" title={page.navTitle} />
            {page.paragraphs.map((paragraph, i) => (
              <div key={paragraph}>
                <p className="m-0! mb-5!" style={{ color: paper.sub, fontSize: '1.08rem', lineHeight: 1.8 }}>
                  {paragraph}
                </p>
                {i === 0 && <ServiceInlineCta slug={page.slug} whatsappMessage={page.whatsappMessage} />}
              </div>
            ))}
            <HomeBacklink seed={page.slug} color={paper.sub} />
            {page.evidence ? (
              <p className="m-0! mb-5!" style={{ color: paper.sub, fontSize: '1.08rem', lineHeight: 1.8 }}>
                {`${page.evidence.text} (`}
                <a href={page.evidence.doiUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className="underline" style={{ color: '#1a6ea5' }}>
                  {page.evidence.sourceLabel}
                </a>
                {`). עוד במאמר `}
                <Link href={page.evidence.articleHref} className="underline" style={{ color: '#1a6ea5' }}>
                  {page.evidence.articleLabel}
                </Link>
                {'.'}
              </p>
            ) : null}
          </div>

          {review ? (
            <figure className="m-0! relative lg:sticky lg:top-28 p-6 pt-8" style={{ background: '#ffffff', boxShadow: `6px 6px 0 ${INK}`, border: `2px solid ${INK}` }}>
              <div className={`${display.className} absolute -top-7 right-5 text-[5rem] leading-none`} style={{ color: YELLOW }} aria-hidden="true">
                ״
              </div>
              <div className="flex items-center gap-2 mb-3" role="img" aria-label={`דירוג ${review.rating} מתוך 5`}>
                <span className="tracking-[0.15em]" style={{ color: '#B47B00' }} aria-hidden="true">
                  {'★'.repeat(review.rating)}
                </span>
                <span className="text-sm" style={{ color: '#4b5060' }}>
                  ביקורת בגוגל · {GOOGLE_RATING_DISPLAY}
                </span>
              </div>
              <blockquote className="m-0! leading-relaxed line-clamp-6" style={{ color: INK }}>
                {review.text}
              </blockquote>
              <figcaption className="mt-4 border-t-2 pt-3 font-bold" style={{ borderColor: INK, color: INK }}>
                {review.authorName}
              </figcaption>
              <Link href="/testimonials" className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4" style={{ color: '#1a6ea5' }}>
                עוד המלצות מטופלים
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </figure>
          ) : null}
        </div>
      </BoldSection>

      {/* What's included / who it suits / how it progresses */}
      <BoldSection surface="ink">
        <div className="flex items-center gap-3 mb-8">
          <div className={`${display.className} text-2xl leading-none`} style={{ color: YELLOW }}>
            02
          </div>
          <div className="h-[2px] w-8" style={{ background: PAPER }} />
          <div className="text-sm font-bold tracking-wide" style={{ color: PAPER }}>
            איך זה עובד
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <BlockTitle color={PAPER}>מה כולל הטיפול?</BlockTitle>
            <CheckList items={page.includes} color={PAPER} check={YELLOW} />
          </div>
          <div>
            <BlockTitle color={PAPER}>למי זה מתאים?</BlockTitle>
            <CheckList items={page.suitableFor} color={PAPER} check={YELLOW} />
          </div>
        </div>
        <div className="mt-12 border-t pt-8 max-w-3xl" style={{ borderColor: ink.rule }}>
          <BlockTitle color={YELLOW}>איך מתקדמים בטיפול?</BlockTitle>
          <p className="m-0!" style={{ color: ink.sub, fontSize: '1.08rem', lineHeight: 1.8 }}>
            {page.approach}
          </p>
        </div>
      </BoldSection>

      {/* FAQ */}
      {page.faqs.length > 0 ? (
        <BoldSection surface="paper">
          <div className="max-w-3xl">
            <BoldHeading surface="paper" index="03" label="שאלות נפוצות" title="לפני שמגיעים" />
            <BoldFaqList surface="paper" faqs={page.faqs} />
          </div>
        </BoldSection>
      ) : null}

      {/* Related */}
      <BoldSection surface="yellow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <BlockTitle color={INK}>שירותים קשורים</BlockTitle>
            <ul className="list-none m-0! p-0! border-t-2" style={{ borderColor: INK }}>
              {[{ href: '/services', title: 'כל שירותי הפיזיותרפיה' }, ...page.relatedServices, { href: '/contact', title: 'יצירת קשר וקביעת תור' }].map((link) => (
                <li key={link.href} className="m-0! border-b-2" style={{ borderColor: INK }}>
                  <Link href={link.href} className="group flex items-center justify-between gap-3 py-3.5 font-bold" style={{ color: INK }}>
                    {link.title}
                    <ArrowLeft className="h-5 w-5 flex-shrink-0 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {page.relatedReads.length > 0 ? (
            <div>
              <BlockTitle color={INK}>לקריאה נוספת</BlockTitle>
              <ul className="list-none m-0! p-0! border-t-2" style={{ borderColor: INK }}>
                {page.relatedReads.map((link) => (
                  <li key={link.href} className="m-0! border-b-2" style={{ borderColor: INK }}>
                    <Link href={link.href} className="group flex items-center justify-between gap-3 py-3.5 font-bold" style={{ color: INK }}>
                      {link.title}
                      <ArrowLeft className="h-5 w-5 flex-shrink-0 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </BoldSection>

      <BoldContact
        source="service"
        page={trackPage}
        defaultArea={LEAD_AREA_BY_SLUG[page.slug] ?? ''}
        whatsappText={page.whatsappMessage}
        index="04"
        title={
          <>
            קובעים <br />
            תור.
          </>
        }
      />
    </div>
  )
}
