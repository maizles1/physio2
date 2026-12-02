import { Metadata } from 'next'
import HomeBacklink from '@/components/HomeBacklink'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpFromLine, BedDouble, Eye, Footprints, House, CircleCheck, Glasses, MessageCircle,
  PhoneCall, RotateCcw, ShieldCheck, Stethoscope, Sunrise, Timer, TriangleAlert, Waves,
} from 'lucide-react'
import MeuhedetStickyCTA from '@/components/MeuhedetStickyCTA'
import { BoldContact, BoldReviews } from '@/components/home/BoldSections'
import { BoldBreadcrumbs, BoldCtaRow, BoldFaqList, BoldHeading, BoldSection, INK, PAPER, SURFACES, YELLOW, display } from '@/components/home/boldTheme'
import { manualReviews } from '@/config/manual-reviews.config'
import { videosConfig } from '@/config/videos.config'
import {
  getUniversitySchema,
  getClinicPostalAddress,
  getOpeningHoursSpecification,
  getAshdodAreaServed,
  clinicSchemaIds,
  clinicEntity,
  clinicGeo,
} from '@/config/geo.config'
import { seoConfig } from '@/config/seo.config'

const PAGE = 'vertigo'
const PAGE_URL = 'https://physio-plus.co.il/vertigo-ashdod'
const WHATSAPP_TEXT = 'שלום, יש לי סחרחורת / ורטיגו ואשמח לקבוע תור'

export const metadata: Metadata = {
  title: 'טיפול בורטיגו וסחרחורות באשדוד | תור מהיר',
  description:
    'סחרחורת סיבובית כשמסתובבים במיטה או קמים? אבחון וטיפול בורטיגו (BPPV) באשדוד אצל אנדריי מייזלס, M.Sc. בהתקף משתדלים לקבוע תור לאותו יום או למחרת.',
  keywords: [
    'טיפול בורטיגו אשדוד',
    'ורטיגו אשדוד',
    'טיפול בסחרחורות אשדוד',
    'BPPV אשדוד',
    'תמרון אפלי אשדוד',
    'סחרחורת סיבובית טיפול',
    'פיזיותרפיה וסטיבולרית אשדוד',
    'שיקום וסטיבולרי אשדוד',
    'פיזיותרפיה שיווי משקל אשדוד',
  ],
  openGraph: {
    title: 'טיפול בורטיגו וסחרחורות באשדוד | פיזיותרפיה.פלוס',
    description:
      'אבחון וטיפול בורטיגו (BPPV) באשדוד. בהתקף משתדלים לקבוע תור לאותו יום או למחרת. התקשרו או שלחו WhatsApp.',
    url: PAGE_URL,
    type: 'website',
    locale: 'he_IL',
    images: [
      {
        url: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
        width: 1200,
        height: 630,
        alt: 'אנדריי מייזלס, פיזיותרפיסט – טיפול בורטיגו וסחרחורות באשדוד',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'טיפול בורטיגו וסחרחורות באשדוד | פיזיותרפיה.פלוס',
    description: 'אבחון וטיפול בורטיגו (BPPV) באשדוד. תור מהיר בהתקף.',
    images: ['https://physio-plus.co.il/images/andrey-meizels.JPG'],
  },
  alternates: { canonical: PAGE_URL },
  other: { 'geo.region': 'IL', 'geo.placename': 'אשדוד' },
}


const symptoms = [
  'החדר מסתובב כשאתם מסתובבים מצד לצד במיטה',
  'סחרחורת חזקה כשקמים בבוקר או נשכבים',
  'סיבוב כשמרימים את הראש למדף גבוה או מתכופפים לשרוך נעל',
  'כל התקף קצר, בדרך כלל פחות מדקה, אבל חוזר שוב ושוב',
  'בחילה, ולפעמים חוסר יציבות בהליכה גם בין ההתקפים',
]

const redFlags = [
  'חולשה או נימול ביד, ברגל או בפנים',
  'קושי בדיבור או בבליעה',
  'ראייה כפולה',
  'ירידה פתאומית בשמיעה',
  'כאב ראש חזק שלא הכרתם קודם',
  'סחרחורת רצופה של שעות שלא נרגעת גם כשלא זזים',
]

const steps = [
  {
    n: 1,
    title: 'מתקשרים או כותבים',
    description:
      'מספרים לי בכמה משפטים מה קורה ומתי זה התחיל. בהתקף ורטיגו אני משתדל למצוא תור לאותו יום או למחרת.',
  },
  {
    n: 2,
    title: 'בודקים מה גורם לסחרחורת',
    description:
      'שיחה קצרה ואחריה בדיקות תנוחה. אני מסתכל על תנועות העיניים דרך משקפי פרנזל, כי הכיוון של ריצוד העיניים מראה איזו תעלה באוזן מעורבת.',
  },
  {
    n: 3,
    title: 'מטפלים באותו מפגש',
    description:
      'אם זה BPPV, מבצעים במקום תמרון שמתאים לתעלה שנמצאה. התמרון עצמו לוקח כמה דקות.',
  },
  {
    n: 4,
    title: 'מוודאים שזה עבר',
    description:
      'בדיקה חוזרת אחרי כמה ימים, ואם נשאר חוסר יציבות מוסיפים תרגילי שיווי משקל לבית.',
  },
]

const faqs = [
  {
    q: 'כמה טיפולים צריך לורטיגו?',
    a: 'ב-BPPV, הסוג השכיח של ורטיגו תנוחתי, לרוב מספיקים מפגש אחד עד שלושה. כשהסחרחורת נובעת מסיבה אחרת, למשל אחרי דלקת בעצב שיווי המשקל, השיקום ארוך יותר ונשען על תרגול קבוע בבית. אחרי הבדיקה הראשונה אגיד לכם למה לצפות.',
  },
  {
    q: 'האם הטיפול עצמו גורם לסחרחורת?',
    a: 'כן, לזמן קצר. כדי לאבחן ולטפל צריך להביא את הראש לתנוחה שמעוררת את הסחרחורת, והיא נמשכת בדרך כלל פחות מדקה. אני מסביר כל שלב לפני שעושים אותו, ומתקדמים בקצב שלכם.',
  },
  {
    q: 'צריך הפניה מרופא או בדיקות לפני שמגיעים?',
    a: 'לטיפול פרטי לא צריך הפניה. אם כבר נבדקתם אצל רופא משפחה או אף-אוזן-גרון, או שיש לכם בדיקת שמיעה או הדמיה, תביאו את המסמכים.',
  },
  {
    q: 'מה ההבדל בין ורטיגו לסחרחורת?',
    a: 'ורטיגו הוא תחושה שאתם או החדר מסתובבים. סחרחורת היא מילה רחבה יותר, שכוללת גם ערפול, חוסר יציבות או תחושה שעומדים להתעלף. ההבחנה חשובה כי לכל אחד מהם יש סיבות אחרות וטיפול אחר.',
  },
  {
    q: 'שיקום וסטיבולרי מתאים לכל סחרחורת?',
    a: 'לא. יש סחרחורות שדורשות קודם בירור רפואי, למשל כשמופיעים חולשה פתאומית, דיבור משובש או כאב ראש חריג. בבדיקה הראשונה אני בודק אם התמונה מתאימה לטיפול פיזיותרפי, ואם לא, אסביר למה ואפנה אתכם להמשך בירור.',
  },
  {
    q: 'אפשר לעשות את תמרון אפלי לבד בבית?',
    a: 'אפשר, אבל רק אחרי שיודעים באיזו אוזן ובאיזו תעלה הבעיה. תמרון לצד הלא נכון או לתעלה הלא נכונה לא יעזור, ולפעמים מעביר את הגבישים לתעלה אחרת. לכן אני מעדיף לאבחן קודם, ואם צריך ללמד אתכם תרגיל שמתאים בדיוק לכם.',
  },
  {
    q: 'הורטיגו יכול לחזור?',
    a: 'כן. אצל חלק מהאנשים BPPV חוזר אחרי חודשים או שנים. אם זה קורה, מזהים את זה מהר ומטפלים באותה דרך.',
  },
  {
    q: 'איך להגיע לטיפול כשיש סחרחורת?',
    a: 'עדיף לא לנהוג בעצמכם בזמן התקף. בקשו ממישהו להסיע אתכם. הקליניקה נמצאת ביקינטון 3, מרכז כלניות, אשדוד, עם חניה סמוכה.',
  },
]

const symptomIcons = [BedDouble, Sunrise, ArrowUpFromLine, Timer, Waves]
const stepIcons = [PhoneCall, Glasses, RotateCcw, ShieldCheck]

/** Schematic inner ear: three balance canals, with crystals that drifted into one of them. */
function InnerEarIllustration() {
  const canal = { fill: 'none', strokeLinecap: 'round' as const }
  return (
    <svg viewBox="0 0 420 340" className="w-full h-auto" role="img" aria-label="איור של האוזן הפנימית: גבישי סידן שנדדו לאחת מתעלות שיווי המשקל">
      <circle cx="210" cy="170" r="160" fill="#ffffff" />
      <circle cx="210" cy="170" r="160" fill="none" stroke="#2080C0" strokeOpacity="0.15" strokeWidth="2" strokeDasharray="4 8" />

      {/* Canals: outer wall, then the fluid inside */}
      {[
        'M168 196 C 60 190, 70 50, 196 176',
        'M214 172 C 190 30, 340 40, 250 182',
        'M262 206 C 380 170, 384 292, 256 238',
      ].map((d) => (
        <g key={d}>
          <path d={d} {...canal} stroke="#2A3080" strokeWidth="26" />
          <path d={d} {...canal} stroke="#CFE6F7" strokeWidth="19" />
        </g>
      ))}

      {/* Vestibule (where the crystals belong) and cochlea */}
      <ellipse cx="214" cy="212" rx="62" ry="44" fill="#CFE6F7" stroke="#2A3080" strokeWidth="3.5" />
      <path
        d="M168 236 C 110 236, 92 300, 140 308 C 182 314, 190 264, 156 262 C 132 262, 130 290, 150 290"
        fill="none"
        stroke="#2A3080"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Crystals at home */}
      {[
        [200, 214], [212, 206], [224, 216], [210, 224], [234, 208], [222, 228], [196, 226],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4.2" fill="#2080C0" />
      ))}

      {/* Crystals that drifted into the canal */}
      <g className="vertigo-crystals">
        {[
          [103, 128], [112, 117], [98, 141], [120, 108], [108, 104],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.6" fill="#F59E0B" stroke="#ffffff" strokeWidth="1.2" />
        ))}
      </g>
      <circle cx="108" cy="122" r="34" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="5 6" />
    </svg>
  )
}

export default function VertigoPage() {
  const review = manualReviews.find((r) => r.id === 'review-3')
  const video = videosConfig.find((v) => v.title === 'טיפול בסחרחורות')

  const medicalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    '@id': clinicSchemaIds.medicalBusiness,
    name: clinicEntity.brandHe,
    url: seoConfig.siteUrl,
    telephone: clinicEntity.phoneE164,
    email: seoConfig.contact.email,
    image: `${seoConfig.siteUrl}/images/andrey-meizels.JPG`,
    address: getClinicPostalAddress(),
    geo: { '@type': 'GeoCoordinates', latitude: clinicGeo.latitude, longitude: clinicGeo.longitude },
    openingHoursSpecification: getOpeningHoursSpecification(),
    areaServed: getAshdodAreaServed(),
    medicalSpecialty: ['Physiotherapy', 'PhysicalTherapy'],
    isAcceptingNewPatients: true,
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: 'טיפול בורטיגו וסחרחורות באשדוד',
    inLanguage: 'he-IL',
    about: {
      '@type': 'MedicalCondition',
      name: 'ורטיגו תנוחתי התקפי שפיר (BPPV)',
      alternateName: ['Benign paroxysmal positional vertigo', 'ורטיגו', 'סחרחורת סיבובית'],
      possibleTreatment: {
        '@type': 'MedicalTherapy',
        name: 'תמרוני החזרת גבישים (Epley ואחרים) ושיקום וסטיבולרי',
      },
    },
    author: { '@type': 'Person', name: 'אנדריי מייזלס', jobTitle: 'פיזיותרפיסט (M.Sc)' },
    publisher: { '@id': clinicSchemaIds.medicalBusiness },
    citation: [
      'https://doi.org/10.1177/0194599816689667',
      'https://doi.org/10.1002/14651858.CD003162.pub3',
      'https://doi.org/10.1136/jnnp.2006.100420',
    ],
  }

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'אנדריי מייזלס',
    jobTitle: 'פיזיותרפיסט (M.Sc)',
    image: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
    alumniOf: getUniversitySchema(),
    worksFor: { '@type': 'MedicalBusiness', '@id': clinicSchemaIds.medicalBusiness, name: clinicEntity.brandHe },
    knowsAbout: ['Vestibular rehabilitation', 'BPPV', 'Vertigo'],
    url: 'https://physio-plus.co.il/about',
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const highlights = [
    'תור לאותו יום או למחרת בהתקף',
    'אבחון וטיפול באותו מפגש',
    '1 עד 3 מפגשים מספיקים לרוב ב-BPPV',
    `${'5.0'} בגוגל`,
  ]
  const paper = SURFACES.paper
  const ink = SURFACES.ink
  const h2 = (color: string) => ({ color, fontSize: 'clamp(2.4rem, 8vw, 4rem)', lineHeight: 0.92, fontWeight: 700, letterSpacing: 0 })

  return (
    <div>
      {[medicalBusinessSchema, webPageSchema, personSchema, faqSchema].map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: INK }}>
        {/* Soft rings behind the content, echoing the spinning feeling */}
        <svg className="pointer-events-none absolute -left-40 -top-40 h-[640px] w-[640px] opacity-[0.07]" viewBox="0 0 640 640" fill="none" aria-hidden="true">
          {[300, 240, 180, 120, 60].map((r) => (
            <circle key={r} cx="320" cy="320" r={r} stroke="#ffffff" strokeWidth="2" />
          ))}
        </svg>
        <div className="container mx-auto px-5 relative pt-5 pb-12 sm:pt-10 lg:py-16">
          <BoldBreadcrumbs
            items={[
              { label: 'דף בית', href: '/' },
              { label: 'טיפול בורטיגו וסחרחורות', href: '/vertigo-ashdod' },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-14 items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 text-sm font-extrabold" style={{ background: '#25D366', color: INK }}>
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: INK }} />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: INK }} />
                </span>
                בהתקף ורטיגו: תור לאותו יום או למחרת
              </div>
              <h1 className={`${display.className} m-0!`} style={{ color: PAPER, fontSize: 'clamp(3.2rem, 11vw, 6.5rem)', lineHeight: 0.9, fontWeight: 700, letterSpacing: 0 }}>
                <span className="block" style={{ color: YELLOW }}>
                  החדר מסתובב?
                </span>{' '}
                <span className="block">טיפול בורטיגו וסחרחורות באשדוד</span>
              </h1>
              <p className="m-0! mt-5! max-w-xl" style={{ color: ink.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
                פעמים רבות מדובר בבעיה מכנית באוזן הפנימית, שאפשר לאבחן בבדיקה פשוטה ולטפל בה בקליניקה, בלי תרופות.
              </p>
              <div className="mt-3 text-[0.95rem] font-bold" style={{ color: PAPER }}>
                עונה לכם <span style={{ color: YELLOW }}>אנדריי מייזלס (M.Sc)</span>, פיזיותרפיסט. לא צריך הפניה.
              </div>
              <div className="mt-6">
                <BoldCtaRow surface="ink" page={PAGE} section="hero" whatsappText={WHATSAPP_TEXT} />
              </div>
            </div>
            <div className="relative mx-auto w-[92%] max-w-lg lg:w-full pt-4 pb-6">
              <div className="absolute inset-x-0 top-4 bottom-6 translate-x-4 translate-y-4" style={{ background: YELLOW }} aria-hidden="true" />
              <div className="relative aspect-[16/11] overflow-hidden ring-[6px] ring-white shadow-2xl">
                <Image
                  src="/images/services/vestibular/service-image.png"
                  alt="אישה עם התקף ורטיגו, תחושה שהחדר מסתובב סביבה"
                  fill
                  priority
                  className="object-cover object-[80%_center]"
                  sizes="(max-width: 1024px) 92vw, 45vw"
                />
              </div>
              <div className="absolute top-1 right-8 h-7 w-24 rotate-[8deg] opacity-85" style={{ background: YELLOW }} aria-hidden="true" />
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

      {/* Symptoms */}
      <BoldSection surface="paper">
        <BoldHeading surface="paper" index="01" label="בדיקה עצמית קצרה" title="זה נשמע מוכר?" />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none m-0! p-0!">
          {symptoms.map((s, i) => {
            const Icon = symptomIcons[i]
            return (
              <li key={s} className="m-0! flex items-center gap-4 border-2 bg-white p-4" style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center" style={{ background: YELLOW }}>
                  <Icon className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />
                </span>
                <span className="leading-relaxed" style={{ color: INK }}>
                  {s}
                </span>
              </li>
            )
          })}
          <li className="m-0! flex flex-col justify-center p-5" style={{ background: INK }}>
            <span className={`${display.className} block text-[2rem] leading-none mb-2`} style={{ color: YELLOW }}>
              סימנתם שניים או שלושה?
            </span>
            <span className="block leading-relaxed" style={{ color: PAPER }}>
              יש סיכוי טוב שזה BPPV. זה מפחיד, אבל זה לא מסוכן, ובדרך כלל אפשר לטפל בזה מהר.
            </span>
          </li>
        </ul>
        <div className="mt-8 max-w-2xl">
          <HomeBacklink seed="vertigo-ashdod" />
        </div>
        <div className="mt-8">
          <BoldCtaRow surface="paper" page={PAGE} section="symptoms" whatsappText={WHATSAPP_TEXT} />
        </div>
      </BoldSection>

      {/* What happens in the ear: short cited answer (also for AI/search summaries) + illustration */}
      <BoldSection surface="yellow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="max-w-sm mx-auto w-full lg:max-w-none">
            <InnerEarIllustration />
            <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 list-none m-0! p-0! text-sm font-bold" style={{ color: INK }}>
              <li className="m-0! flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#2080C0]" aria-hidden="true" />
                גבישים במקומם
              </li>
              <li className="m-0! flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#F59E0B] ring-2 ring-[#14161F]" aria-hidden="true" />
                גבישים שנדדו לתעלה
              </li>
            </ul>
          </div>
          <div>
            <BoldHeading surface="yellow" index="02" label="בקצרה" title="למה החדר מסתובב" />
            <p className="m-0!" style={{ color: INK, fontSize: '1.08rem', lineHeight: 1.8 }}>
              הסיבה השכיחה לסחרחורת סיבובית שמקורה באוזן הפנימית היא BPPV: גבישי סידן זעירים שיצאו ממקומם ונכנסו לאחת מתעלות
              שיווי המשקל (
              <a href="https://doi.org/10.1136/jnnp.2006.100420" target="_blank" rel="noopener noreferrer" className="underline font-bold" style={{ color: INK }}>
                von Brevern et al., 2007
              </a>
              ). מאבחנים אותה בבדיקת תנוחה שנקראת Dix-Hallpike, ומטפלים בתמרון שמחזיר את הגבישים למקומם, כמו תמרון אפלי (
              <a href="https://doi.org/10.1177/0194599816689667" target="_blank" rel="noopener noreferrer" className="underline font-bold" style={{ color: INK }}>
                Bhattacharyya et al., 2017
              </a>
              ;{' '}
              <a href="https://doi.org/10.1002/14651858.CD003162.pub3" target="_blank" rel="noopener noreferrer" className="underline font-bold" style={{ color: INK }}>
                Hilton &amp; Pinder, 2014
              </a>
              ). בפיזיותרפיה.פלוס באשדוד האבחון והטיפול נעשים באותו מפגש.
            </p>
            <ul className="mt-5 space-y-2.5 list-none m-0! p-0!">
              {[
                'כל תזוזה של הראש מזיזה את הגבישים, והמוח מקבל אות שגוי של סיבוב.',
                'לכן ההתקף קצר, ומופיע דווקא כשמשנים תנוחה.',
                'התמרון מוביל את הגבישים בחזרה למקומם, בלי תרופות ובלי מכשירים.',
              ].map((t) => (
                <li key={t} className="m-0! flex items-start gap-3" style={{ color: INK }}>
                  <CircleCheck className="h-5 w-5 flex-shrink-0 mt-1" style={{ color: INK }} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </BoldSection>

      {/* Red flags */}
      <section className="py-10 sm:py-12" style={{ background: PAPER }}>
        <div className="container mx-auto px-5">
          <div className="border-4 bg-white p-5 sm:p-7" style={{ borderColor: '#B91C1C', boxShadow: `6px 6px 0 #B91C1C` }}>
            <div className="flex items-start gap-4">
              <span className="hidden sm:flex h-12 w-12 flex-shrink-0 items-center justify-center" style={{ background: '#B91C1C' }}>
                <TriangleAlert className="h-6 w-6 text-white" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h2 className={`${display.className} m-0! mb-2!`} style={{ color: '#B91C1C', fontSize: 'clamp(2rem, 6vw, 2.8rem)', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>
                  מתי לא לחכות לתור ולפנות למיון
                </h2>
                <p className="m-0! mb-4!" style={{ color: INK, lineHeight: 1.7 }}>
                  אם יחד עם הסחרחורת מופיע אחד מהסימנים האלה, פנו מיד לחדר מיון או חייגו 101:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1 list-none m-0! p-0!">
                  {redFlags.map((f) => (
                    <li key={f} className="m-0! flex items-start gap-2 font-medium" style={{ color: INK }}>
                      <span className="mt-2.5 h-2 w-2 flex-shrink-0" style={{ background: '#B91C1C' }} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <BoldSection surface="ink">
        <BoldHeading surface="ink" index="03" label="מהטלפון הראשון ועד שהסחרחורת מאחוריכם" title="מה קורה בטיפול" />
        <ol className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-5 list-none m-0! p-0!">
          {steps.map((step, i) => {
            const Icon = stepIcons[i]
            return (
              <li key={step.n} className="m-0! relative border-t-4 pt-4" style={{ borderColor: YELLOW }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="flex h-12 w-12 items-center justify-center" style={{ background: YELLOW }}>
                    <Icon className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />
                  </span>
                  <span className={`${display.className} text-[3rem] leading-none`} style={{ color: YELLOW }} aria-hidden="true">
                    0{step.n}
                  </span>
                </div>
                <h3 className="m-0! mb-1.5!" style={{ color: PAPER, fontSize: '1.2rem', fontWeight: 800, letterSpacing: 0 }}>
                  {step.title}
                </h3>
                <p className="m-0!" style={{ color: ink.sub, fontSize: '0.98rem', lineHeight: 1.7 }}>
                  {step.description}
                </p>
              </li>
            )
          })}
        </ol>
        <p className="m-0! mt-8! max-w-3xl" style={{ color: ink.sub, lineHeight: 1.7 }}>
          לא כל סחרחורת היא BPPV. אם הבדיקה מראה שהמקור אחר, אסביר מה מצאתי ואפנה אתכם לרופא המתאים.
        </p>
      </BoldSection>

      {/* Balance rehab for dizziness that is not a short BPPV attack */}
      <BoldSection surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`${display.className} text-2xl leading-none`} style={{ color: paper.accent }}>
                04
              </div>
              <div className="h-[2px] w-8" style={{ background: INK }} />
              <div className="text-sm font-bold" style={{ color: INK }}>
                שיקום וסטיבולרי
              </div>
            </div>
            <h2 className={`${display.className} m-0! mb-4!`} style={h2(INK)}>
              ואם הסחרחורת לא עוברת, או שנשאר חוסר יציבות?
            </h2>
            <p className="m-0! mb-4!" style={{ color: paper.sub, fontSize: '1.05rem', lineHeight: 1.8 }}>
              לא כל סחרחורת נגמרת בתמרון אחד. אחרי דלקת בעצב שיווי המשקל, אחרי התקפים חוזרים או אחרי תקופה ארוכה של הימנעות
              מתנועה, נשארים לפעמים חוסר יציבות בהליכה, טשטוש כשמזיזים את הראש וחשש ליפול.
            </p>
            <p className="m-0!" style={{ color: paper.sub, fontSize: '1.05rem', lineHeight: 1.8 }}>
              במצבים האלה הטיפול הוא שיקום וסטיבולרי: תרגול הדרגתי שמלמד את מערכת שיווי המשקל לעבוד שוב כמו שצריך. זה לוקח
              יותר זמן מטיפול ב-BPPV, ורוב העבודה נעשית בתרגול קצר וקבוע בבית.
            </p>
          </div>
          <ul className="flex flex-col gap-4 list-none m-0! p-0!">
            {[
              { Icon: Eye, title: 'ייצוב מבט', text: 'תרגילים שמחזירים ראייה חדה ויציבה כשהראש בתנועה.' },
              { Icon: Footprints, title: 'שיווי משקל והליכה', text: 'עמידה והליכה בתנאים שהולכים ונעשים מאתגרים, בקצב שלכם.' },
              { Icon: House, title: 'תוכנית לבית', text: 'כמה דקות ביום, עם הסבר ברור מה עושים ולמה, ועדכון בכל מפגש.' },
            ].map(({ Icon, title, text }) => (
              <li key={title} className="m-0! flex items-center gap-4 border-2 bg-white p-4 sm:p-5" style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center" style={{ background: YELLOW }}>
                  <Icon className="h-6 w-6" style={{ color: INK }} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-lg font-extrabold" style={{ color: INK }}>
                    {title}
                  </span>
                  <span className="block leading-relaxed" style={{ color: paper.sub }}>
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </BoldSection>

      {/* Who treats */}
      <BoldSection surface="ink">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 md:gap-14 items-center">
          <div className="relative mx-auto w-full max-w-xs md:max-w-none pt-4 pb-6">
            <div className="absolute inset-x-0 top-4 bottom-6 translate-x-4 translate-y-4" style={{ background: YELLOW }} aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden ring-[6px] ring-white">
              <Image
                src="/images/andrey-meizels.JPG"
                alt="אנדריי מייזלס, פיזיותרפיסט המטפל בורטיגו וסחרחורות באשדוד"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 320px, 400px"
                loading="lazy"
              />
            </div>
          </div>
          <div>
            <BoldHeading surface="ink" index="05" label="מי מטפל בכם" title="אנדריי מייזלס" />
            <p className="m-0! mb-4! font-bold" style={{ color: YELLOW }}>
              פיזיותרפיסט (M.Sc) · הכשרה ייעודית בשיקום וסטיבולרי
            </p>
            <p className="m-0! mb-5!" style={{ color: ink.sub, fontSize: '1.05rem', lineHeight: 1.8 }}>
              אני פיזיותרפיסט בעל תואר שני מאוניברסיטת אריאל. במטופלי ורטיגו וסחרחורת בקליניקה אני מטפל בעצמי, מהבדיקה הראשונה
              ועד המעקב.
            </p>
            <ul className="space-y-3 list-none m-0! p-0!">
              {[
                { Icon: Glasses, t: 'אבחון עם משקפי פרנזל, שמאפשרים לראות את ריצוד העיניים בבירור' },
                { Icon: Stethoscope, t: 'אבחון וטיפול באותו מפגש' },
                { Icon: MessageCircle, t: 'הסבר ברור על מה שנמצא ומה עושים הלאה' },
              ].map(({ Icon, t }) => (
                <li key={t} className="m-0! flex items-center gap-3" style={{ color: PAPER }}>
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center" style={{ background: YELLOW }}>
                    <Icon className="h-5 w-5" style={{ color: INK }} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
              <Link href="/about" className="underline underline-offset-4" style={{ color: YELLOW }}>
                עוד עליי
              </Link>
              {video && (
                <a href={video.youtubeUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: YELLOW }}>
                  סרטון קצר: איך נראה טיפול בסחרחורת
                </a>
              )}
              <Link href="/blog/vertigo-bppv-complete-guide" className="underline underline-offset-4" style={{ color: YELLOW }}>
                המדריך המלא על ורטיגו ו-BPPV
              </Link>
            </div>
          </div>
        </div>
      </BoldSection>

      {/* Patient review */}
      {review && (
        <BoldSection surface="paper">
          <figure className="m-0! relative max-w-4xl p-7 sm:p-10 pt-10" style={{ background: '#ffffff', border: `2px solid ${INK}`, boxShadow: `8px 8px 0 ${YELLOW}` }}>
            <div className={`${display.className} absolute -top-8 right-6 text-[6rem] leading-none`} style={{ color: YELLOW }} aria-hidden="true">
              ״
            </div>
            <div className="flex items-center gap-3 mb-4" role="img" aria-label="דירוג 5 מתוך 5">
              <span className="tracking-[0.15em]" style={{ color: '#B47B00' }} aria-hidden="true">
                ★★★★★
              </span>
              <span className="text-sm" style={{ color: '#4b5060' }}>
                ביקורת בגוגל, אחרי התקף ורטיגו
              </span>
            </div>
            <blockquote className="m-0! text-lg sm:text-xl leading-relaxed" style={{ color: INK }}>
              {review.text}
            </blockquote>
            <figcaption className="mt-4 border-t-2 pt-3 font-extrabold" style={{ borderColor: INK, color: INK }}>
              {review.authorName}
            </figcaption>
          </figure>
        </BoldSection>
      )}

      <BoldContact
        source="vertigo"
        page={PAGE}
        defaultArea="סחרחורות / ורטיגו"
        whatsappText={WHATSAPP_TEXT}
        index="06"
        formSubtitle="קשה לדבר עכשיו? השאירו שם וטלפון ואחזור אליכם לקבוע תור."
        title={
          <>
            לא צריך לחכות <br />
            שזה יעבור לבד.
          </>
        }
      />

      <BoldReviews index="07" count={3} />

      {/* FAQ */}
      <BoldSection surface="paper">
        <div className="max-w-3xl">
          <BoldHeading surface="paper" index="08" label="שאלות נפוצות" title="שאלות ששואלים אותי על ורטיגו" />
          <BoldFaqList surface="paper" faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
        </div>
      </BoldSection>

      {/* Bottom CTA */}
      <section className="py-14" style={{ background: YELLOW }}>
        <div className="container mx-auto px-5 text-center">
          <h2 className={`${display.className} m-0! mb-3!`} style={h2(INK)}>
            יש לכם סחרחורת עכשיו?
          </h2>
          <p className="m-0! mb-7!" style={{ color: INK, fontSize: '1.1rem' }}>
            שיחה של שתי דקות מספיקה כדי להבין אם כדאי להגיע, ומתי. בזמן התקף עדיף שמישהו יסיע אתכם.
          </p>
          <BoldCtaRow surface="yellow" page={PAGE} section="bottom-cta" whatsappText={WHATSAPP_TEXT} center />
        </div>
      </section>

      <MeuhedetStickyCTA page={PAGE} whatsappText={WHATSAPP_TEXT} />
    </div>
  )
}
