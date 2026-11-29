import { Metadata } from 'next'
import Link from 'next/link'
import ServiceImage from '@/components/ServiceImage'
import { ArrowLeft, Check } from 'lucide-react'
import { BoldContact } from '@/components/home/BoldSections'
import { BoldBreadcrumbs, BoldCtaRow, BoldHeading, BoldSection, BoldTitle, INK, PAPER, SURFACES, YELLOW, display } from '@/components/home/boldTheme'
import { getClinicEntityRef } from '@/config/geo.config'
import { clinicServiceNav, serviceLandingPages } from '@/config/service-pages.config'

export const metadata: Metadata = {
  title: 'שירותי פיזיותרפיה באשדוד | גב ושיקום',
  description: 'שירותי פיזיותרפיה מקצועיים באשדוד: טיפול בכאבי גב, כתף, צוואר וברך, שיקום לאחר ניתוחים, שיקום וסטיבולרי, TMJ וביקורי בית. מכון פיזיותרפיה פרטי במרכז כלניות.',
  keywords: [
    'טיפול בכאבי גב',
    'טיפול בכאבי כתף',
    'טיפול בכאבי צוואר',
    'טיפול בכאבי ברך',
    'שיקום לאחר ניתוח',
    'שיקום וסטיבולרי',
    'טיפול בסחרחורות',
    'טיפול במפרק הלסת',
    'TMJ',
    'טיפול בכאבי גב באשדוד',
    'שיקום לאחר ניתוח ברך באשדוד',
    'שיקום וסטיבולרי אשדוד',
    'טיפול בסחרחורות אשדוד',
    'שיקום אורטופדי',
    'פיזיותרפיה אורטופדית',
    'טיפול בפציעות ספורט',
    'שיקום לאחר ניתוח כתף',
    'שיקום לאחר ניתוח גב',
    'פיזיותרפיה אשדוד מרכז כלניות',
    'שירותי פיזיותרפיה אשדוד',
  ],
  openGraph: {
    title: 'שירותי פיזיותרפיה באשדוד - פיזיותרפיה.פלוס',
    description: 'טיפול מקצועי בכאבי גב, כתף, צוואר וברך, שיקום לאחר ניתוחים, שיקום וסטיבולרי וביקורי בית. מכון פיזיותרפיה פרטי באשדוד.',
    url: 'https://physio-plus.co.il/services',
    type: 'website',
    locale: 'he_IL',
    images: [
      {
        url: 'https://physio-plus.co.il/images/logo/clinic-logo.png',
        width: 1200,
        height: 630,
        alt: 'שירותי פיזיותרפיה באשדוד - פיזיותרפיה.פלוס',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'שירותי פיזיותרפיה באשדוד - פיזיותרפיה.פלוס',
    description: 'טיפול מקצועי בכאבי גב, כתף, צוואר וברך, שיקום לאחר ניתוחים ושיקום וסטיבולרי באשדוד.',
    images: ['https://physio-plus.co.il/images/logo/clinic-logo.png'],
  },
  alternates: {
    canonical: 'https://physio-plus.co.il/services',
  },
  other: {
    'geo.region': 'IL',
    'geo.placename': 'אשדוד',
  },
}

const landingHubCards = [
  ...serviceLandingPages.map((page) => ({
    id: page.hubId,
    title: page.navTitle,
    description: page.lead,
    href: `/services/${page.slug}`,
    imagePath: page.imagePath,
    cta: 'לעמוד השירות באשדוד',
  })),
  {
    id: 'meuhedet',
    title: 'פציעות ספורט – מאוחדת',
    description: 'ספק מאוחדת רשמי לפיזיותרפיה לפציעות ספורט באשדוד. תהליך ההפניה, ההתחייבות וקביעת התור — בדף הייעודי.',
    href: '/meuhedet',
    imagePath: '/images/services/sports-teams/service-image.jpg',
    cta: 'לדף מאוחדת',
  },
]

const inlineServices = [
  {
    id: 'shoulder-pain',
    title: 'טיפול בכאבי כתף',
    description: 'שיקום וטיפול בכאבי כתף, בעיות מפרק הכתף, דלקות גידים ופציעות כתף שונות',
    details: [
      'טיפול בכאבי כתף אקוטיים וכרוניים',
      'דלקות גידים (Tendinitis)',
      'פגיעות במסובב הכתף (Rotator Cuff)',
      'נקעים ופציעות כתף',
      'שיפור טווח תנועה',
      'חיזוק שרירי הכתף',
    ],
    audience: [
      'כאבי כתף אקוטיים או כרוניים',
      'דלקות גידים בכתף',
      'פגיעות במסובב הכתף',
      'כאבי כתף לאחר פציעה או ניתוח',
    ],
    expectedResults:
      'שיפור בטווח התנועה והפחתת כאב נבדקים לאורך הטיפול. משך השיקום משתנה לפי סוג הפגיעה והרקע הרפואי, ונבנה אחרי הערכה ראשונית.',
    color: 'from-[#40C0F0] to-[#2080C0]',
    imagePath: '/images/services/shoulder-pain/service-image.jpg',
    blogHref: '/blog/shoulder-pain-complete-guide',
    blogLabel: 'קרא את המדריך לכאבי כתף',
  },
  {
    id: 'neck-pain',
    title: 'טיפול בכאבי צוואר',
    description: 'טיפול מקצועי ומקיף בכאבי צוואר, בעיות מפרק הצוואר, שרירים ורקמות רכות',
    details: [
      'כאבי צוואר ושרירי הצוואר',
      'בעיות מפרק הצוואר (Cervical Spine)',
      'מתיחות ופציעות שרירים בצוואר',
      'כאבי ראש הקשורים לצוואר',
      'בעיות יציבה המשפיעות על הצוואר',
      'שיפור גמישות ותנועתיות הצוואר',
    ],
    audience: [
      'כאבי צוואר ושרירים',
      'כאבי ראש הקשורים לצוואר',
      'בעיות יציבה המשפיעות על הצוואר',
      'כאבי צוואר מעבודה ממושכת מול מחשב',
    ],
    expectedResults:
      'הטיפול מתמקד בהפחתת כאב ושיפור תנועתיות הצוואר לפי הממצאים בבדיקה. אין לוח זמנים אחיד — התוכנית מתעדכנת לפי התגובה לטיפול.',
    color: 'from-[#004080] to-[#2080C0]',
    imagePath: '/images/services/neck-pain/service-image.jpg',
    blogHref: '/blog/neck-pain-complete-guide',
    blogLabel: 'קרא את המדריך המלא',
  },
  {
    id: 'knee-pain',
    title: 'טיפול בכאבי ברך',
    description: 'טיפול מקצועי ומקיף בכאבי ברך, בעיות מפרק הברך, פציעות ודלקות',
    details: [
      'כאבי ברך אקוטיים וכרוניים',
      'בעיות מניסקוס',
      'כאבי ברך לאחר פעילות',
      'דלקות בגידים (Patellar Tendinitis)',
      'בעיות רצועות הברך',
      'שיפור יציבות וחוזק הברך',
    ],
    audience: [
      'כאבי ברך אקוטיים או כרוניים',
      'בעיות מניסקוס',
      'דלקות בגידים',
      'כאבי ברך לאחר פעילות ספורטיבית',
    ],
    expectedResults:
      'עובדים על יציבות, כוח ותפקוד בהליכה ובפעילות. קצב השיקום תלוי בסוג הפגיעה, ואם יש צורך בשיקום לאחר ניתוח — ממשיכים בדף השיקום הפוסט-ניתוחי.',
    color: 'from-[#2080C0] to-[#40C0F0]',
    imagePath: '/images/services/knee-pain/service-image.jpg',
    blogHref: '/blog',
    blogLabel: 'קרא מאמרים',
    extraHref: '/services/post-surgery-ashdod',
    extraLabel: 'שיקום לאחר ניתוח באשדוד',
  },
  {
    id: 'sports-teams',
    title: 'ליווי קבוצות ספורט וספורטאים',
    description: 'שירותי פיזיותרפיה מקצועיים לליווי קבוצות ספורט וספורטאים, כולל טיפול בפציעות ספורט, מניעת פציעות ותכניות אימון מותאמות',
    details: [
      'ליווי קבוצות ספורט מקצועיות',
      'טיפול בפציעות ספורט אקוטיות',
      'מניעת פציעות ספורט',
      'תכניות אימון ושיקום לספורטאים',
      'ייעוץ והדרכה למאמנים',
      'טיפול על המגרש בזמן אימונים ותחרויות',
    ],
    audience: [
      'ספורטאים מקצועיים',
      'קבוצות ספורט',
      'פציעות ספורט',
      'מניעת פציעות ספורט',
    ],
    expectedResults:
      'הליווי נבנה לפי ענף הספורט, לוח התחרויות וסוג הפציעה. מבוטחי מאוחדת עם פציעת ספורט מופנים לדף המסלול הייעודי, בלי לשכפל כאן את תהליך ההתחייבות.',
    color: 'from-[#2A3080] to-[#2080C0]',
    imagePath: '/images/services/sports-teams/service-image.jpg',
    blogHref: '/blog/running-injuries-prevention-treatment-guide',
    blogLabel: 'מדריך לפציעות ריצה',
    extraHref: '/meuhedet',
    extraLabel: 'פציעות ספורט במאוחדת',
  },
]

export default function ServicesPage() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'שירותי פיזיותרפיה באשדוד - פיזיותרפיה.פלוס',
    description: 'רשימת שירותי הפיזיותרפיה בקליניקה במרכז כלניות, אשדוד',
    itemListElement: clinicServiceNav.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        url: `https://physio-plus.co.il${service.href}`,
      },
    })),
  }

  const inlineSchemas = inlineServices.map((service) => ({
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.title,
    description: service.description,
    procedureType: service.title,
    medicalSpecialty: {
      '@type': 'MedicalSpecialty',
      name: 'Physical Therapy',
    },
    provider: getClinicEntityRef(),
    url: `https://physio-plus.co.il/services#${service.id}`,
    duration: 'PT45M',
    followup: service.details.join(', '),
  }))

  const paper = SURFACES.paper
  const ink = SURFACES.ink

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      {inlineSchemas.map((schema) => (
        <script key={String(schema.url)} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: INK }}>
        <div className="container mx-auto px-5 relative pt-5 pb-12 sm:pt-10 lg:py-16">
          <BoldBreadcrumbs items={[{ label: 'דף בית', href: '/' }, { label: 'שירותים', href: '/services' }]} />
          <div className="max-w-3xl">
            <BoldTitle eyebrow="פיזיותרפיה.פלוס · אשדוד">שירותי פיזיותרפיה באשדוד</BoldTitle>
            <p className="m-0! mt-5!" style={{ color: ink.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
              מכון פיזיותרפיה פרטי במרכז כלניות: טיפול בכאבי גב ושריר-שלד, שיקום לאחר ניתוחים, שיקום וסטיבולרי, TMJ וביקורי בית.
            </p>
            <div className="mt-3 text-[0.95rem] font-bold" style={{ color: PAPER }}>
              בניהולו הקליני של <span style={{ color: YELLOW }}>אנדריי מייזלס (M.Sc)</span>, לשעבר פיזיותרפיסט נבחרת ישראל בג׳ודו
            </div>
            <div className="mt-6">
              <BoldCtaRow surface="ink" page="services" section="hero" />
            </div>
          </div>
        </div>
        <div style={{ background: YELLOW }}>
          <div className="container mx-auto px-5 py-3 text-center">
            <Link href="/meuhedet" className={`${display.className} inline-flex items-center gap-3 text-[1.6rem] leading-none`} style={{ color: INK }}>
              מבוטחי מאוחדת עם פציעת ספורט? לדף מאוחדת
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Service pages */}
      <BoldSection surface="paper">
        <BoldHeading surface="paper" index="01" label="עמודי שירות" title="במה אנחנו מטפלים" />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none m-0! p-0!">
          {landingHubCards.map((card) => (
            <li key={card.id} id={card.id} className="m-0! scroll-mt-28">
              <Link
                href={card.href}
                className="group flex h-full flex-col border-2 bg-white transition-transform hover:-translate-y-1"
                style={{ borderColor: INK, boxShadow: `5px 5px 0 ${INK}` }}
                aria-label={`${card.title} — ${card.cta}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ServiceImage
                    src={card.imagePath}
                    fallbackSrc={card.imagePath}
                    alt={card.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3" style={{ background: INK }}>
                  <h3 className={`${display.className} m-0!`} style={{ color: PAPER, fontSize: '1.9rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>
                    {card.title}
                  </h3>
                  <ArrowLeft className="h-5 w-5 flex-shrink-0 transition-transform group-hover:-translate-x-1" style={{ color: YELLOW }} aria-hidden="true" />
                </div>
                <div className="flex-1 p-4 text-[0.95rem] leading-relaxed" style={{ color: paper.sub }}>
                  {card.description}
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <h2 className={`${display.className} m-0! mb-4!`} style={{ color: INK, fontSize: '2.2rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>
            עוד שירותים בקליניקה
          </h2>
          <ul className="flex flex-wrap gap-3 list-none m-0! p-0!">
            {[
              ...clinicServiceNav.filter((item) => !serviceLandingPages.some((page) => page.hubId === item.id)),
              { id: 'contact', title: 'יצירת קשר', href: '/contact' },
            ].map((item) => (
              <li key={item.id} className="m-0!">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 border-2 bg-white px-4 py-2 font-bold hover:bg-[#FFD23F] transition-colors"
                  style={{ borderColor: INK, color: INK }}
                >
                  {item.title}
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </BoldSection>

      {/* In-page service details */}
      <BoldSection surface="ink">
        <BoldHeading surface="ink" index="02" label="פירוט טיפולים" title="מה כולל כל טיפול" />
        <div className="space-y-16">
          {inlineServices.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className={`scroll-mt-28 flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 items-center border-t pt-12`}
              style={{ borderColor: ink.rule }}
            >
              <div className="flex-1">
                <h2 className={`${display.className} m-0! mb-4!`} style={{ color: PAPER, fontSize: 'clamp(2.4rem, 7vw, 3.4rem)', lineHeight: 0.95, fontWeight: 700, letterSpacing: 0 }}>
                  {service.title}
                </h2>
                <p className="m-0! mb-6! border-r-4 pr-4" style={{ borderColor: YELLOW, color: ink.sub, fontSize: '1.08rem', lineHeight: 1.75 }}>
                  {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-6">
                  <div>
                    <h3 className="m-0! mb-3!" style={{ color: YELLOW, fontSize: '1.15rem', fontWeight: 800, letterSpacing: 0 }}>
                      מה כולל הטיפול?
                    </h3>
                    <ul className="list-none m-0! p-0! space-y-2">
                      {service.details.slice(0, 4).map((detail) => (
                        <li key={detail} className="m-0! flex items-start gap-2" style={{ color: PAPER }}>
                          <Check className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: YELLOW }} aria-hidden="true" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="m-0! mb-3!" style={{ color: YELLOW, fontSize: '1.15rem', fontWeight: 800, letterSpacing: 0 }}>
                      למי מתאים?
                    </h3>
                    <ul className="list-none m-0! p-0! space-y-2">
                      {service.audience.map((item) => (
                        <li key={item} className="m-0! flex items-start gap-2" style={{ color: PAPER }}>
                          <Check className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: YELLOW }} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <h3 className="m-0! mb-2!" style={{ color: YELLOW, fontSize: '1.15rem', fontWeight: 800, letterSpacing: 0 }}>
                  איך מתקדמים?
                </h3>
                <p className="m-0! mb-6!" style={{ color: ink.sub, fontSize: '1.02rem', lineHeight: 1.75 }}>
                  {service.expectedResults}
                </p>
                <BoldCtaRow surface="ink" page="services" section={service.id} />
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  <Link href={service.blogHref} className="inline-flex items-center gap-1.5 font-bold underline underline-offset-4" style={{ color: YELLOW }}>
                    {service.blogLabel}
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {service.extraHref ? (
                    <Link href={service.extraHref} className="inline-flex items-center gap-1.5 font-bold underline underline-offset-4" style={{ color: YELLOW }}>
                      {service.extraLabel}
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
              <div className="flex-1 w-full">
                <div className="relative pt-3 pb-5">
                  <div className="absolute inset-x-0 top-3 bottom-5 translate-x-3 translate-y-3" style={{ background: YELLOW }} aria-hidden="true" />
                  <div className="relative aspect-[4/3] overflow-hidden ring-[6px] ring-white">
                    <ServiceImage
                      src={service.imagePath}
                      fallbackSrc={service.imagePath}
                      alt={`${service.title} - טיפול פיזיותרפי מקצועי בקליניקת פיזיותרפיה.פלוס באשדוד`}
                      className="object-cover w-full h-full"
                      sizes="(max-width: 1024px) 100vw, 45vw"
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </BoldSection>

      <BoldContact source="service" page="services" index="03" title={<>קובעים <br />תור.</>} />
    </div>
  )
}
