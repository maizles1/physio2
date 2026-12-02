import { Metadata } from 'next'
import { Suspense } from 'react'
import LeaveReviewButton from '@/components/LeaveReviewButton'
import TestimonialsContent, { boldReviewButtonClass } from '@/components/TestimonialsContent'
import ThankYouMessage from '@/components/ThankYouMessage'
import { BoldBreadcrumbs, BoldSection, BoldTitle, INK, PAPER, SURFACES } from '@/components/home/boldTheme'

export const metadata: Metadata = {
  title: 'המלצות מטופלים - חוות דעת אמיתיות',
  description: 'קראו המלצות אמיתיות ממטופלים על הטיפול בפיזיותרפיה.פלוס באשדוד. חוות דעת מפורטות על שירותי הפיזיותרפיה והתוצאות.',
  openGraph: {
    title: 'המלצות מטופלים - פיזיותרפיה.פלוס',
    description: 'חוות דעת והמלצות אמיתיות של מטופלים על הטיפול בקליניקה. דירוג 5 כוכבים.',
    url: 'https://physio-plus.co.il/testimonials',
    type: 'website',
    locale: 'he_IL',
    images: [
      {
        url: 'https://physio-plus.co.il/images/logo/clinic-logo.png',
        width: 1200,
        height: 630,
        alt: 'המלצות מטופלים - פיזיותרפיה.פלוס',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'המלצות מטופלים - פיזיותרפיה.פלוס',
    description: 'חוות דעת והמלצות אמיתיות של מטופלים על הטיפול בקליניקה',
    images: ['https://physio-plus.co.il/images/logo/clinic-logo.png'],
  },
  alternates: {
    canonical: 'https://physio-plus.co.il/testimonials',
  },
}

export default function TestimonialsPage() {
  const s = SURFACES.ink
  return (
    <div style={{ background: PAPER }}>
      <BoldSection surface="ink" className="pt-24! sm:pt-28!">
        <div className="max-w-6xl mx-auto">
          <BoldBreadcrumbs
            items={[
              { label: 'דף בית', href: '/' },
              { label: 'המלצות מטופלים', href: '/testimonials' },
            ]}
          />
          <BoldTitle eyebrow="מה המטופלים אומרים">המלצות מטופלים</BoldTitle>
          <p className="mt-5! mb-0! max-w-2xl" style={{ color: s.sub, fontSize: '1.15rem', lineHeight: 1.7 }}>
            קראו מה אומרים המטופלים שלנו על השירותים והטיפול בקליניקה
          </p>
          <div className="mt-7">
            <LeaveReviewButton
              redirectTo="/review"
              variant="primary"
              className={boldReviewButtonClass('ink')}
            />
          </div>
        </div>
      </BoldSection>

      <ThankYouMessageWrapper />

      <Suspense fallback={<TestimonialsLoading />}>
        <TestimonialsContent />
      </Suspense>
    </div>
  )
}

function ThankYouMessageWrapper() {
  return (
    <Suspense fallback={null}>
      <ThankYouMessage />
    </Suspense>
  )
}

function TestimonialsLoading() {
  return (
    <section className="py-16" style={{ background: PAPER }}>
      <div className="container mx-auto px-5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-56 border-2 bg-white animate-pulse" style={{ borderColor: INK }} />
          ))}
        </div>
      </div>
    </section>
  )
}
