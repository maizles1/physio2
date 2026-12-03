import Link from 'next/link'
import { ArrowLeft, Plus } from 'lucide-react'
import { sanitizeHtml } from '@/lib/security'
import {
  BoldBreadcrumbs,
  BoldCtaRow,
  BoldHeading,
  BoldSection,
  BoldTitle,
  INK,
  SURFACES,
  YELLOW,
} from '@/components/home/boldTheme'

const faqs = [
  {
    question: 'איך אני יכול ליצור קשר?',
    answer: 'ניתן ליצור קשר בטלפון 050-883-8982, דרך <a href="/contact" class="text-blue-600 hover:underline">טופס יצירת קשר באתר</a> או דרך WhatsApp. אנו זמינים בימים ראשון-חמישי בין השעות 08:00-20:00, ובימי שישי בין 08:00-14:00.',
  },
  {
    question: 'כיצד אפשר לקבל החזרים?',
    answer: 'מבוטחי כללית מקבלים החזר חלקי מהקופה לפי תנאי הביטוח המשלים, ועובדים עם מבוטחי מאוחדת שיא. שאר הקופות באופן פרטי. החזרים מהביטוחים הפרטיים תלויים בפוליסה של המטופל. למידע נוסף על <a href="/services" class="text-blue-600 hover:underline">השירותים שלנו</a>.',
  },
  {
    question: 'כמה זמן נמשך כל טיפול?',
    answer: 'משך הטיפול משתנה בהתאם לסוג הטיפול ולצרכים האישיים של המטופל. בדרך כלל, טיפול נמשך 45-60 דקות. בטיפול הראשון נערכת הערכה מקיפה שיכולה להימשך מעט יותר זמן.',
  },
  {
    question: 'מה להביא לטיפול הראשון?',
    answer: 'לטיפול הראשון מומלץ להביא: הפניה מהרופא (אם קיימת), מסמכים רפואיים רלוונטיים (צילומים, בדיקות), בגדי ספורט נוחים. מומלץ למלא מראש את הטפסים שנשלחו אליך באימייל.',
  },
  {
    question: 'כמה טיפולים נדרשים?',
    answer: 'מספר הטיפולים משתנה בהתאם לבעיה, חומרתה ולקצב ההתקדמות של המטופל. לאחר ההערכה הראשונית, נקבעת תוכנית טיפול מותאמת אישית. בדרך כלל, תוכנית טיפול כוללת בין 6-12 מפגשים. למידע נוסף על <a href="/services" class="text-blue-600 hover:underline">תהליך הטיפול</a>.',
  },
  {
    question: 'מה ההבדל בין פיזיותרפיה לאימון כושר?',
    answer: 'פיזיותרפיה היא טיפול רפואי המתמקד בטיפול בבעיות בריאות, שיקום מפציעות ומחלות, ושיפור תפקוד. אימון כושר מתמקד בשיפור הכושר הגופני הכללי. הפיזיותרפיסט משתמש בטכניקות טיפול ספציפיות ומותאמות למצב הרפואי של המטופל.',
  },
  {
    question: 'האם הטיפול כואב?',
    answer: 'הטיפול לא אמור להיות כואב. חלק מהטכניקות יכולות לגרום לאי נוחות קלה, אך לא לכאב משמעותי. אנו מתאימים את הטיפול לרמת הכאב והסבילות שלך. אם חווית כאב במהלך הטיפול, חשוב ליידע את המטפל מיד.',
  },
  {
    question: 'איך מתבצע תהליך הטיפול?',
    answer: 'במפגש הראשון נערכת הערכה מקיפה של המצב הרפואי והפיזי של המטופל. לאחר מכן נקבעת תוכנית טיפול מותאמת אישית. הטיפולים הבאים כוללים תרגילים, טכניקות טיפול שונות והדרכה לביצוע תרגילים בבית. למידע נוסף, ראה את <a href="/blog" class="text-blue-600 hover:underline">המאמרים שלנו</a>.',
  },
  {
    question: 'איפה נמצאת הקליניקה?',
    answer: 'הקליניקה ממוקמת ברחוב יקינטון 3, מרכז כלניות, אשדוד. יש חניה נוחה בסמוך לקליניקה והמיקום מרכזי ונגיש. ניתן לקבל הוראות הגעה מפורטות בטלפון 050-883-8982 או דרך <a href="/contact" class="text-blue-600 hover:underline">טופס יצירת קשר</a>.',
  },
  {
    question: 'איך אוכל לעקוב אחר ההתקדמות שלי?',
    answer: 'הפיזיותרפיסט עוקב אחר ההתקדמות שלך בכל מפגש ומעדכן אותך על השיפור. כמו כן, תוכלו לקבל תרגילים לבית ותוכנית טיפול שתוכלו לעקוב אחריה. אנו זמינים לשאלות והתייעצויות גם בין הטיפולים.',
  },
]

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

/** Keep number ranges and phone numbers (45-60, 08:00-20:00, 050-883-8982) in reading order inside the Hebrew answers. */
function ltrRanges(html: string): string {
  return html.replace(/(\d[\d:]*(?:[–-]\d[\d:]*)+)/g, '<span dir="ltr" class="inline-block">$1</span>')
}

export default function FAQPage() {
  const ink = SURFACES.ink
  const paper = SURFACES.paper

  // FAQPage schema with Question entities
  const faqPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripHtml(faq.answer),
      },
    })),
  }

  return (
    <div style={{ background: paper.bg }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden py-12 sm:py-16" style={{ background: ink.bg }}>
        <div className="container mx-auto px-5 relative">
          <BoldBreadcrumbs items={[{ label: 'דף בית', href: '/' }, { label: 'שאלות נפוצות', href: '/faq' }]} />
          <BoldTitle eyebrow="FAQ · פיזיותרפיה.פלוס">שאלות נפוצות</BoldTitle>
          <p className="m-0! mt-5! max-w-2xl" style={{ color: ink.sub, fontSize: '1.15rem', lineHeight: 1.7 }}>
            תשובות לשאלות הנפוצות ביותר על הקליניקה והטיפולים
          </p>
        </div>
      </section>

      {/* Questions */}
      <BoldSection surface="paper">
        <div className="max-w-4xl mx-auto">
          <BoldHeading surface="paper" index="01" label={`${faqs.length} שאלות`} title="שאלתם, ענינו." />
          <div className="border-t-2" style={{ borderColor: INK }}>
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group border-b-2" style={{ borderColor: INK }} open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <h3
                    id={`faq-question-${index}`}
                    className="m-0!"
                    style={{ color: INK, fontSize: '1.125rem', lineHeight: 1.4, fontWeight: 700, letterSpacing: 0 }}
                  >
                    {faq.question}
                  </h3>
                  <span
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center transition-transform group-open:rotate-45"
                    style={{ background: INK }}
                    aria-hidden="true"
                  >
                    <Plus className="h-5 w-5" style={{ color: YELLOW }} />
                  </span>
                </summary>
                <div
                  id={`faq-answer-${index}`}
                  className="pb-5 leading-relaxed"
                  style={{ color: paper.sub, fontSize: '1rem', lineHeight: 1.75 }}
                  dangerouslySetInnerHTML={{ __html: ltrRanges(sanitizeHtml(faq.answer)) }}
                />
              </details>
            ))}
          </div>
        </div>
      </BoldSection>

      {/* Contact CTA */}
      <BoldSection surface="ink">
        <div className="max-w-3xl">
          <BoldHeading surface="ink" index="02" label="עוד שאלות?" title="לא מצאתם תשובה לשאלה שלכם?" />
          <p className="m-0! mb-7! max-w-xl" style={{ color: ink.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
            נשמח לענות על כל שאלה נוספת. צרו איתנו קשר ונחזור אליכם בהקדם.
          </p>
          <BoldCtaRow page="faq" section="faq_cta" whatsappText="שלום, יש לי שאלה לגבי טיפול" />
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 font-bold underline underline-offset-4"
            style={{ color: YELLOW }}
          >
            קבע טיפול עכשיו
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </BoldSection>
    </div>
  )
}
