// Russian / English landing pages in the bold design. The page body is LTR in its own
// language; the Hebrew header and footer from the root layout stay as they are.
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import MeuhedetContactLink from '@/components/MeuhedetContactLink'
import { BoldFaqList, BoldSection, INK, PAPER, SURFACES, YELLOW, type Surface } from '@/components/home/boldTheme'
import { ANDREY_PERSON_ID, clinicEntity, clinicSchemaIds } from '@/config/geo.config'
import { getContactPhoneTel } from '@/config/seo.config'

export type ForeignLandingContent = {
  lang: 'ru' | 'en'
  path: '/ru' | '/en'
  pageTitle: string
  pageDescription: string
  eyebrow: string
  h1: string
  lead: string
  whatsappText: string
  ctaWhatsapp: string
  imageAlt: string
  about: { label: string; title: string; paragraphs: string[]; facts: string[] }
  services: { label: string; title: string; items: { title: string; text: string; href?: string }[] }
  payment: { label: string; title: string; items: { title: string; text: string }[] }
  approach: { label: string; title: string; paragraphs: string[] }
  faq: { label: string; title: string; items: { question: string; answer: string }[] }
  visit: { label: string; title: string; address: string; hours: string; mapLabel: string; note: string }
  hebrewLink: string
}

export const MAPS_URL = 'https://maps.app.goo.gl/Yoq3HMBmmg8bpMbL7'

export function Eyebrow({ surface, index, label }: { surface: Surface; index: string; label: string }) {
  const s = SURFACES[surface]
  return (
    <div className="flex items-center gap-3 mb-2">
      <span className="text-xl font-black leading-none" style={{ color: surface === 'paper' ? '#1a6ea5' : s.accent }}>
        {index}
      </span>
      <span className="h-[2px] w-8" style={{ background: s.fg }} aria-hidden="true" />
      <span className="text-sm font-bold tracking-wide uppercase" style={{ color: s.fg }}>
        {label}
      </span>
    </div>
  )
}

export function SectionTitle({ surface, children }: { surface: Surface; children: React.ReactNode }) {
  return (
    <h2
      className="m-0! mb-8!"
      style={{
        color: SURFACES[surface].fg,
        fontSize: 'clamp(2rem, 6vw, 3.4rem)',
        lineHeight: 1.02,
        fontWeight: 900,
        letterSpacing: '-0.02em',
      }}
    >
      {children}
    </h2>
  )
}

export type CtaContent = { lang: 'ru' | 'en'; whatsappText: string; ctaWhatsapp: string; page?: string }

export function CtaRow({ c, section, surface }: { c: CtaContent; section: string; surface: Surface }) {
  const s = SURFACES[surface]
  const phoneTel = getContactPhoneTel()
  const waNumber = clinicEntity.phoneE164.replace(/\D/g, '')
  const shadow = surface === 'ink' ? 'shadow-[5px_5px_0_#FFD23F]' : 'shadow-[5px_5px_0_#14161F]'
  const border = surface === 'ink' ? 'border-[#F3EEE5]' : 'border-[#14161F]'
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <MeuhedetContactLink
        page={c.page ?? c.lang}
        type="whatsapp"
        href={`https://wa.me/${waNumber}?text=${encodeURIComponent(c.whatsappText)}`}
        section={section}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-between gap-4 whitespace-nowrap rounded-md bg-[#25D366] px-6 py-3.5 text-lg font-extrabold text-[#14161F] ${shadow} hover:translate-x-[3px] hover:translate-y-[3px] transition-all`}
      >
        <span className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {c.ctaWhatsapp}
        </span>
        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
      </MeuhedetContactLink>
      <MeuhedetContactLink
        page={c.page ?? c.lang}
        type="phone"
        href={`tel:${phoneTel}`}
        section={section}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border-2 ${border} px-6 py-3.5 text-lg font-bold hover:opacity-80 transition-opacity`}
      >
        <Phone className="h-5 w-5" style={{ color: s.fg }} aria-hidden="true" />
        <span style={{ color: s.fg }}>{clinicEntity.phoneDisplay}</span>
      </MeuhedetContactLink>
    </div>
  )
}

export function CardGrid({
  items,
  surface,
}: {
  items: { title: string; text: string; href?: string }[]
  surface: Surface
}) {
  const s = SURFACES[surface]
  const cardBg = surface === 'ink' ? 'rgba(243,238,229,0.06)' : '#fff'
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 list-none m-0! p-0!">
      {items.map((item) => (
        <li
          key={item.title}
          className="m-0! border-2 rounded-md p-5"
          style={{ borderColor: s.fg, background: cardBg, boxShadow: `4px 4px 0 ${surface === 'ink' ? YELLOW : INK}` }}
        >
          <h3 className="m-0! mb-2!" style={{ color: s.fg, fontSize: '1.2rem', lineHeight: 1.3, fontWeight: 800 }}>
            {item.href ? (
              <Link href={item.href} className="underline underline-offset-4" style={{ color: surface === 'ink' ? YELLOW : INK }}>
                {item.title} →
              </Link>
            ) : (
              item.title
            )}
          </h3>
          <p className="m-0!" style={{ color: s.sub, fontSize: '1rem', lineHeight: 1.65 }}>
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  )
}

export default function ForeignLanding({ c }: { c: ForeignLandingContent }) {
  const url = `https://physio-plus.co.il${c.path}`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: c.pageTitle,
      description: c.pageDescription,
      inLanguage: c.lang,
      isPartOf: { '@id': 'https://physio-plus.co.il/#website' },
      about: { '@id': clinicSchemaIds.medicalBusiness },
      provider: { '@id': clinicSchemaIds.medicalBusiness },
      author: { '@id': ANDREY_PERSON_ID },
      primaryImageOfPage: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: c.lang,
      mainEntity: c.faq.items.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ]

  return (
    <div lang={c.lang} dir="ltr" className="text-left">
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Hero */}
      <BoldSection surface="ink" className="pt-10! sm:pt-14!">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] items-center">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-[3px] w-8" style={{ background: YELLOW }} aria-hidden="true" />
              <span className="font-bold tracking-wide" style={{ color: PAPER, fontSize: '0.95rem', lineHeight: 1.3 }}>
                {c.eyebrow}
              </span>
            </div>
            <h1
              className="m-0! mb-5!"
              style={{ color: PAPER, fontSize: 'clamp(2.4rem, 8vw, 4.6rem)', lineHeight: 0.98, fontWeight: 900, letterSpacing: '-0.03em' }}
            >
              {c.h1}
            </h1>
            <p className="m-0! mb-8!" style={{ color: SURFACES.ink.sub, fontSize: '1.15rem', lineHeight: 1.7, maxWidth: '38rem' }}>
              {c.lead}
            </p>
            <CtaRow c={c} section="hero" surface="ink" />
            <p className="m-0! mt-6!" style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>
              <Link href="/" lang="he" dir="rtl" className="underline underline-offset-4" style={{ color: YELLOW }}>
                {c.hebrewLink}
              </Link>
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-md" style={{ background: YELLOW }} aria-hidden="true" />
            <Image
              src="/images/andrey-meizels.JPG"
              alt={c.imageAlt}
              width={1024}
              height={825}
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="relative rounded-md border-2 border-[#F3EEE5] w-full h-auto"
            />
          </div>
        </div>
      </BoldSection>

      {/* About */}
      <BoldSection surface="paper">
        <Eyebrow surface="paper" index="01" label={c.about.label} />
        <SectionTitle surface="paper">{c.about.title}</SectionTitle>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {c.about.paragraphs.map((p) => (
              <p key={p} className="m-0! mb-4!" style={{ color: SURFACES.paper.sub, fontSize: '1.05rem', lineHeight: 1.8 }}>
                {p}
              </p>
            ))}
          </div>
          <ul className="list-none m-0! p-0! border-t-2" style={{ borderColor: INK }}>
            {c.about.facts.map((f) => (
              <li key={f} className="m-0! border-b-2 py-3 font-bold" style={{ borderColor: INK, color: INK, lineHeight: 1.5 }}>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </BoldSection>

      {/* Services */}
      <BoldSection surface="ink">
        <Eyebrow surface="ink" index="02" label={c.services.label} />
        <SectionTitle surface="ink">{c.services.title}</SectionTitle>
        <CardGrid items={c.services.items} surface="ink" />
      </BoldSection>

      {/* Payment */}
      <BoldSection surface="yellow">
        <Eyebrow surface="yellow" index="03" label={c.payment.label} />
        <SectionTitle surface="yellow">{c.payment.title}</SectionTitle>
        <CardGrid items={c.payment.items} surface="yellow" />
      </BoldSection>

      {/* Approach */}
      <BoldSection surface="paper">
        <Eyebrow surface="paper" index="04" label={c.approach.label} />
        <SectionTitle surface="paper">{c.approach.title}</SectionTitle>
        <div className="max-w-3xl">
          {c.approach.paragraphs.map((p) => (
            <p key={p} className="m-0! mb-4!" style={{ color: SURFACES.paper.sub, fontSize: '1.05rem', lineHeight: 1.8 }}>
              {p}
            </p>
          ))}
        </div>
      </BoldSection>

      {/* FAQ */}
      <BoldSection surface="paper" className="pt-0!">
        <Eyebrow surface="paper" index="05" label={c.faq.label} />
        <SectionTitle surface="paper">{c.faq.title}</SectionTitle>
        <div className="max-w-3xl">
          <BoldFaqList surface="paper" faqs={c.faq.items} />
        </div>
      </BoldSection>

      {/* Visit + CTA */}
      <BoldSection surface="ink">
        <Eyebrow surface="ink" index="06" label={c.visit.label} />
        <SectionTitle surface="ink">{c.visit.title}</SectionTitle>
        <div className="grid gap-8 lg:grid-cols-2 items-start">
          <div>
            <p className="m-0! mb-2! flex items-start gap-2 font-bold" style={{ color: PAPER, fontSize: '1.1rem', lineHeight: 1.6 }}>
              <MapPin className="h-5 w-5 mt-1 flex-shrink-0" style={{ color: YELLOW }} aria-hidden="true" />
              {c.visit.address}
            </p>
            <p className="m-0! mb-4!" style={{ color: SURFACES.ink.sub, fontSize: '1rem', lineHeight: 1.6 }}>
              {c.visit.hours}
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 font-bold underline underline-offset-4"
              style={{ color: YELLOW }}
            >
              {c.visit.mapLabel}
            </a>
            <p className="m-0! mt-4!" style={{ color: SURFACES.ink.sub, fontSize: '0.95rem', lineHeight: 1.6 }}>
              {c.visit.note}
            </p>
          </div>
          <CtaRow c={c} section="bottom" surface="ink" />
        </div>
      </BoldSection>
    </div>
  )
}
