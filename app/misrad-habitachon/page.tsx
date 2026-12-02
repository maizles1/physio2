import { Metadata } from 'next'
import HomeBacklink from '@/components/HomeBacklink'
import Image from 'next/image'
import Link from 'next/link'
import {
  Activity, Bone, CalendarCheck, ChevronLeft, CircleCheck, Dumbbell, ExternalLink, FileCheck, GraduationCap,
  Hand, HeartPulse, House, LifeBuoy, Medal, Phone, PhoneCall, ScanSearch,
  ShieldCheck, TrendingUp, Waves,
} from 'lucide-react'
import MeuhedetStickyCTA from '@/components/MeuhedetStickyCTA'
import MeuhedetContactLink from '@/components/MeuhedetContactLink'
import { BoldContact, BoldReviews } from '@/components/home/BoldSections'
import { BoldBreadcrumbs, BoldCtaRow, BoldFaqList, BoldHeading, BoldSection, INK, PAPER, SURFACES, YELLOW, display } from '@/components/home/boldTheme'
import { getUniversitySchema, getClinicPostalAddress, getOpeningHoursSpecification, getAshdodAreaServed, clinicSchemaIds, clinicEntity, clinicGeo } from '@/config/geo.config'
import { seoConfig, getContactPhoneTel } from '@/config/seo.config'
import TeamPhysioCard, { therapistNames } from '@/components/TeamPhysioCard'

export const metadata: Metadata = {
  title: 'פיזיותרפיה לזכאי משרד הביטחון | אשדוד',
  description:
    'ספק מוכר של משרד הביטחון לפיזיותרפיה באשדוד. פיזיותרפיה.פלוס – אנדריי מייזלס, M.Sc. טיפול אישי לזכאים, ליווי בתהליך ותור מהיר. התקשרו או שלחו WhatsApp.',
  keywords: [
    'פיזיותרפיה משרד הביטחון',
    'פיזיותרפיה משרד הביטחון אשדוד',
    'פיזיותרפיסט ספק משרד הביטחון',
    'פיזיותרפיה נכי משרד הביטחון',
    'פיזיותרפיה נכי משרד הביטחון אשדוד',
    'התחייבות פיזיותרפיה אגף השיקום',
    'פיזיותרפיה.פלוס אנדריי מייזלס',
  ],
  openGraph: {
    title: 'פיזיותרפיה לזכאי משרד הביטחון | אשדוד | פיזיותרפיה.פלוס',
    description:
      'ספק מוכר של משרד הביטחון לפיזיותרפיה באשדוד. התקשרו או שלחו WhatsApp – נשמח לעזור גם בתהליך.',
    url: 'https://physio-plus.co.il/misrad-habitachon',
    type: 'website',
    locale: 'he_IL',
    images: [
      {
        url: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
        width: 1200,
        height: 630,
        alt: 'אנדריי מייזלס – פיזיותרפיה לזכאי משרד הביטחון באשדוד',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'פיזיותרפיה לזכאי משרד הביטחון | אשדוד | פיזיותרפיה.פלוס',
    description: 'ספק מוכר של משרד הביטחון לפיזיותרפיה באשדוד. התקשרו או שלחו WhatsApp לקביעת תור.',
    images: ['https://physio-plus.co.il/images/andrey-meizels.JPG'],
  },
  alternates: {
    canonical: 'https://physio-plus.co.il/misrad-habitachon',
  },
  other: {
    'geo.region': 'IL',
    'geo.placename': 'אשדוד',
  },
}

const phoneTel = getContactPhoneTel()
const WHATSAPP_TEXT = 'שלום, פניתי דרך הדף של משרד הביטחון באתר ואשמח לתיאום טיפול'
const PAGE = 'misrad-habitachon'


const treatments = [
  {
    title: 'כאבי גב וצוואר',
    description: 'כאבים חריפים וממושכים, נוקשות והגבלה בתנועה – עם תוכנית טיפול ותרגול מותאמת.',
    href: '/services/back-pain-ashdod',
  },
  {
    title: 'כאבי כתף וברך',
    description: 'כאבי מפרקים, הגבלה בטווחי תנועה וחולשה – אבחון תנועה וכוח וטיפול לפי הממצאים.',
    href: '/services/knee-pain-ashdod',
  },
  {
    title: 'שיקום לאחר ניתוח',
    description: 'ליווי הדרגתי אחרי ניתוחים אורתופדיים – מהשלבים הראשונים ועד חזרה לתפקוד.',
    href: '/services/post-surgery-ashdod',
  },
  {
    title: 'שיקום לאחר פציעה',
    description: 'שיפור כוח, יציבות ותפקוד אחרי פגיעות שריר-שלד, בקצב שמתאים לכם.',
    href: '/services',
  },
  {
    title: 'סחרחורות ושיווי משקל',
    description: 'שיקום וסטיבולרי לסחרחורות, ורטיגו ובעיות שיווי משקל.',
    href: '/vertigo-ashdod',
  },
  {
    title: 'ביקורי בית באשדוד',
    description: 'כשקשה להגיע לקליניקה – פיזיותרפיה בבית. שאלו אותנו אם זה אפשרי במסגרת הזכאות שלכם.',
    href: '/services/home-visits-ashdod',
  },
]

const clinicPhotos = [
  {
    src: '/images/carousel/clinic-1.jpg',
    alt: 'אנדריי מייזלס עם ג\'ודוקא מנבחרת ישראל אחרי זכייה במדליה',
  },
  {
    src: '/images/carousel/clinic-2.jpg',
    alt: 'אנדריי מייזלס עם ספורטאי נבחרת ישראל באליפות העולם בג\'ודו',
  },
  {
    src: '/images/carousel/clinic-5.jpg',
    alt: 'אנדריי מייזלס באליפות העולם בג\'ודו, דוחא 2023',
  },
]

/** Personal area of the Ministry of Defense Rehabilitation Department, where the approval is issued. */
const SHIKUM_PERSONAL_AREA_URL = 'https://myshikum.mod.gov.il/'

const steps = [
  {
    n: 1,
    title: 'מפיקים התחייבות באזור האישי',
    description:
      'נכנסים לאזור האישי באתר אגף השיקום של משרד הביטחון ומפיקים באופן עצמאי התחייבות לטיפולי פיזיותרפיה בקליניקה "פיזיותרפיה.פלוס – אנדריי מייזלס".',
  },
  {
    n: 2,
    title: 'מתקשרים אלינו לקביעת תור',
    description:
      'עם ההתחייבות ביד – מתקשרים או שולחים הודעה ב-WhatsApp, ומתאמים תור קרוב בקליניקה באשדוד.',
  },
  {
    n: 3,
    title: 'מגיעים לטיפול',
    description:
      'לטיפול הראשון מביאים תעודת זהות, ואם יש – מסמכים רפואיים ובדיקות הדמיה.',
  },
  {
    n: 4,
    title: 'צריכים עזרה?',
    description:
      'לא מצליחים להפיק את ההתחייבות או לא בטוחים איך? התקשרו אלינו ונעזור.',
  },
]

const faqs = [
  {
    q: 'האם אתם ספק מוכר של משרד הביטחון?',
    a: 'כן. הקליניקה "פיזיותרפיה.פלוס – אנדריי מייזלס" מוכרת כספק של משרד הביטחון לטיפולי פיזיותרפיה.',
  },
  {
    q: 'איך מגיעים לטיפול אצלכם?',
    a: 'מפיקים באופן עצמאי התחייבות לטיפולי פיזיותרפיה באזור האישי באתר אגף השיקום של משרד הביטחון, ואז פשוט מתקשרים אלינו לקביעת תור. אין צורך להגיע קודם לסניף.',
  },
  {
    q: 'לא הצלחתי להפיק התחייבות באזור האישי – מה עושים?',
    a: 'התקשרו אלינו או שלחו הודעה ב-WhatsApp. נסביר איך עושים את זה, ואם צריך – נכוון אתכם לגורם המתאים באגף השיקום.',
  },
  {
    q: 'מי יכול לקבל טיפול במסגרת משרד הביטחון?',
    a: 'הזכאות נקבעת על ידי הגורמים המוסמכים, לפי ההכרה והזכאות האישית שלכם. אם אינכם בטוחים מה מגיע לכם – בדקו מול הגורם המטפל, ואנחנו נשמח לעזור להבין את התהליך.',
  },
  {
    q: 'מה צריך להביא לטיפול הראשון?',
    a: 'תעודת זהות ומסמכים רפואיים רלוונטיים. את ההתחייבות מפיקים מראש באזור האישי. אם יש בידיכם בדיקות הדמיה (MRI/אולטרסאונד/רנטגן) – מומלץ להביא גם אותן.',
  },
  {
    q: 'האם יש השתתפות עצמית?',
    a: 'זה תלוי בזכאות שלכם. נסביר את הפרטים במעמד קביעת התור.',
  },
  {
    q: 'האם אפשר לקבל טיפול בבית?',
    a: 'הקליניקה מציעה ביקורי בית באשדוד והסביבה. שאלו אותנו אם ביקורי בית אפשריים במסגרת הזכאות שלכם.',
  },
  {
    q: 'אין לי זכאות דרך משרד הביטחון – מה אפשרי?',
    a: 'אפשר להגיע באופן פרטי, דרך מאוחדת (לפציעות ספורט) או לבדוק החזרים בביטוח המשלים והפרטי. התקשרו אלינו או שלחו הודעה ב-WhatsApp ונסביר את האפשרויות.',
  },
]

const treatmentIcons = [Activity, Bone, HeartPulse, Dumbbell, Waves, House]
const stepIcons = [FileCheck, PhoneCall, CalendarCheck, LifeBuoy]

export default function MisradHabitachonPage() {
  const medicalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    '@id': clinicSchemaIds.medicalBusiness,
    name: clinicEntity.brandHe,
    description:
      'קליניקת פיזיותרפיה באשדוד, ספק מוכר של משרד הביטחון לטיפולי פיזיותרפיה ושיקום.',
    url: seoConfig.siteUrl,
    telephone: clinicEntity.phoneE164,
    email: seoConfig.contact.email,
    image: `${seoConfig.siteUrl}/images/andrey-meizels.JPG`,
    address: getClinicPostalAddress(),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: clinicGeo.latitude,
      longitude: clinicGeo.longitude,
    },
    openingHoursSpecification: getOpeningHoursSpecification(),
    areaServed: getAshdodAreaServed(),
    medicalSpecialty: ['Physiotherapy', 'PhysicalTherapy'],
    availableService: treatments.map((i) => ({
      '@type': 'MedicalProcedure',
      name: i.title,
      description: i.description,
    })),
    paymentAccepted: ['משרד הביטחון', 'מזומן', 'כרטיס אשראי'],
    isAcceptingNewPatients: true,
  }

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'אנדריי מייזלס',
    jobTitle: 'פיזיותרפיסט (M.Sc)',
    image: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
    description: 'פיזיותרפיסט בעל תואר שני (M.Sc) מאוניברסיטת אריאל, לשעבר פיזיותרפיסט נבחרת ישראל בג\'ודו, ספק משרד הביטחון לפיזיותרפיה באשדוד.',
    alumniOf: getUniversitySchema(),
    worksFor: {
      '@type': 'MedicalBusiness',
      '@id': clinicSchemaIds.medicalBusiness,
      name: clinicEntity.brandHe,
    },
    url: 'https://physio-plus.co.il/about',
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }

  const highlights = ['ספק מוכר של משרד הביטחון', 'התחייבות עצמאית באזור האישי', 'פיזיותרפיסט נבחרת ישראל לשעבר', '5.0 בגוגל']

  const firstVisit = [
    { Icon: ScanSearch, text: 'אבחון תנועה וכוח – זיהוי מגבלות וחולשות' },
    { Icon: Hand, text: 'טיפול ידני, תרגילים מותאמים והדרכה לתנועה בטוחה ביום-יום' },
    { Icon: TrendingUp, text: 'מעקב התקדמות ועדכון התוכנית בכל מפגש' },
  ]

  const whatToBring = [
    'התחייבות לטיפולי פיזיותרפיה בקליניקה "פיזיותרפיה.פלוס – אנדריי מייזלס" – מפיקים מראש באזור האישי באתר אגף השיקום',
    'תעודת זהות',
    'מסמכים רפואיים רלוונטיים ובדיקות הדמיה (MRI, רנטגן, אולטרסאונד) – אם קיימים',
    'בגדים נוחים',
  ]

  const paper = SURFACES.paper
  const ink = SURFACES.ink
  const h2 = (color: string) => ({ color, fontSize: 'clamp(2.4rem, 8vw, 4rem)', lineHeight: 0.92, fontWeight: 700, letterSpacing: 0 })

  return (
    <div>
      {[medicalBusinessSchema, personSchema, faqSchema].map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: INK }}>
        <svg className="pointer-events-none absolute -left-40 -top-40 h-[640px] w-[640px] opacity-[0.07]" viewBox="0 0 640 640" fill="none" aria-hidden="true">
          {[300, 240, 180, 120, 60].map((r) => (
            <circle key={r} cx="320" cy="320" r={r} stroke="#ffffff" strokeWidth="2" />
          ))}
        </svg>
        <div className="container mx-auto px-5 relative pt-5 pb-12 sm:pt-10 lg:py-16">
          <BoldBreadcrumbs
            items={[
              { label: 'דף בית', href: '/' },
              { label: 'משרד הביטחון – פיזיותרפיה', href: '/misrad-habitachon' },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-14 items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 text-sm font-extrabold" style={{ background: YELLOW, color: INK }}>
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                ספק מוכר של משרד הביטחון
              </div>
              <h1 className={`${display.className} m-0!`} style={{ color: PAPER, fontSize: 'clamp(3.2rem, 11vw, 6.5rem)', lineHeight: 0.9, fontWeight: 700, letterSpacing: 0 }}>
                <span className="block">פיזיותרפיה לזכאי</span>{' '}
                <span className="block" style={{ color: YELLOW }}>
                  משרד הביטחון
                </span>{' '}
                <span className="block">באשדוד</span>
              </h1>
              <p className="m-0! mt-5! max-w-xl" style={{ color: ink.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
                הקליניקה מוכרת כספק של <strong style={{ color: PAPER }}>משרד הביטחון</strong>. נכי משרד הביטחון הזכאים לטיפולי פיזיותרפיה יכולים
                לקבל אצלנו טיפול אישי, מקצועי וזמין באשדוד, על ידי פיזיותרפיסט בעל תואר שני שהיה פיזיותרפיסט נבחרת ישראל.
              </p>
              <div className="mt-6">
                <BoldCtaRow surface="ink" page={PAGE} section="hero" whatsappText={WHATSAPP_TEXT} />
              </div>
              <div className="mt-4 text-sm font-bold" style={{ color: PAPER }}>
                מפיקים התחייבות באזור האישי באתר אגף השיקום ומתקשרים אלינו לקביעת תור
              </div>
            </div>
            <div className="relative mx-auto w-[92%] max-w-lg lg:w-full pt-4 pb-8">
              <div className="absolute inset-x-0 top-4 bottom-8 translate-x-4 translate-y-4" style={{ background: YELLOW }} aria-hidden="true" />
              <div className="relative aspect-[16/11] lg:aspect-[4/3] overflow-hidden ring-[6px] ring-white shadow-2xl">
                <Image
                  src="/images/andrey-meizels.JPG"
                  alt="אנדריי מייזלס – פיזיותרפיסט, ספק משרד הביטחון באשדוד"
                  fill
                  priority
                  className="object-cover object-[center_20%]"
                  sizes="(max-width: 1024px) 92vw, 45vw"
                />
              </div>
              <div className="absolute top-1 right-8 h-7 w-24 rotate-[8deg] opacity-85" style={{ background: YELLOW }} aria-hidden="true" />
              {/* Ministry of Defense badge on the image corner */}
              <div className="absolute bottom-0 left-4 flex items-center gap-3 bg-white px-4 py-2.5 rotate-[-2deg]" style={{ border: `2px solid ${INK}`, boxShadow: `4px 4px 0 ${INK}` }}>
                <Image
                  src="/images/insurance/Ministry-of-defense-logo.png"
                  alt="סמל משרד הביטחון – ספק מוכר"
                  width={160}
                  height={158}
                  sizes="48px"
                  className="object-contain"
                  style={{ height: 44, width: 'auto', maxWidth: 48 }}
                />
                <div>
                  <div className="text-sm font-extrabold leading-tight" style={{ color: INK }}>
                    ספק מוכר
                  </div>
                  <div className="text-xs font-medium" style={{ color: '#4b5060' }}>
                    של משרד הביטחון
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ background: YELLOW }}>
          <ul className="container mx-auto px-5 py-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 list-none m-0!">
            {highlights.map((item, i) => (
              <li key={item} className={`${display.className} m-0! flex items-center gap-6 text-[1.5rem] leading-none`} style={{ color: INK }}>
                {i > 0 && (
                  <span aria-hidden="true" style={{ color: '#1E78B8' }}>
                    ✦
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <BoldSection surface="paper">
        <BoldHeading surface="paper" index="01" label="ארבעה צעדים" title="איך זה עובד?" />
        <p className="m-0! mb-8! max-w-2xl" style={{ color: paper.sub, fontSize: '1.08rem', lineHeight: 1.75 }}>
          מפיקים התחייבות באופן עצמאי, מתקשרים אלינו – ומתחילים טיפול.
        </p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 list-none m-0! p-0!">
          {steps.map((step, i) => {
            const Icon = stepIcons[i]
            return (
              <li key={step.n} className="m-0! border-2 bg-white p-5" style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="flex h-12 w-12 items-center justify-center" style={{ background: YELLOW }}>
                    <Icon className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />
                  </span>
                  <span className={`${display.className} text-[3rem] leading-none`} style={{ color: paper.accent }} aria-hidden="true">
                    0{step.n}
                  </span>
                </div>
                <h3 className="m-0! mb-1.5!" style={{ color: INK, fontSize: '1.15rem', fontWeight: 800, letterSpacing: 0 }}>
                  {step.title}
                </h3>
                <p className="m-0!" style={{ color: paper.sub, fontSize: '0.96rem', lineHeight: 1.7 }}>
                  {step.description}
                </p>
              </li>
            )
          })}
        </ol>
        <div className="mt-8 max-w-2xl">
          <HomeBacklink seed="misrad-habitachon" />
        </div>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href={SHIKUM_PERSONAL_AREA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#14161F] px-6 py-3.5 font-bold text-[#F3EEE5] shadow-[4px_4px_0_#FFD23F]"
          >
            לאזור האישי באתר אגף השיקום
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <MeuhedetContactLink
            page={PAGE}
            type="phone"
            href={`tel:${phoneTel}`}
            section="steps"
            className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#14161F] px-6 py-3 font-bold text-[#14161F] hover:bg-white transition-colors"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            יש לי התחייבות – לקביעת תור
          </MeuhedetContactLink>
        </div>
      </BoldSection>

      {/* Who treats */}
      <BoldSection surface="ink">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 md:gap-14 items-center">
          <div className="relative mx-auto w-full max-w-xs md:max-w-none pt-4 pb-6">
            <div className="absolute inset-x-0 top-4 bottom-6 translate-x-4 translate-y-4" style={{ background: YELLOW }} aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden ring-[6px] ring-white">
              <Image src={clinicPhotos[0].src} alt={clinicPhotos[0].alt} fill className="object-cover" sizes="(max-width: 768px) 320px, 400px" loading="lazy" />
            </div>
          </div>
          <div>
            <BoldHeading surface="ink" index="02" label={therapistNames()} title="מי מטפל בכם?" />
            <p className="m-0! mb-4! font-bold" style={{ color: YELLOW }}>
              מרכז כלניות, אשדוד · ספק משרד הביטחון
            </p>
            <h3 className={`${display.className} m-0! mb-1!`} style={{ color: PAPER, fontSize: '2.2rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>
              אנדריי מייזלס
            </h3>
            <p className="m-0! mb-3! text-sm font-medium" style={{ color: ink.sub }}>
              פיזיותרפיסט (M.Sc) · פיזיותרפיה.פלוס – אנדריי מייזלס
            </p>
            <p className="m-0! mb-5!" style={{ color: ink.sub, fontSize: '1.05rem', lineHeight: 1.8 }}>
              פיזיותרפיסט לשעבר של נבחרת ישראל בג&apos;ודו, מתמחה בשיקום אורתופדי ובשיקום לאחר פציעות וניתוחים. מטפל בזכאי משרד
              הביטחון בקליניקה באשדוד.
            </p>
            <ul className="space-y-3 list-none m-0! p-0!">
              {[
                { Icon: GraduationCap, t: 'תואר שני בפיזיותרפיה, אוניברסיטת אריאל' },
                { Icon: Medal, t: 'ניסיון רב בעבודה עם ספורטאי עילית ושיקום חזרה לפעילות' },
                { Icon: ShieldCheck, t: 'ספק רשמי: פיזיותרפיה.פלוס – אנדריי מייזלס' },
              ].map(({ Icon, t }) => (
                <li key={t} className="m-0! flex items-center gap-3" style={{ color: PAPER }}>
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center" style={{ background: YELLOW }}>
                    <Icon className="h-5 w-5" style={{ color: INK }} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/about" className="mt-5 inline-flex items-center gap-1 text-sm font-bold underline underline-offset-4" style={{ color: YELLOW }}>
              עוד עליי
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <TeamPhysioCard />
          <div className="grid grid-cols-2 gap-5 min-h-[180px]">
            {clinicPhotos.slice(1).map((photo, i) => (
              <div key={photo.src} className={`relative overflow-hidden ring-[5px] ring-white min-h-[180px] ${i === 0 ? 'rotate-[2deg]' : 'rotate-[-2deg]'}`}>
                <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <p className="m-0! mt-6! text-center text-sm font-bold" style={{ color: ink.sub }}>
          מהעבודה עם נבחרת ישראל בג&apos;ודו, אותו סטנדרט בקליניקה באשדוד
        </p>
      </BoldSection>

      {/* First visit + what to bring */}
      <BoldSection surface="yellow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div>
            <BoldHeading surface="yellow" index="03" label="הביקור הראשון" title="פיזיותרפיה במסגרת משרד הביטחון – מה מצפה לכם בביקור הראשון?" />
            <p className="m-0! mb-6!" style={{ color: INK, fontSize: '1.05rem', lineHeight: 1.8 }}>
              בפגישה הראשונה נערוך הערכה מקיפה: שיחה על הרקע והתלונות, בדיקה תנועתית ותכנון תוכנית טיפול אישית. המטרה – להבין
              את מקור הכאב, לשפר תפקוד ולהחזיר ביטחון בתנועה ביום-יום. את ההתחייבות מפיקים מראש באופן עצמאי באזור האישי, ואם
              צריך – נעזור בהסבר במעמד קביעת התור.
            </p>
            <ul className="flex flex-col gap-3 list-none m-0! p-0!">
              {firstVisit.map(({ Icon, text }) => (
                <li key={text} className="m-0! flex items-center gap-4 border-2 bg-white p-4" style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center" style={{ background: INK }}>
                    <Icon className="h-5 w-5" style={{ color: YELLOW }} aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed" style={{ color: INK }}>
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6 sm:p-8" style={{ background: INK }}>
            <h2 className={`${display.className} m-0! mb-3!`} style={{ color: YELLOW, fontSize: 'clamp(2.2rem, 7vw, 3rem)', lineHeight: 0.95, fontWeight: 700, letterSpacing: 0 }}>
              מה להביא לתור הראשון?
            </h2>
            <p className="m-0! mb-5!" style={{ color: ink.sub, lineHeight: 1.7 }}>
              כדי שהטיפול יתחיל בצורה חלקה, מומלץ להגיע מוכנים עם המסמכים הבאים:
            </p>
            <ul className="flex flex-col gap-3 list-none m-0! p-0!">
              {whatToBring.map((item) => (
                <li key={item} className="m-0! flex items-start gap-3 leading-relaxed" style={{ color: PAPER }}>
                  <CircleCheck className="h-5 w-5 flex-shrink-0 mt-1" style={{ color: YELLOW }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </BoldSection>

      <BoldReviews index="04" count={3} />

      {/* What we treat */}
      <BoldSection surface="paper">
        <BoldHeading surface="paper" index="05" label="תחומי טיפול" title="במה אנחנו מטפלים?" />
        <p className="m-0! mb-8! max-w-2xl" style={{ color: paper.sub, fontSize: '1.08rem', lineHeight: 1.75 }}>
          זכאי משרד הביטחון מקבלים אצלנו טיפול מותאם אישית – מכאבים יומיומיים ועד שיקום לאחר ניתוח או פציעה.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {treatments.map((injury, i) => {
            const Icon = treatmentIcons[i]
            return (
              <article key={injury.title} className="flex gap-4 border-2 bg-white p-5 lg:flex-col lg:gap-3" style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center" style={{ background: YELLOW }}>
                  <Icon className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="m-0! mb-1.5!" style={{ color: INK, fontSize: '1.15rem', fontWeight: 800, letterSpacing: 0 }}>
                    <Link href={injury.href} className="hover:underline underline-offset-4">
                      {injury.title}
                    </Link>
                  </h3>
                  <p className="m-0! mb-2! text-sm" style={{ color: paper.sub, lineHeight: 1.7 }}>
                    {injury.description}
                  </p>
                  <Link href={injury.href} className="text-sm font-bold underline underline-offset-4 inline-flex items-center gap-1" style={{ color: INK }}>
                    לפרטים נוספים
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </BoldSection>

      {/* Why us */}
      <BoldSection surface="ink">
        <h2 className={`${display.className} m-0! mb-8!`} style={h2(PAPER)}>
          למה לבחור בפיזיותרפיה.פלוס לטיפול במסגרת משרד הביטחון?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          {[
            'ספק מוכר של משרד הביטחון – פיזיותרפיה.פלוס – אנדריי מייזלס',
            'פיזיותרפיסט (M.Sc) עם ניסיון בשיקום אורתופדי ושיקום אחרי ניתוחים',
            'פיזיותרפיסט לשעבר של נבחרת ישראל בג\'ודו',
            'קליניקה מקצועית במרכז כלניות, אשדוד',
            'תהליך פשוט: מפיקים התחייבות באזור האישי ומתקשרים לקביעת תור',
            'תוכנית טיפול ושיקום מותאמת אישית',
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 border-t pt-4" style={{ borderColor: ink.rule }}>
              <CircleCheck className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: YELLOW }} aria-hidden="true" />
              <span className="leading-relaxed" style={{ color: PAPER }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </BoldSection>

      <BoldContact
        source="misrad-habitachon"
        page={PAGE}
        whatsappText={WHATSAPP_TEXT}
        index="06"
        formSubtitle="השאירו שם וטלפון ונחזור אליכם לתיאום טיפול במסגרת משרד הביטחון."
        title={
          <>
            התקשרו אלינו <br />
            לתיאום טיפול.
          </>
        }
      />

      {/* FAQ */}
      <BoldSection surface="paper">
        <div className="max-w-3xl">
          <BoldHeading surface="paper" index="07" label="שאלות נפוצות" title="שאלות נפוצות – פיזיותרפיה במסגרת משרד הביטחון" />
          <p className="m-0! mb-6!" style={{ color: paper.sub, fontSize: '1.05rem' }}>
            מה חשוב לדעת לפני שמתחילים טיפול במסגרת משרד הביטחון.
          </p>
          <BoldFaqList surface="paper" faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
          <p className="m-0! mt-8! text-sm" style={{ color: paper.sub }}>
            לא מצאתם תשובה?{' '}
            <Link href="/faq" className="font-bold underline underline-offset-4" style={{ color: INK }}>
              שאלות נפוצות כלליות
            </Link>{' '}
            או{' '}
            <MeuhedetContactLink page={PAGE} type="phone" href={`tel:${phoneTel}`} section="faq" className="font-bold underline underline-offset-4 text-[#14161F]">
              התקשרו אלינו ישירות
            </MeuhedetContactLink>
            .
          </p>
        </div>
      </BoldSection>

      {/* Bottom CTA band */}
      <section className="py-14" style={{ background: YELLOW }}>
        <div className="container mx-auto px-5 text-center">
          <h2 className={`${display.className} m-0! mb-3!`} style={h2(INK)}>
            מוכנים להתחיל את השיקום?
          </h2>
          <p className="m-0! mb-7!" style={{ color: INK, fontSize: '1.1rem' }}>
            זכאי משרד הביטחון – צוות הקליניקה כאן בשבילכם, מהשיחה הראשונה ועד סוף השיקום. שיחת ייעוץ ראשונית ללא התחייבות.
          </p>
          <BoldCtaRow surface="yellow" page={PAGE} section="bottom-cta" whatsappText={WHATSAPP_TEXT} center />
        </div>
      </section>

      <MeuhedetStickyCTA page={PAGE} whatsappText={WHATSAPP_TEXT} />
    </div>
  )
}
