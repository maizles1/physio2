// Russian / English service page in the bold design (LTR body inside the Hebrew header and footer),
// built from config/ru-pages.config.ts and config/en-pages.config.ts. Shares its building blocks with ForeignLanding.
import Image from 'next/image'
import Link from 'next/link'
import { CircleCheck, MapPin, TriangleAlert } from 'lucide-react'
import { CardGrid, CtaRow, Eyebrow, MAPS_URL, SectionTitle } from '@/components/ForeignLanding'
import { BoldFaqList, BoldSection, INK, PAPER, SURFACES, YELLOW } from '@/components/home/boldTheme'
import { ANDREY_PERSON_ID, clinicSchemaIds } from '@/config/geo.config'
import { ruServicePages, type ForeignServicePageData } from '@/config/ru-pages.config'
import { enServicePages } from '@/config/en-pages.config'

const SITE = 'https://physio-plus.co.il'

const LABELS = {
  ru: {
    ctaWhatsapp: 'Написать в WhatsApp',
    home: 'Главная (RU)',
    eyebrow: 'Physiotherapy.Plus · Ашдод · приём на русском языке',
    hebrewLink: 'Эта страница на иврите',
    symptomsLabel: 'Симптомы',
    aboutLabel: 'Коротко',
    includesLabel: 'Лечение',
    includesTitle: 'Что входит в лечение',
    approachLabel: 'Сроки',
    approachTitle: 'Чего ожидать',
    priceTitle: 'Стоимость',
    faqLabel: 'Вопросы',
    faqTitle: 'Частые вопросы',
    moreLabel: 'Направления',
    moreTitle: 'Другие направления',
    visitLabel: 'Адрес',
    visitTitle: 'Записаться на приём',
    address: 'Якинтон 3, центр Каланийот, Ашдод',
    hours: 'Вс–Чт 08:00–20:00 · Пт 08:00–14:00 · Суббота — выходной',
    mapLabel: 'Открыть в Google Maps',
    note: 'Напишите нам в WhatsApp или позвоните, и мы подберём удобное время. Андрей ведёт приём на русском и на иврите.',
    },
  en: {
    ctaWhatsapp: 'Message us on WhatsApp',
    home: 'Home (EN)',
    eyebrow: 'Physiotherapy.Plus · Kalaniyot Center, Ashdod',
    hebrewLink: 'This page in Hebrew',
    symptomsLabel: 'Symptoms',
    aboutLabel: 'In short',
    includesLabel: 'Treatment',
    includesTitle: 'What treatment includes',
    approachLabel: 'Timeline',
    approachTitle: 'What to expect',
    priceTitle: 'Cost',
    faqLabel: 'Questions',
    faqTitle: 'Frequently asked questions',
    moreLabel: 'Services',
    moreTitle: 'Other services',
    visitLabel: 'Visit us',
    visitTitle: 'Book an appointment',
    address: 'Yakinton 3, Kalaniyot Center, Ashdod',
    hours: 'Sun–Thu 08:00–20:00 · Fri 08:00–14:00 · Saturday closed',
    mapLabel: 'Open in Google Maps',
    note: 'Send us a WhatsApp message or call, and we will find a time that suits you. Andrey treats in Hebrew and Russian; if you would like the session in English, let us know before your visit.',
  },
} as const

const PAGES = { ru: ruServicePages, en: enServicePages }

function Paragraphs({ items, color }: { items: string[]; color: string }) {
  return (
    <>
      {items.map((p) => (
        <p key={p} className="m-0! mb-4!" style={{ color, fontSize: '1.05rem', lineHeight: 1.8 }}>
          {p}
        </p>
      ))}
    </>
  )
}

export default function ForeignServicePage({ page, lang }: { page: ForeignServicePageData; lang: 'ru' | 'en' }) {
  const T = LABELS[lang]
  const url = `${SITE}/${lang}/${page.slug}`
  const cta = { lang, whatsappText: page.whatsappText, ctaWhatsapp: T.ctaWhatsapp, page: `${lang}-${page.slug}` }
  const others = PAGES[lang].filter((p) => p.slug !== page.slug)

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.pageTitle,
      description: page.pageDescription,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': clinicSchemaIds.medicalBusiness },
      provider: { '@id': clinicSchemaIds.medicalBusiness },
      author: { '@id': ANDREY_PERSON_ID },
      primaryImageOfPage: `${SITE}${page.image.src}`,
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Physiotherapy.Plus', item: `${SITE}/${lang}` },
        { '@type': 'ListItem', position: 2, name: page.navTitle, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: page.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ]

  return (
    <div lang={lang} dir="ltr" className="text-left">
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Hero */}
      <BoldSection surface="ink" className="pt-8! sm:pt-12!">
        <nav aria-label={lang === 'ru' ? 'Навигация' : 'Breadcrumb'} className="mb-6 text-sm font-bold" style={{ color: SURFACES.ink.sub }}>
          <Link href={`/${lang}`} className="inline-block py-1.5 underline underline-offset-4" style={{ color: PAPER }}>
            {T.home}
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span aria-current="page">{page.navTitle}</span>
        </nav>
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] items-center">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-[3px] w-8" style={{ background: YELLOW }} aria-hidden="true" />
              <span className="font-bold tracking-wide" style={{ color: PAPER, fontSize: '0.95rem', lineHeight: 1.3 }}>
                {T.eyebrow}
              </span>
            </div>
            <h1
              className="m-0! mb-5!"
              style={{ color: PAPER, fontSize: 'clamp(2.1rem, 7vw, 4rem)', lineHeight: 1.02, fontWeight: 900, letterSpacing: '-0.03em' }}
            >
              {page.h1}
            </h1>
            <p className="m-0! mb-8!" style={{ color: SURFACES.ink.sub, fontSize: '1.15rem', lineHeight: 1.7, maxWidth: '38rem' }}>
              {page.lead}
            </p>
            <CtaRow c={cta} section="hero" surface="ink" />
            <p className="m-0! mt-6!" style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>
              <Link href={page.hePath} hrefLang="he" className="inline-block py-1.5 underline underline-offset-4" style={{ color: YELLOW }}>
                {T.hebrewLink}
              </Link>
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-md" style={{ background: YELLOW }} aria-hidden="true" />
            <Image
              src={page.image.src}
              alt={page.image.alt}
              width={page.image.width}
              height={page.image.height}
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="relative rounded-md border-2 border-[#F3EEE5] w-full h-auto max-h-[28rem] object-cover"
            />
          </div>
        </div>
      </BoldSection>

      {/* Symptoms + about */}
      <BoldSection surface="paper">
        <Eyebrow surface="paper" index="01" label={T.symptomsLabel} />
        <SectionTitle surface="paper">{page.symptoms.title}</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2 list-none m-0! p-0! mb-12!">
          {page.symptoms.items.map((item) => (
            <li
              key={item}
              className="m-0! flex items-start gap-3 border-2 rounded-md p-4 bg-white font-bold"
              style={{ borderColor: INK, color: INK, lineHeight: 1.5 }}
            >
              <CircleCheck className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: '#1a6ea5' }} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <Eyebrow surface="paper" index="02" label={T.aboutLabel} />
        <SectionTitle surface="paper">{page.about.title}</SectionTitle>
        <div className="max-w-3xl">
          <Paragraphs items={page.about.paragraphs} color={SURFACES.paper.sub} />
        </div>
      </BoldSection>

      {/* Includes */}
      <BoldSection surface="ink">
        <Eyebrow surface="ink" index="03" label={T.includesLabel} />
        <SectionTitle surface="ink">{T.includesTitle}</SectionTitle>
        <ul className="list-none m-0! p-0! border-t-2 max-w-3xl" style={{ borderColor: PAPER }}>
          {page.includes.map((item) => (
            <li key={item} className="m-0! border-b-2 py-3 font-bold" style={{ borderColor: PAPER, color: PAPER, lineHeight: 1.5 }}>
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <CtaRow c={cta} section="includes" surface="ink" />
        </div>
      </BoldSection>

      {/* Approach + price */}
      <BoldSection surface="yellow">
        <Eyebrow surface="yellow" index="04" label={T.approachLabel} />
        <SectionTitle surface="yellow">{T.approachTitle}</SectionTitle>
        <div className="max-w-3xl">
          <Paragraphs items={page.approach} color={SURFACES.yellow.sub} />
          <div className="mt-6 border-2 rounded-md p-5 bg-white" style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
            <h3 className="m-0! mb-2!" style={{ color: INK, fontSize: '1.2rem', fontWeight: 800 }}>
              {T.priceTitle}
            </h3>
            <p className="m-0!" style={{ color: INK, fontSize: '1rem', lineHeight: 1.65 }}>
              {page.price}
            </p>
          </div>
        </div>
      </BoldSection>

      {/* Red flags */}
      {page.redFlags && (
        <BoldSection surface="paper">
          <div className="max-w-3xl border-2 rounded-md p-6" style={{ borderColor: '#b42318', background: '#fff' }}>
            <h2 className="m-0! mb-3! flex items-center gap-2" style={{ color: '#b42318', fontSize: '1.5rem', fontWeight: 900 }}>
              <TriangleAlert className="h-6 w-6 flex-shrink-0" aria-hidden="true" />
              {page.redFlags.title}
            </h2>
            <p className="m-0! mb-3!" style={{ color: INK, lineHeight: 1.6 }}>
              {page.redFlags.text}
            </p>
            <ul className="m-0! ps-5! list-disc" style={{ color: INK, lineHeight: 1.7 }}>
              {page.redFlags.items.map((item) => (
                <li key={item} className="m-0!">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </BoldSection>
      )}

      {/* FAQ */}
      <BoldSection surface="paper" className={page.redFlags ? 'pt-0!' : ''}>
        <Eyebrow surface="paper" index="05" label={T.faqLabel} />
        <SectionTitle surface="paper">{T.faqTitle}</SectionTitle>
        <div className="max-w-3xl">
          <BoldFaqList surface="paper" faqs={page.faq} />
        </div>
      </BoldSection>

      {/* Other services */}
      <BoldSection surface="ink">
        <Eyebrow surface="ink" index="06" label={T.moreLabel} />
        <SectionTitle surface="ink">{T.moreTitle}</SectionTitle>
        <CardGrid
          surface="ink"
          items={others.map((p) => ({ title: p.navTitle, text: p.cardText, href: `/${lang}/${p.slug}` }))}
        />
      </BoldSection>

      {/* Visit + CTA */}
      <BoldSection surface="paper">
        <Eyebrow surface="paper" index="07" label={T.visitLabel} />
        <SectionTitle surface="paper">{T.visitTitle}</SectionTitle>
        <div className="grid gap-8 lg:grid-cols-2 items-start">
          <div>
            <p className="m-0! mb-2! flex items-start gap-2 font-bold" style={{ color: INK, fontSize: '1.1rem', lineHeight: 1.6 }}>
              <MapPin className="h-5 w-5 mt-1 flex-shrink-0" style={{ color: '#1a6ea5' }} aria-hidden="true" />
              {T.address}
            </p>
            <p className="m-0! mb-4!" style={{ color: SURFACES.paper.sub, fontSize: '1rem', lineHeight: 1.6 }}>
              {T.hours}
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 font-bold underline underline-offset-4"
              style={{ color: '#1a6ea5' }}
            >
              {T.mapLabel}
            </a>
            <p className="m-0! mt-4!" style={{ color: SURFACES.paper.sub, fontSize: '0.95rem', lineHeight: 1.6 }}>
              {T.note}
            </p>
          </div>
          <CtaRow c={cta} section="bottom" surface="paper" />
        </div>
      </BoldSection>
    </div>
  )
}
