import { Metadata } from 'next'
import HomeBacklink from '@/components/HomeBacklink'
import Image from 'next/image'
import Link from 'next/link'
import {
  Activity, Bone, CalendarCheck, CircleCheck, Dumbbell, FileCheck, Footprints, GraduationCap,
  Hand, HeartPulse, LifeBuoy, Medal, ScanSearch, ShieldCheck,
  Stethoscope, TrendingUp, Zap, ArrowLeft,
} from 'lucide-react'
import MeuhedetStickyCTA from '@/components/MeuhedetStickyCTA'
import MeuhedetContactLink from '@/components/MeuhedetContactLink'
import TeamPhysioCard, { therapistNames } from '@/components/TeamPhysioCard'
import { BoldContact, BoldReviews } from '@/components/home/BoldSections'
import { BoldBreadcrumbs, BoldCtaRow, BoldFaqList, BoldHeading, BoldSection, INK, PAPER, SURFACES, YELLOW, display } from '@/components/home/boldTheme'
import { getUniversitySchema, getClinicPostalAddress, getOpeningHoursSpecification, getAshdodAreaServed, clinicSchemaIds, clinicEntity, clinicGeo } from '@/config/geo.config'
import { seoConfig, getContactPhoneTel } from '@/config/seo.config'

export const metadata: Metadata = {
  title: 'פיזיותרפיה לפציעות ספורט – מאוחדת | אשדוד',
  description:
    'ספק מאוחדת רשמי לפיזיותרפיה ופציעות ספורט באשדוד. פיזיותרפיה.פלוס – אנדריי מייזלס, M.Sc, פיזיותרפיסט לשעבר של נבחרת ישראל. התקשרו או שלחו WhatsApp לקביעת תור.',
  keywords: [
    'פיזיותרפיה מאוחדת',
    'פיזיותרפיה מאוחדת אשדוד',
    'פציעות ספורט מאוחדת',
    'פיזיותרפיסט מאוחדת אשדוד',
    'ספק מאוחדת פיזיותרפיה',
    'פיזיותרפיה.פלוס אנדריי מייזלס',
    'טיפול בפציעות ספורט אשדוד',
    'שיקום ספורטאים מאוחדת',
    'פיזיותרפיה דרך קופת חולים',
  ],
  openGraph: {
    title: 'פיזיותרפיה לפציעות ספורט – מאוחדת | אשדוד | פיזיותרפיה.פלוס',
    description:
      'ספק מאוחדת לפיזיותרפיה ופציעות ספורט באשדוד. התקשרו או שלחו WhatsApp לקביעת תור – נשמח לעזור בתהליך מול מאוחדת.',
    url: 'https://physio-plus.co.il/meuhedet',
    type: 'website',
    locale: 'he_IL',
    images: [
      {
        url: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
        width: 1200,
        height: 630,
        alt: 'אנדריי מייזלס – פיזיותרפיה לפציעות ספורט במסגרת מאוחדת באשדוד',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'פיזיותרפיה לפציעות ספורט – מאוחדת | אשדוד | פיזיותרפיה.פלוס',
    description:
      'ספק מאוחדת לפיזיותרפיה ופציעות ספורט באשדוד. התקשרו או שלחו WhatsApp לקביעת תור.',
    images: ['https://physio-plus.co.il/images/andrey-meizels.JPG'],
  },
  alternates: {
    canonical: 'https://physio-plus.co.il/meuhedet',
  },
  other: {
    'geo.region': 'IL',
    'geo.placename': 'אשדוד',
  },
}

const phoneTel = getContactPhoneTel()
const WHATSAPP_TEXT = 'שלום, פניתי דרך הדף של מאוחדת באתר ואשמח לתיאום טיפול לפציעת ספורט'

const PAGE = 'meuhedet'

const injuries = [
  {
    title: 'כאבי גב תחתון ופציעות גב',
    description: 'פציעות גב הקשורות לעומסי אימון, ריצה, הרמת משקולות והליכה ממושכת.',
    href: '/services/back-pain-ashdod',
  },
  {
    title: 'פציעות ברך',
    description: 'מניסקוס, רצועות צולבות (ACL/PCL), פציעות סחוס וכאבי קדמת הברך אצל רצים.',
    href: '/services/knee-pain-ashdod',
  },
  {
    title: 'פציעות כתף',
    description: 'מסובב הכתף (Rotator Cuff), פריקות חוזרות, דלקות גידים וכאבי כתף אצל שחיינים וטניסאים.',
    href: '/services/shoulder-pain-ashdod',
  },
  {
    title: 'פציעות קרסול וכף רגל',
    description: 'נקעים, אי-יציבות כרונית, פאשייטיס פלנטריס וטיפול בפציעות חוזרות.',
    href: '/services',
  },
  {
    title: 'דלקות גידים ושרירים',
    description: 'אכילס, מרפק טניסאי, מרפק גולפאי ומשיכות שרירים בריצה ובאימוני כוח.',
    href: '/services/back-pain-ashdod',
  },
  {
    title: 'שיקום פוסט-ניתוחי',
    description:
      'החזרה הדרגתית לפעילות לאחר ניתוחי ברך, כתף וקרסול – עד חזרה מלאה לספורט.',
    href: '/services/post-surgery-ashdod',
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

const steps = [
  {
    n: 1,
    title: 'הוצאת הפניה מרופא מאוחדת',
    description:
      'מקבלים הפניה לפיזיותרפיה מהרופא במאוחדת, ובה מצוין שהפציעה אירעה במהלך פעילות ספורט.',
  },
  {
    n: 2,
    title: 'הוצאת התחייבות לקליניקה שלנו',
    description:
      'דרך הסניף של מאוחדת שבו אתם רשומים – מבקשים התחייבות לקליניקה הרשומה במאוחדת בשם "פיזיותרפיה.פלוס – אנדריי מייזלס".',
  },
  {
    n: 3,
    title: 'תיאום תור מהיר',
    description:
      'יוצרים איתנו קשר ומתאמים תור קרוב בקליניקה באשדוד בשעות שנוחות לכם.',
  },
  {
    n: 4,
    title: 'כאן בשבילכם לכל שאלה',
    description:
      'במידה ויש בעיות בתהליך מול מאוחדת או שאלות כלשהן – אל תהססו ליצור איתנו קשר ונשמח לעזור.',
  },
]

const faqs = [
  {
    q: 'האם אתם באמת ספק רשמי של מאוחדת?',
    a: 'כן. הקליניקה עובדת מול מאוחדת כספק מוכר לפיזיותרפיה, כך שניתן לקבל טיפולים במסגרת הזכאות של חברי הקופה.',
  },
  {
    q: 'מה צריך להביא לטיפול הראשון?',
    a: 'הפניה/אישור מהרופא במאוחדת לפיזיותרפיה, תעודת חבר מאוחדת ותעודת זהות. אם יש בידיכם בדיקות הדמיה (MRI/אולטרסאונד/רנטגן) או חוות דעת רפואית – מומלץ להביא גם אותם.',
  },
  {
    q: 'מה ההשתתפות העצמית בכל טיפול?',
    a: 'קיימת השתתפות עצמית. יתקבל הסבר במעמד קביעת התור.',
  },
  {
    q: 'כמה טיפולים אקבל במסגרת מאוחדת?',
    a: 'מספר הטיפולים נקבע ברובו על פי ההפניה הרפואית והפרוטוקול של מאוחדת. בפועל ברוב מקרי פציעות הספורט מקובלת סדרה ראשונית של מספר טיפולים, עם אפשרות להארכה לפי הצורך הרפואי.',
  },
  {
    q: 'אני מבוטח/ת בקופה אחרת – מה אפשרי?',
    a: 'גם אם אינכם חברי מאוחדת אפשר להגיע באופן פרטי או לבדוק מסלולי החזר דרך הביטוח המשלים בקופה שלכם. התקשרו אלינו או שלחו הודעה ב-WhatsApp ונסביר את האפשרויות.',
  },
  {
    q: 'כמה טיפולים בדרך כלל נדרשים לפציעת ספורט?',
    a: 'מספר הטיפולים תלוי בסוג הפציעה, בעומקה וביעדי השיקום. בפגישה הראשונה נבנה תוכנית מותאמת ונעדכן אתכם על צפי ההתקדמות. במסגרת מאוחדת מספר הטיפולים נקבע גם לפי ההפניה והפרוטוקול של הקופה.',
  },
  {
    q: 'האם מטפלים גם בנוער וספורטאים צעירים?',
    a: 'כן. הקליניקה מטפלת גם בנוער וספורטאים צעירים עם פציעות ספורט, בכפוף להפניה ממאוחדת ולתנאי הזכאות.',
  },
]

const injuryIcons = [Activity, Bone, Dumbbell, Footprints, Zap, HeartPulse]
const stepIcons = [Stethoscope, FileCheck, CalendarCheck, LifeBuoy]

export default function MeuhedetPage() {
  const medicalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    '@id': clinicSchemaIds.medicalBusiness,
    name: clinicEntity.brandHe,
    description:
      'קליניקת פיזיותרפיה באשדוד, ספק מוכר של מאוחדת לטיפול בפציעות ספורט ושיקום אורתופדי.',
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
    medicalSpecialty: ['Physiotherapy', 'SportsMedicine', 'PhysicalTherapy'],
    availableService: injuries.map((i) => ({
      '@type': 'MedicalProcedure',
      name: i.title,
      description: i.description,
    })),
    paymentAccepted: ['קופת חולים מאוחדת', 'מזומן', 'כרטיס אשראי'],
    isAcceptingNewPatients: true,
  }

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'אנדריי מייזלס',
    jobTitle: 'פיזיותרפיסט (M.Sc)',
    image: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
    description: 'פיזיותרפיסט בעל תואר שני (M.Sc) מאוניברסיטת אריאל, לשעבר פיזיותרפיסט נבחרת ישראל בג\'ודו, ספק מאוחדת לפציעות ספורט באשדוד.',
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

  const highlights = ['ספק מוכר של מאוחדת', 'פציעות ספורט וחזרה לפעילות', 'נבחרת ישראל לשעבר · M.Sc', '5.0 בגוגל']

  const firstVisit = [
    { Icon: ScanSearch, text: 'אבחון תנועה וכוח – זיהוי מגבלות וחולשות' },
    { Icon: Hand, text: 'טיפול ידני, תרגילים מותאמים וייעוץ לחזרה בטוחה לספורט' },
    { Icon: TrendingUp, text: 'מעקב התקדמות ועדכון התוכנית בכל מפגש' },
  ]

  const whatToBring = [
    'הפניה לפיזיותרפיה מרופא מאוחדת (עם ציון שהפציעה קשורה לספורט)',
    'התחייבות/אישור לקליניקה: פיזיותרפיה.פלוס – אנדריי מייזלס',
    'תעודת חבר מאוחדת ותעודת זהות',
    'בדיקות הדמיה (MRI, רנטגן, אולטרסאונד) – אם קיימות',
    'בגדי ספורט נוחים ונעליים סגורות',
  ]

  const paper = SURFACES.paper
  const ink = SURFACES.ink
  const h2 = (color: string) => ({ color, fontSize: 'clamp(2.2rem, 7vw, 3.4rem)', lineHeight: 0.95, fontWeight: 700, letterSpacing: 0 })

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
              { label: 'מאוחדת – פציעות ספורט', href: '/meuhedet' },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-14 items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 text-sm font-extrabold" style={{ background: YELLOW, color: INK }}>
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                ספק מוכר של מאוחדת
              </div>
              <h1 className={`${display.className} m-0!`} style={{ color: PAPER, fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: 0.9, fontWeight: 700, letterSpacing: 0 }}>
                <span className="block">פיזיותרפיה לפציעות ספורט</span>{' '}
                <span className="block" style={{ color: YELLOW }}>
                  במסגרת מאוחדת באשדוד
                </span>
              </h1>
              <p className="m-0! mt-5! max-w-xl" style={{ color: ink.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
                אם אתם חברי <strong style={{ color: PAPER }}>מאוחדת</strong> ויש לכם פציעת ספורט – אתם בידיים טובות. הקליניקה היא ספק מוכר
                של מאוחדת ומציעה טיפול אישי, מקצועי וזמין באשדוד, על ידי פיזיותרפיסט בעל תואר שני שהיה פיזיותרפיסט נבחרת ישראל.
              </p>
              <div className="mt-6">
                <BoldCtaRow surface="ink" page={PAGE} section="hero" whatsappText={WHATSAPP_TEXT} />
              </div>
              <div className="mt-4 text-sm font-bold" style={{ color: PAPER }}>
                נשמח לעזור גם בתהליך מול מאוחדת · שיחת ייעוץ ראשונית ללא התחייבות
              </div>
            </div>
            <div className="relative mx-auto w-[92%] max-w-lg lg:w-full pt-4 pb-8">
              <div className="absolute inset-x-0 top-4 bottom-8 translate-x-4 translate-y-4" style={{ background: YELLOW }} aria-hidden="true" />
              <div className="relative aspect-[16/11] lg:aspect-[4/3] overflow-hidden ring-[6px] ring-white shadow-2xl">
                <Image
                  src="/images/andrey-meizels.JPG"
                  alt="אנדריי מייזלס – פיזיותרפיסט, ספק מאוחדת לפציעות ספורט באשדוד"
                  fill
                  priority
                  className="object-cover object-[center_20%]"
                  sizes="(max-width: 1024px) 92vw, 45vw"
                />
              </div>
              <div className="absolute top-1 right-8 h-7 w-24 rotate-[8deg] opacity-85" style={{ background: YELLOW }} aria-hidden="true" />
              {/* Meuhedet badge on the photo corner */}
              <div className="absolute bottom-0 right-4 flex items-center gap-3 border-2 bg-white px-4 py-2.5" style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
                <Image
                  src="/images/insurance/Meuhedet-Logo.png"
                  alt="לוגו מאוחדת – ספק רשמי"
                  width={320}
                  height={102}
                  sizes="110px"
                  className="object-contain"
                  style={{ height: 34, width: 'auto', maxWidth: 110 }}
                />
                <div>
                  <div className="text-sm font-extrabold leading-tight" style={{ color: INK }}>
                    ספק מוכר
                  </div>
                  <div className="text-xs font-medium" style={{ color: '#4b5060' }}>
                    של מאוחדת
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
        <p className="m-0! mb-8! max-w-2xl" style={{ color: paper.sub, fontSize: '1.08rem', lineHeight: 1.7 }}>
          ארבעה צעדים פשוטים מהפנייה ועד תחילת הטיפול במסגרת מאוחדת.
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
                <p className="m-0!" style={{ color: paper.sub, fontSize: '0.95rem', lineHeight: 1.7 }}>
                  {step.description}
                </p>
              </li>
            )
          })}
        </ol>
        <div className="mt-8 max-w-2xl">
          <HomeBacklink seed="meuhedet" />
        </div>
        <div className="mt-8">
          <BoldCtaRow surface="paper" page={PAGE} section="steps" whatsappText={WHATSAPP_TEXT} />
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
              מרכז כלניות, אשדוד · ספק מאוחדת רשמי
            </p>
            <h3 className={`${display.className} m-0! mb-1!`} style={{ color: PAPER, fontSize: '2.2rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>
              אנדריי מייזלס
            </h3>
            <p className="m-0! mb-3! text-sm font-bold" style={{ color: YELLOW }}>
              פיזיותרפיסט (M.Sc) · פיזיותרפיה.פלוס – אנדריי מייזלס
            </p>
            <p className="m-0! mb-5!" style={{ color: ink.sub, fontSize: '1.05rem', lineHeight: 1.8 }}>
              פיזיותרפיסט לשעבר של נבחרת ישראל בג׳ודו, מתמחה בשיקום פציעות ספורט וחזרה לפעילות. מטפל בחברי מאוחדת במסגרת הקופה.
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
            <Link href="/about" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4" style={{ color: YELLOW }}>
              עוד עליי
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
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
        <p className="m-0! mt-6! text-center text-sm font-bold" style={{ color: YELLOW }}>
          מהעבודה עם נבחרת ישראל בג׳ודו, אותו סטנדרט בקליניקה באשדוד
        </p>
      </BoldSection>

      <BoldReviews index="03" count={3} />

      {/* First visit + what to bring */}
      <BoldSection surface="yellow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div>
            <BoldHeading surface="yellow" index="04" label="הביקור הראשון" title="מה מצפה לכם בביקור הראשון?" />
            <p className="m-0! mb-6!" style={{ color: INK, fontSize: '1.05rem', lineHeight: 1.8 }}>
              בפגישה הראשונה נערוך הערכה מקיפה של הפציעה: שיחה על אופן הפציעה, בדיקה תנועתית ותכנון תוכנית טיפול אישית. המטרה –
              להבין את מקור הכאב, לשפר תפקוד ולהחזיר אתכם בהדרגה לפעילות הספורטיבית. חברי מאוחדת מגיעים עם הפניה ותעודת חבר, ונעזור גם
              בהסבר על ההשתתפות העצמית במעמד קביעת התור.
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
          <div className="p-6 sm:p-8" style={{ background: INK, boxShadow: `8px 8px 0 #1E78B8` }}>
            <h2 className={`${display.className} m-0! mb-3!`} style={h2(PAPER)}>
              מה להביא לתור הראשון במסגרת מאוחדת?
            </h2>
            <p className="m-0! mb-5!" style={{ color: ink.sub, lineHeight: 1.7 }}>
              כדי שהטיפול יתחיל בצורה חלקה, מומלץ להגיע מוכנים עם המסמכים הבאים:
            </p>
            <ul className="flex flex-col gap-3 list-none m-0! p-0!">
              {whatToBring.map((item) => (
                <li key={item} className="m-0! flex items-start gap-3 leading-relaxed" style={{ color: PAPER }}>
                  <CircleCheck className="h-5 w-5 flex-shrink-0 mt-1" style={{ color: YELLOW }} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </BoldSection>

      {/* What we treat */}
      <BoldSection surface="paper">
        <BoldHeading surface="paper" index="05" label="תחומי טיפול" title="באילו פציעות ספורט אנחנו מטפלים?" />
        <p className="m-0! mb-8! max-w-2xl" style={{ color: paper.sub, fontSize: '1.08rem', lineHeight: 1.7 }}>
          חברי מאוחדת מקבלים אצלנו טיפול מותאם אישית למגוון רחב של פציעות ספורט – מפציעות חריפות ועד שיקום מלא לאחר ניתוח.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {injuries.map((injury, i) => {
            const Icon = injuryIcons[i]
            return (
              <article key={injury.title} className="flex flex-col border-2 bg-white p-5" style={{ borderColor: INK, boxShadow: `5px 5px 0 ${INK}` }}>
                <span className="mb-3 flex h-12 w-12 items-center justify-center" style={{ background: YELLOW }}>
                  <Icon className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />
                </span>
                <h3 className="m-0! mb-1.5!" style={{ color: INK, fontSize: '1.15rem', fontWeight: 800, letterSpacing: 0 }}>
                  <Link href={injury.href} className="hover:underline underline-offset-4">
                    {injury.title}
                  </Link>
                </h3>
                <p className="m-0! mb-3! flex-1" style={{ color: paper.sub, fontSize: '0.95rem', lineHeight: 1.7 }}>
                  {injury.description}
                </p>
                <Link href={injury.href} className="inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4" style={{ color: '#1a6ea5' }}>
                  לפרטים נוספים
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            )
          })}
        </div>
      </BoldSection>

      {/* Why us */}
      <BoldSection surface="ink">
        <BoldHeading surface="ink" index="06" label="למה אנחנו" title="למה לבחור בפיזיותרפיה.פלוס לטיפול דרך מאוחדת?" />
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 list-none m-0! p-0!">
          {[
            'ספק מאוחדת רשמי – פיזיותרפיה.פלוס – אנדריי מייזלס',
            'פיזיותרפיסט (M.Sc) עם ניסיון בשיקום ספורטאי עילית',
            'פיזיותרפיסט לשעבר של נבחרת ישראל בג׳ודו',
            'קליניקה מקצועית במרכז כלניות, אשדוד',
            'ליווי בתהליך מול מאוחדת – מההפניה ועד תחילת הטיפול',
            'תוכנית טיפול ושיקום מותאמת אישית',
          ].map((item) => (
            <li key={item} className="m-0! flex items-start gap-3 border-t pt-4" style={{ borderColor: ink.rule, color: PAPER }}>
              <CircleCheck className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: YELLOW }} aria-hidden="true" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </BoldSection>

      <BoldContact
        source="meuhedet"
        page={PAGE}
        defaultArea="פציעת ספורט"
        whatsappText={WHATSAPP_TEXT}
        index="07"
        formSubtitle="השאירו שם וטלפון ונחזור אליכם לתיאום טיפול במסגרת מאוחדת."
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
          <BoldHeading surface="paper" index="08" label="שאלות נפוצות" title="שאלות נפוצות – פיזיותרפיה במאוחדת" />
          <p className="m-0! mb-6!" style={{ color: paper.sub, fontSize: '1.05rem', lineHeight: 1.7 }}>
            כל מה שחשוב לדעת על פיזיותרפיה לפציעות ספורט במסגרת קופת חולים מאוחדת.
          </p>
          <BoldFaqList surface="paper" faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
          <p className="m-0! mt-8!" style={{ color: paper.sub, fontSize: '0.95rem' }}>
            לא מצאתם תשובה?{' '}
            <Link href="/faq" className="font-bold underline underline-offset-4" style={{ color: '#1a6ea5' }}>
              שאלות נפוצות כלליות
            </Link>{' '}
            או{' '}
            <MeuhedetContactLink
              page={PAGE}
              type="phone"
              href={`tel:${phoneTel}`}
              section="faq"
              className="text-[#1a6ea5] font-bold underline underline-offset-4"
            >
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
            חברי מאוחדת – חזרו לפעילות מהר ובבטחה. צוות הקליניקה כאן בשבילכם.
          </p>
          <BoldCtaRow surface="yellow" page={PAGE} section="bottom-cta" whatsappText={WHATSAPP_TEXT} center />
        </div>
      </section>

      <MeuhedetStickyCTA page={PAGE} whatsappText={WHATSAPP_TEXT} />
    </div>
  )
}
