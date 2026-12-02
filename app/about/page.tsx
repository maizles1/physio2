import { Metadata } from 'next'
import Image from 'next/image'
import { Check, Dumbbell, Gauge, HeartPulse, Link2, ShieldCheck, Smartphone, UserRound, Zap } from 'lucide-react'
import MeuhedetContactLink from '@/components/MeuhedetContactLink'
import { BoldContact } from '@/components/home/BoldSections'
import {
  BoldBreadcrumbs,
  BoldCtaRow,
  BoldHeading,
  BoldSection,
  BoldTitle,
  INK,
  PAPER,
  SURFACES,
  YELLOW,
  display,
} from '@/components/home/boldTheme'
import { HERO_TREATMENT_PHOTO } from '@/components/home/HeroConcepts'
import { getMastersCredentialSchema, getUniversitySchema, getClinicEntityRef } from '@/config/geo.config'
import {
  TEAM_PHYSIO,
  isPlaceholderValue,
  isTeamPhysioConfigured,
  teamPhysioInitials,
} from '@/config/team.config'

const PAGE = 'about'
const WHATSAPP_TEXT = 'שלום, אשמח לתאם תור בפיזיותרפיה.פלוס'

const aboutLead =
  'הצוות הקליני של פיזיותרפיה.פלוס – בניהולו של אנדריי מייזלס (M.Sc), מייסד, מנהל קליני ופיזיותרפיסט ספורט'

export const metadata: Metadata = {
  title: 'הצוות הקליני | אנדריי מייזלס באשדוד',
  description: `${aboutLead}. מכון פיזיותרפיה פרטי באשדוד, לשעבר נבחרת ישראל בג'ודו.`,
  authors: [{ name: 'אנדריי מייזלס' }],
  openGraph: {
    title: 'הצוות הקליני | אנדריי מייזלס באשדוד',
    description: `${aboutLead}. מכון פיזיותרפיה פרטי באשדוד, לשעבר נבחרת ישראל בג'ודו.`,
    url: 'https://physio-plus.co.il/about',
    type: 'website',
    locale: 'he_IL',
    images: [
      {
        url: 'https://physio-plus.co.il/images/logo/clinic-logo.png',
        width: 1200,
        height: 630,
        alt: aboutLead,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'הצוות הקליני | אנדריי מייזלס באשדוד',
    description: `${aboutLead}. מכון פיזיותרפיה פרטי באשדוד.`,
    images: ['https://physio-plus.co.il/images/logo/clinic-logo.png'],
  },
  alternates: {
    canonical: 'https://physio-plus.co.il/about',
  },
  other: {
    'geo.region': 'IL',
    'geo.placename': 'אשדוד',
  },
}

const ink = SURFACES.ink
const paper = SURFACES.paper

const heroFacts = ['M.Sc בפיזיותרפיה', 'נבחרת ישראל בג׳ודו', 'צוות קליני אחד', 'מרכז כלניות, אשדוד']

const clinicFacts: { term: string; value: React.ReactNode; small?: boolean }[] = [
  { term: 'שם הקליניקה', value: 'פיזיותרפיה.פלוס' },
  { term: 'מנהל קליני', value: 'אנדריי מייזלס (M.Sc) – מייסד, מנהל קליני ופיזיותרפיסט ספורט' },
  { term: 'השכלה', value: 'תואר שני (M.Sc) ותואר ראשון (B.P.T) בפיזיותרפיה, אוניברסיטת אריאל' },
  {
    term: 'צוות קליני',
    value: isTeamPhysioConfigured()
      ? `${TEAM_PHYSIO.name} (B.P.T) – פיזיותרפיסטית מוסמכת`
      : 'פיזיותרפיסטית מוסמכת (B.P.T)',
  },
  { term: 'כתובת', value: 'יקינטון 3, מרכז כלניות, אשדוד' },
  {
    term: 'טלפון',
    value: (
      <MeuhedetContactLink
        page={PAGE}
        type="phone"
        href="tel:+972-50-883-8982"
        section="clinic_details"
        className="underline underline-offset-4 decoration-2 hover:opacity-80"
      >
        <span dir="ltr" style={{ color: '#1a6ea5' }}>
          050-883-8982
        </span>
      </MeuhedetContactLink>
    ),
  },
  {
    term: 'שעות פעילות',
    value: (
      <>
        ראשון–חמישי <span dir="ltr">08:00–20:00</span> · שישי <span dir="ltr">08:00–14:00</span> · שבת סגור
      </>
    ),
    small: true,
  },
  { term: 'ביטוחים', value: 'החזרים מכללית · מאוחדת שיא · משרד הביטחון · ביטוחים פרטיים', small: true },
]

const values = [
  { title: 'מקצועיות', text: 'צוות מקצועי ומוסמך עם ניסיון רב שנים', Icon: ShieldCheck },
  { title: 'טיפול אישי', text: 'גישה מותאמת אישית לכל מטופל', Icon: HeartPulse },
  { title: 'שיקום אקטיבי ומדיד', text: '100% השקעה ומחויבות לתהליך השיקום, עם מדידה אובייקטיבית', Icon: Zap },
]

const judoPhotos = [
  { src: '/images/carousel/clinic-5.jpg', alt: 'אנדריי מייזלס באליפות העולם בג׳ודו, דוחא 2023', caption: 'אליפות העולם, דוחא 2023' },
  { src: '/images/carousel/clinic-1.jpg', alt: 'אנדריי מייזלס עם ג׳ודוקא אחרי זכייה במדליה', caption: 'אחרי מדליה' },
  { src: '/images/carousel/clinic-2.jpg', alt: 'אנדריי מייזלס עם ספורטאי נבחרת ישראל באליפות העולם בג׳ודו', caption: 'על המזרן' },
  { src: '/images/carousel/clinic-3.jpg', alt: 'אנדריי מייזלס מטפל בספורטאי באולם תחרות ג׳ודו', caption: 'טיפול באולם התחרות' },
  { src: '/images/carousel/clinic-4.jpg', alt: 'אנדריי מייזלס באולם תחרות ג׳ודו בינלאומית', caption: 'באולם התחרויות' },
]

const andreySpecialties = [
  'טיפול בכאבי גב, כתף, צוואר וברך',
  'שיקום לאחר ניתוחים',
  'שיקום וסטיבולרי - טיפול בסחרחורות',
  'טיפול במפרק הלסת (TMJ)',
]

const methodologyTools = [
  { title: 'דינמומטר Lafayette', detail: 'מדידת כוח אובייקטיבית', Icon: Gauge },
  { title: 'מערכת BFR', detail: 'אימון עם הגבלת זרימת דם', Icon: Dumbbell },
  { title: 'NMES', detail: 'גירוי חשמלי עצבי-שרירי', Icon: Zap },
  { title: 'אפליקציית תרגול', detail: 'מעקב דיגיטלי בין הטיפולים', Icon: Smartphone },
]

const teamHighlights = [
  {
    title: 'סינרגיה קלינית מלאה',
    text: 'עבודה לפי פרוטוקולי האבחון, המדידה והשיקום של פיזיותרפיה.פלוס.',
    Icon: Link2,
  },
  {
    title: 'ציוד ומכשור מתקדם',
    text: 'שימוש שוטף בדינמומטריה, מערכות BFR ואפליקציית התרגול של המכון.',
    Icon: Zap,
  },
  {
    title: 'מענה מותאם לנשים ומתאמנות',
    text: 'אפשרות לליווי מקצועי על ידי פיזיותרפיסטית אישה בסביבה נוחה ומותאמת.',
    Icon: UserRound,
  },
  {
    title: '100% השקעה בתהליך',
    text: 'מחויבות מלאה למעקב, התקדמות בהדרגה וחזרה בטוחה לתפקוד ולספורט.',
    Icon: Check,
  },
]

const bodyText = { color: paper.sub, fontSize: '1.05rem', lineHeight: 1.75 } as const

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none m-0! p-0!">
      {items.map((item) => (
        <li key={item} className="m-0! flex items-start gap-2.5 font-semibold leading-snug" style={{ color: INK }}>
          <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center" style={{ background: YELLOW }} aria-hidden="true">
            <Check className="h-3.5 w-3.5" style={{ color: INK }} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

function TeamPhysioPortrait() {
  if (TEAM_PHYSIO.imageSrc) {
    return (
      <Image
        src={TEAM_PHYSIO.imageSrc}
        alt={`${TEAM_PHYSIO.name}, פיזיותרפיסטית מוסמכת`}
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 92vw, 33vw"
        quality={90}
      />
    )
  }

  const initials = isTeamPhysioConfigured() ? teamPhysioInitials(TEAM_PHYSIO.name) : 'B.P.T'

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: INK }}
      role="img"
      aria-label={isTeamPhysioConfigured() ? TEAM_PHYSIO.name : 'פיזיותרפיסטית מוסמכת'}
    >
      <div className={`${display.className} flex h-32 w-32 items-center justify-center text-5xl`} style={{ background: YELLOW, color: INK }}>
        {initials}
      </div>
    </div>
  )
}

/** Portrait with a yellow offset block and a strip of tape, as on the homepage. */
function TapedPortrait({ children, tape }: { children: React.ReactNode; tape: string }) {
  return (
    <div className="relative mx-auto w-[88%] max-w-sm md:w-full pt-4 pb-6">
      <div className="absolute inset-x-0 top-4 bottom-6 translate-x-3 translate-y-3" style={{ background: YELLOW }} aria-hidden="true" />
      <div className="relative aspect-[4/5] overflow-hidden border-[6px] border-white shadow-xl">{children}</div>
      <div
        className={`${display.className} absolute top-0 right-6 rotate-[6deg] px-3 py-1 text-[1.25rem] leading-none`}
        style={{ background: YELLOW, color: INK }}
      >
        {tape}
      </div>
    </div>
  )
}

export default function AboutPage() {
  const credentialSchema = {
    '@context': 'https://schema.org',
    ...getMastersCredentialSchema(),
    description: 'תואר שני (M.Sc) בפיזיותרפיה מאוניברסיטת אריאל',
    about: {
      '@type': 'EducationalOccupationalProgram',
      programType: 'Graduate Program',
      occupationalCategory: 'Physical Therapy',
    },
  }

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://physio-plus.co.il/about#andrey-meizels',
    name: 'אנדריי מייזלס',
    alternateName: ['Andrey Meizels', 'Andrey Maizles'],
    jobTitle: 'מייסד, מנהל קליני ופיזיותרפיסט ספורט',
    description:
      'אנדריי מייזלס (M.Sc) – מייסד, מנהל קליני ופיזיותרפיסט ספורט. בעל תואר שני (M.Sc) ותואר ראשון (B.P.T) בפיזיותרפיה מאוניברסיטת אריאל, פיזיותרפיסט לשעבר של נבחרת ישראל בג\'ודו ופיזיותרפיסט של סיירת חרוב.',
    url: 'https://physio-plus.co.il/about',
    image: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
    telephone: '+972-50-883-8982',
    knowsLanguage: ['he', 'Hebrew'],
    worksFor: getClinicEntityRef(),
    knowsAbout: [
      'Physical Therapy',
      'Rehabilitation',
      'Orthopedic Physical Therapy',
      'Vestibular Rehabilitation',
      'Sports Medicine',
      'Pain Management',
      'Post-Surgical Rehabilitation',
      'TMJ Treatment',
    ],
    hasCredential: getMastersCredentialSchema(),
    alumniOf: getUniversitySchema(),
    memberOf: [
      {
        '@type': 'SportsTeam',
        name: 'נבחרת ישראל בג\'ודו',
        roleName: 'פיזיותרפיסט לשעבר',
      },
      {
        '@type': 'Organization',
        name: 'סיירת חרוב',
        roleName: 'פיזיותרפיסט',
      },
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Physiotherapist',
      occupationLocation: {
        '@type': 'City',
        name: 'אשדוד',
      },
      skills: [
        'טיפול בכאבי גב',
        'טיפול בכאבי כתף',
        'שיקום לאחר ניתוחים',
        'שיקום וסטיבולרי',
        'טיפול במפרק הלסת',
      ],
    },
  }

  const teamPhysioSchema = isTeamPhysioConfigured()
    ? {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': 'https://physio-plus.co.il/about#team-physio',
        name: TEAM_PHYSIO.name,
        jobTitle: 'פיזיותרפיסטית מוסמכת',
        description:
          'פיזיותרפיסטית מוסמכת (B.P.T) בצוות הקליני של פיזיותרפיה.פלוס. מתמחה בשיקום אורתופדי, פציעות ספורט ושיקום אקטיבי, תחת המתודולוגיה הקלינית של אנדריי מייזלס.',
        url: 'https://physio-plus.co.il/about#team-physio',
        ...(TEAM_PHYSIO.imageSrc
          ? { image: `https://physio-plus.co.il${TEAM_PHYSIO.imageSrc}` }
          : {}),
        worksFor: getClinicEntityRef(),
        knowsAbout: ['Orthopedic Rehabilitation', 'Sports Injuries', 'Active Rehabilitation', ...TEAM_PHYSIO.specialties],
        ...(!isPlaceholderValue(TEAM_PHYSIO.university)
          ? {
              alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: TEAM_PHYSIO.university,
              },
            }
          : {}),
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          educationalLevel: "Bachelor's Degree",
          name: 'תואר ראשון בפיזיותרפיה (B.P.T)',
        },
      }
    : null

  return (
    <div style={{ background: PAPER }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(credentialSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      {teamPhysioSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamPhysioSchema) }} />
      )}

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: INK }}>
        <div className="container mx-auto px-5 relative pt-5 pb-12 sm:pt-10 lg:py-16">
          <BoldBreadcrumbs
            items={[
              { label: 'דף בית', href: '/' },
              { label: 'אודות', href: '/about' },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-14 items-center">
            <div>
              <BoldTitle surface="ink" eyebrow="אודות פיזיותרפיה.פלוס">
                <span className="block" style={{ color: YELLOW }}>
                  אודות הקליניקה
                </span>{' '}
                <span className="block">והצוות הקליני שלנו</span>
              </BoldTitle>
              <p className="m-0! mt-5! max-w-xl" style={{ color: ink.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
                הכירו את פיזיותרפיה.פלוס והצוות הקליני שלנו: קליניקה פרטית במרכז כלניות באשדוד, עם שיטת עבודה אחת של אבחון, מדידה
                ושיקום אקטיבי.
              </p>
              <div className="mt-3 text-[0.95rem] font-bold" style={{ color: PAPER }}>
                בניהולו הקליני של <span style={{ color: YELLOW }}>אנדריי מייזלס (M.Sc)</span>, לשעבר פיזיותרפיסט נבחרת ישראל בג׳ודו.
              </div>
              <div className="mt-6">
                <BoldCtaRow surface="ink" page={PAGE} section="hero" whatsappText={WHATSAPP_TEXT} />
              </div>
            </div>
            <div className="relative mx-auto w-[92%] max-w-lg lg:w-full pt-4 pb-6">
              <div className="absolute inset-x-0 top-4 bottom-6 translate-x-4 translate-y-4" style={{ background: YELLOW }} aria-hidden="true" />
              <div className="relative aspect-[16/11] overflow-hidden ring-[6px] ring-white shadow-2xl">
                <Image
                  src={HERO_TREATMENT_PHOTO.src}
                  alt={HERO_TREATMENT_PHOTO.alt}
                  fill
                  priority
                  className="object-cover"
                  style={{ objectPosition: HERO_TREATMENT_PHOTO.position }}
                  sizes="(max-width: 1024px) 92vw, 45vw"
                />
              </div>
              <div
                className={`${display.className} absolute top-0 right-8 rotate-[6deg] px-3 py-1 text-[1.3rem] leading-none`}
                style={{ background: YELLOW, color: INK }}
              >
                בקליניקה באשדוד
              </div>
            </div>
          </div>
        </div>
        <div style={{ background: YELLOW }}>
          <ul className="container mx-auto px-5 py-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 list-none m-0!">
            {heroFacts.map((item, i) => (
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

      {/* 01: our story + clinic facts */}
      <BoldSection surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-start">
          <div>
            <BoldHeading surface="paper" index="01" label="מי אנחנו" title="הסיפור שלנו" />
            <p className="m-0! mb-4!" style={bodyText}>
              פיזיותרפיה.פלוס הוקמה מתוך חזון לספק טיפול איכותי ומקצועי למטופלים, תוך התמקדות בגישה אישית ומותאמת לכל מטופל.
              הקליניקה ממוקמת במרכז כלניות באשדוד ומספקת שירותי פיזיותרפיה מקצועיים במגוון רחב של תחומים.
            </p>
            <p className="m-0!" style={bodyText}>
              הקליניקה מצוידת במיטב הציוד המקצועי והטכנולוגיות המתקדמות ביותר, המאפשרות לספק טיפול יעיל ומותאם אישית. אנו מאמינים
              כי כל מטופל הוא ייחודי ודורש גישה מותאמת לצרכיו הספציפיים.
            </p>
          </div>
          <dl
            className="geo-facts m-0! grid grid-cols-1 sm:grid-cols-2 border-2 bg-white"
            style={{ borderColor: INK, boxShadow: `6px 6px 0 ${INK}` }}
          >
            {clinicFacts.map((fact) => (
              <div key={fact.term} className="border-b-2 p-4 sm:[&:nth-child(odd)]:border-l-2" style={{ borderColor: 'rgba(20,22,31,0.12)' }}>
                <dt className="text-xs font-extrabold tracking-wide mb-1" style={{ color: '#1a6ea5' }}>
                  {fact.term}
                </dt>
                <dd className={`m-0! font-bold leading-snug ${fact.small ? 'text-[0.95rem]' : 'text-[1.05rem]'}`} style={{ color: INK }}>
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </BoldSection>

      {/* 02: vision + values */}
      <BoldSection surface="yellow" id="vision" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-end mb-10">
          <BoldHeading surface="yellow" index="02" label="לאן אנחנו מכוונים" title="החזון שלנו" />
          <p className="m-0! lg:mb-10!" style={{ color: SURFACES.yellow.sub, fontSize: '1.1rem', lineHeight: 1.75 }}>
            החזון שלנו הוא להיות הקליניקה המובילה בתחום הפיזיותרפיה באשדוד והסביבה, המספקת טיפול איכותי, מקצועי ומותאם אישית לכל
            מטופל. אנו שואפים להביא לשיפור משמעותי באיכות החיים של המטופלים שלנו, תוך הקפדה על גישה מקצועית, סבלנית ואנושית.
          </p>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5 list-none m-0! p-0!">
          {values.map(({ title, text, Icon }, i) => (
            <li key={title} className="m-0! border-2 bg-white p-6" style={{ borderColor: INK, boxShadow: `5px 5px 0 ${INK}` }}>
              <div className="flex items-center justify-between mb-4">
                <span className="flex h-12 w-12 items-center justify-center" style={{ background: INK }}>
                  <Icon className="h-6 w-6" style={{ color: YELLOW }} aria-hidden="true" />
                </span>
                <span className={`${display.className} text-[2.4rem] leading-none`} style={{ color: 'rgba(20,22,31,0.18)' }} aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 className="m-0! mb-2!" style={{ color: INK, fontSize: '1.3rem', lineHeight: 1.3, fontWeight: 800 }}>
                {title}
              </h3>
              <p className="m-0!" style={{ color: paper.sub, fontSize: '1rem', lineHeight: 1.6 }}>
                {text}
              </p>
            </li>
          ))}
        </ul>
      </BoldSection>

      {/* 03: judo gallery */}
      <BoldSection surface="ink">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14 items-center">
          <div>
            <BoldHeading surface="ink" index="03" label="נבחרת ישראל בג׳ודו" title="ג׳ודו מהעולם" />
            <p className="m-0! mb-6!" style={{ color: ink.sub, fontSize: '1.05rem', lineHeight: 1.75 }}>
              רגעים מהעבודה עם נבחרת ישראל בג׳ודו, כולל אליפות העולם בדוחא, 2023. את אותה שיטת עבודה הביא אנדריי לקליניקה באשדוד.
            </p>
            <BoldCtaRow surface="ink" page={PAGE} section="judo" whatsappText={WHATSAPP_TEXT} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
            {judoPhotos.map((ph, i) => (
              <figure
                key={ph.src}
                className={`relative m-0! ${i === 0 ? 'col-span-2' : ''} ${i % 2 === 0 ? 'rotate-[-1.5deg]' : 'rotate-[1.5deg]'}`}
              >
                <div className={`relative overflow-hidden border-[5px] border-white shadow-xl ${i === 0 ? 'aspect-[16/11] sm:aspect-[3/2]' : 'aspect-[3/4]'}`}>
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes={i === 0 ? '(max-width: 640px) 92vw, 36vw' : '(max-width: 640px) 45vw, 18vw'}
                  />
                </div>
                <figcaption
                  className={`${display.className} absolute -bottom-3 right-3 px-2.5 py-0.5 text-[1.15rem] leading-none`}
                  style={{ background: YELLOW, color: INK }}
                >
                  {ph.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </BoldSection>

      {/* 04: clinical team */}
      <BoldSection surface="paper" id="team" className="scroll-mt-24">
        <BoldHeading surface="paper" index="04" label="צוות קליני אחד, מתודולוגיה אחת" title="הצוות הקליני" />
        <p className="m-0! -mt-4! mb-10! max-w-2xl" style={bodyText}>
          צוות קליני אחד, מתודולוגיה אחת – בניהולו הקליני של אנדריי מייזלס
        </p>

        {/* Andrey Meizels */}
        <article
          id="andrey-meizels"
          className="scroll-mt-24 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 md:gap-10 border-2 bg-white p-5 sm:p-8"
          style={{ borderColor: INK, boxShadow: `6px 6px 0 ${INK}` }}
        >
          <TapedPortrait tape="מייסד ומנהל קליני">
            <Image
              src="/images/andrey-meizels.JPG"
              alt="אנדריי מייזלס (M.Sc), מייסד, מנהל קליני ופיזיותרפיסט ספורט"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 88vw, 30vw"
              quality={90}
              loading="lazy"
            />
          </TapedPortrait>
          <div>
            <h3 className={`${display.className} m-0! mb-2!`} style={{ color: INK, fontSize: 'clamp(2.2rem, 7vw, 3.2rem)', lineHeight: 0.95, fontWeight: 700 }}>
              אנדריי מייזלס (M.Sc) – מייסד, מנהל קליני ופיזיותרפיסט ספורט
            </h3>
            <p className="m-0! mb-5! font-bold" style={{ color: '#1a6ea5', fontSize: '1.05rem', lineHeight: 1.5 }}>
              תואר שני <bdi dir="ltr">M.Sc</bdi> ותואר ראשון <bdi dir="ltr">B.P.T</bdi> בפיזיותרפיה, אוניברסיטת אריאל
            </p>
            <h4 className="m-0! mb-3!" style={{ color: INK, fontSize: '1.2rem', lineHeight: 1.3, fontWeight: 800 }}>
              נעים להכיר, אנדריי מייזלס
            </h4>
            <div className="space-y-4">
              <p className="m-0!" style={bodyText}>
                כמי שמחפש <strong style={{ color: INK }}>פיזיותרפיסט פרטי באשדוד</strong>, חשוב לדעת שהגוף מופקד בידיים מנוסות ומקצועיות.
                אנדריי מייזלס הוא פיזיותרפיסט מוסמך בעל תואר שני (M.Sc) ותואר ראשון (B.P.T) בפיזיותרפיה מאוניברסיטת אריאל, מייסד
                הקליניקה ומנהלה הקליני.
              </p>
              <p className="m-0!" style={bodyText}>
                את הניסיון הקליני והמעשי צבר במקומות התובעניים ביותר: שימש כפיזיותרפיסט של נבחרת ישראל בג&apos;ודו, שם טיפל בספורטאי
                עלית תחת עומס קיצוני, ומשמש כפיזיותרפיסט של יחידת העילית סיירת חרוב, שם הוא מטפל בפציעות מורכבות בשטח.
              </p>
              <p className="m-0!" style={bodyText}>
                את הניסיון הזה תרגם אנדריי לפרוטוקולי הטיפול האחידים של הקליניקה, לכלי מדידה אובייקטיביים – דינמומטר Lafayette, מערכת
                BFR ו-NMES – ולפלטפורמת תרגול דיגיטלית שמלווה כל מטופל בין הטיפולים.
              </p>
              <p className="m-0!" style={bodyText}>
                היום הסטנדרט הזה הוא מתודולוגיית הקליניקה: שירותי <strong style={{ color: INK }}>פיזיותרפיה פרטית באשדוד</strong>, עם
                התמחות בשיקום ספורט ובטיפול במגוון כאבים אורתופדיים – מכאבי גב וצוואר ועד שיקום לאחר ניתוח.
              </p>
              <p className="m-0!" style={bodyText}>
                כל מטופל שמגיע לקליניקה ראוי לאותו יחס, דיוק ומקצועיות שמקבלים לוחמים וספורטאי עלית. הגישה היא שיקום אקטיבי, עם 100%
                השקעה ומחויבות לתהליך השיקום ומדידה אובייקטיבית לאורך הדרך.
              </p>
            </div>
            <div className="mt-6 border-t-2 pt-5" style={{ borderColor: INK }}>
              <h4 className="m-0! mb-3!" style={{ color: INK, fontSize: '1.05rem', lineHeight: 1.3, fontWeight: 800 }}>
                התמחויות:
              </h4>
              <CheckList items={andreySpecialties} />
            </div>
          </div>
        </article>

        {/* Measurement tools */}
        <div className="my-10 p-6 sm:p-8" style={{ background: INK }}>
          <h3 className={`${display.className} m-0! mb-5!`} style={{ color: PAPER, fontSize: 'clamp(2rem, 6vw, 2.8rem)', lineHeight: 1, fontWeight: 700 }}>
            כלי המדידה והשיקום של הקליניקה
          </h3>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 list-none m-0! p-0!">
            {methodologyTools.map(({ title, detail, Icon }) => (
              <li key={title} className="m-0! border-2 p-4" style={{ borderColor: 'rgba(243,238,229,0.25)' }}>
                <Icon className="h-6 w-6 mb-3" style={{ color: YELLOW }} aria-hidden="true" />
                <div className="font-extrabold leading-snug" style={{ color: PAPER }}>
                  {title}
                </div>
                <div className="text-sm mt-1 leading-snug" style={{ color: ink.sub }}>
                  {detail}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Team physiotherapist */}
        <article
          id="team-physio"
          className="scroll-mt-24 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 md:gap-10 border-2 bg-white p-5 sm:p-8"
          style={{ borderColor: INK, boxShadow: `6px 6px 0 ${INK}` }}
        >
          <TapedPortrait tape="הצוות הקליני">
            <TeamPhysioPortrait />
          </TapedPortrait>
          <div>
            <h3 className={`${display.className} m-0! mb-2!`} style={{ color: INK, fontSize: 'clamp(2.2rem, 7vw, 3.2rem)', lineHeight: 0.95, fontWeight: 700 }}>
              {TEAM_PHYSIO.name} (B.P.T) – פיזיותרפיסטית מוסמכת
            </h3>
            {!isPlaceholderValue(TEAM_PHYSIO.university) && (
              <p className="m-0! mb-3! font-bold" style={{ color: '#1a6ea5', fontSize: '1.05rem', lineHeight: 1.5 }}>
                {TEAM_PHYSIO.university}
              </p>
            )}
            <div className="mb-5 inline-block px-3 py-1.5 text-sm font-extrabold leading-snug" style={{ background: YELLOW, color: INK }}>
              הצוות הקליני | שיקום אורתופדי, פציעות ספורט ושיקום אקטיבי
            </div>
            <p className="m-0! mb-6!" style={bodyText}>
              פיזיותרפיסטית מוסמכת (בוגרת תואר ראשון B.P.T בפיזיותרפיה), שנבחרה בקפידה לצוות הקליני של פיזיותרפיה.פלוס. מתמחה בליווי
              תהליכי שיקום אורתופדיים, פציעות ספורט ושיקום אקטיבי. פועלת תחת מתודולוגיית האבחון והמדידה הקפדנית של הקליניקה – כולל
              שימוש במערכות BFR, מדידות כוח ממוחשבות (דינמומטריה) ובניית תוכניות תרגול מותאמות, בסינרגיה ובקרה קלינית משותפת עם אנדריי
              מייזלס.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none m-0! p-0! mb-6!">
              {teamHighlights.map(({ title, text, Icon }) => (
                <li key={title} className="m-0! flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center" style={{ background: INK }}>
                    <Icon className="h-5 w-5" style={{ color: YELLOW }} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-extrabold leading-snug" style={{ color: INK }}>
                      {title}
                    </div>
                    <div className="text-sm leading-relaxed" style={{ color: paper.sub }}>
                      {text}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t-2 pt-5" style={{ borderColor: INK }}>
              <h4 className="m-0! mb-3!" style={{ color: INK, fontSize: '1.05rem', lineHeight: 1.3, fontWeight: 800 }}>
                התמחויות:
              </h4>
              <CheckList items={TEAM_PHYSIO.specialties} />
            </div>
          </div>
        </article>

        {/* Booking with the team */}
        <div className="mt-10 border-2 p-6 sm:p-8 text-center" style={{ background: YELLOW, borderColor: INK, boxShadow: `6px 6px 0 ${INK}` }}>
          <h3 className={`${display.className} m-0! mb-3!`} style={{ color: INK, fontSize: 'clamp(2.2rem, 7vw, 3.2rem)', lineHeight: 1, fontWeight: 700 }}>
            תיאום תור בצוות הקליני
          </h3>
          <p className="m-0! mb-6! mx-auto max-w-2xl" style={{ color: SURFACES.yellow.sub, fontSize: '1.05rem', lineHeight: 1.7 }}>
            נתאים את המטפל או המטפלת בצוות לפי סוג השיקום, ונבנה תוכנית שמבוססת על מדידה אובייקטיבית ושיקום אקטיבי.
          </p>
          <BoldCtaRow surface="yellow" page={PAGE} section="team" whatsappText={WHATSAPP_TEXT} center />
        </div>
      </BoldSection>

      <BoldContact source="contact" page={PAGE} index="05" whatsappText={WHATSAPP_TEXT} />
    </div>
  )
}
