import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Home } from 'lucide-react'
import { getReviewUrl } from '@/config/google-business.config'
import { BoldHeading, BoldSection, BoldTitle, INK, SURFACES, YELLOW, display } from '@/components/home/boldTheme'

export const metadata: Metadata = {
  title: 'השאר ביקורת',
  description: 'עזור לנו ולאחרים - השאר ביקורת על השירותים שלנו ב-Google',
  robots: {
    index: false, // Don't index this page
    follow: false,
  },
  alternates: {
    canonical: 'https://physio-plus.co.il/review',
  },
}

const steps = [
  'לחץ על הכפתור למטה להשארת ביקורת ב-Google',
  'תועבר לדף הביקורת של העסק שלנו ב-Google (ייפתח בחלון חדש)',
  'השאר את הביקורת שלך (דירוג וטקסט)',
  'לחץ "פרסם" או "Publish"',
  'זהו! הביקורת תופיע בפרופיל של הקליניקה ב-Google',
]

function GoogleLogo() {
  return (
    <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

export default function ReviewPage() {
  const reviewUrl = getReviewUrl()
  const ink = SURFACES.ink
  const paper = SURFACES.paper

  return (
    <div className="min-h-screen" style={{ background: paper.bg }}>
      {/* Hero */}
      <section className="relative overflow-hidden py-12 sm:py-16" style={{ background: ink.bg }}>
        <div className="container mx-auto px-5 relative max-w-3xl">
          <BoldTitle eyebrow="ביקורת ב-Google">תודה על הרצון לעזור!</BoldTitle>
          <p className="m-0! mt-5! mb-8!" style={{ color: ink.sub, fontSize: '1.15rem', lineHeight: 1.7 }}>
            הביקורת שלך חשובה לנו מאוד ומעזרת לאנשים אחרים למצוא את השירותים הטובים ביותר.
          </p>
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-md border-2 border-[#F3EEE5] bg-white px-7 py-4 text-lg font-extrabold text-[#14161F] shadow-[5px_5px_0_#FFD23F] hover:translate-x-[-3px] hover:translate-y-[3px] transition-all"
          >
            <GoogleLogo />
            <span>השאר ביקורת ב-Google</span>
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Steps */}
      <BoldSection surface="paper">
        <div className="max-w-3xl mx-auto">
          <BoldHeading surface="paper" index="01" label="5 צעדים" title="איך להשאיר ביקורת?" />
          <ol className="list-none m-0! p-0! space-y-4">
            {steps.map((step, i) => (
              <li
                key={step}
                className="m-0! flex items-center gap-4 rounded-md border-2 bg-white p-4"
                style={{ borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}
              >
                <span
                  className={`${display.className} flex h-11 w-11 flex-shrink-0 items-center justify-center border-2 text-3xl leading-none`}
                  style={{ background: YELLOW, borderColor: INK, color: INK }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span style={{ color: INK, fontSize: '1.05rem', lineHeight: 1.5, fontWeight: 600 }}>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-md border-2 border-[#14161F] bg-[#14161F] px-7 py-4 text-lg font-extrabold shadow-[5px_5px_0_#FFD23F] hover:opacity-90 transition-opacity"
            >
              <GoogleLogo />
              <span style={{ color: '#F3EEE5' }}>השאר ביקורת ב-Google</span>
            </a>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/testimonials"
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#14161F] px-6 py-3 font-bold text-[#14161F] hover:bg-[#14161F]/5 transition-colors"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
              חזרה לדף ההמלצות
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#14161F] px-6 py-3 font-bold text-[#14161F] hover:bg-[#14161F]/5 transition-colors"
            >
              <Home className="h-5 w-5" aria-hidden="true" />
              חזרה לדף הבית
            </Link>
          </div>
        </div>
      </BoldSection>
    </div>
  )
}
