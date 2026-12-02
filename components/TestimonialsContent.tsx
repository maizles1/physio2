import LeaveReviewButton from './LeaveReviewButton'
import { getAllManualReviews, type ManualReview } from '@/config/manual-reviews.config'
import Image from 'next/image'
import { Star } from 'lucide-react'
import { BLUE, BoldCtaRow, BoldSection, INK, PAPER, SURFACES, YELLOW, display, type Surface } from '@/components/home/boldTheme'

/** LeaveReviewButton ships blue classes; these override them to the bold look. */
export function boldReviewButtonClass(surface: Surface): string {
  const edge = surface === 'ink' ? 'border-[#F3EEE5]! shadow-[5px_5px_0_#FFD23F]!' : 'border-[#14161F]! shadow-[5px_5px_0_#14161F]!'
  const fill = surface === 'yellow' ? 'bg-[#F3EEE5]! hover:bg-[#F3EEE5]!' : 'bg-[#FFD23F]! hover:bg-[#FFD23F]!'
  return `${fill} ${edge} text-[#14161F]! hover:text-[#14161F]! border-2! rounded-md! font-extrabold! hover:translate-x-[-3px] hover:translate-y-[3px]`
}

interface ReviewsResponse {
  reviews: ManualReview[]
  averageRating: number
  totalReviews: number
}

// Local testimonials as fallback if no manual reviews
const localTestimonials: ManualReview[] = [
  {
    id: 'local-1',
    authorName: 'דני כהן',
    rating: 5,
    date: new Date().toISOString(),
    relativeTimeDescription: 'לפני שבוע',
    text: 'הטיפול שקיבלתי בקליניקה היה מעולה. הצוות המקצועי והגישה האישית עזרו לי לחזור לפעילות תוך זמן קצר. המטפלים היו סבלניים וקשובים, והתוכנית שהותאמה לי הייתה מדויקת ובעלת תוצאות. ממליץ בחום!',
  },
  {
    id: 'local-2',
    authorName: 'שרה לוי',
    rating: 5,
    date: new Date().toISOString(),
    relativeTimeDescription: 'לפני שבועיים',
    text: 'לאחר ניתוח ברך, השיקום בקליניקה היה מדהים. הפיזיותרפיסטים סבלניים ומקצועיים, והתוצאות מעבר למצופה. הצליחו להחזיר לי את התפקוד המלא ולאפשר לי לחזור לחיי היומיום שלי בצורה נורמלית.',
  },
]

function getReviews(): ReviewsResponse {
  const manualReviews = getAllManualReviews()
  const allReviews = manualReviews.length > 0 ? manualReviews : localTestimonials
  
  const averageRating = allReviews.length > 0
    ? Math.round((allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length) * 10) / 10
    : 0

  return {
    reviews: allReviews,
    averageRating,
    totalReviews: allReviews.length,
  }
}


function getInitials(name: string): string {
  if (!name || typeof name !== 'string') {
    return '??'
  }
  return name
    .split(' ')
    .filter(n => n.length > 0)
    .map(n => n.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2) || '??'
}

export default function TestimonialsContent() {
  const reviewsData = getReviews()
  const allReviews = reviewsData.reviews

  // Create enhanced structured data for reviews
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': 'https://physio-plus.co.il/#medicalbusiness',
    name: 'פיזיותרפיה.פלוס',
    url: 'https://physio-plus.co.il',
    review: allReviews.map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.authorName,
        identifier: review.id,
      },
      datePublished: review.date,
      reviewBody: review.text,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
      itemReviewed: {
        '@type': 'MedicalBusiness',
        '@id': 'https://physio-plus.co.il/#medicalbusiness',
        name: 'פיזיותרפיה.פלוס',
        url: 'https://physio-plus.co.il',
      },
    })),
  }

  // Individual Review schemas for each review
  const individualReviewSchemas = allReviews.map((review) => ({
    '@context': 'https://schema.org',
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: review.authorName,
    },
    datePublished: review.date,
    reviewBody: review.text,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
    itemReviewed: {
      '@type': 'MedicalBusiness',
      '@id': 'https://physio-plus.co.il/#medicalbusiness',
      name: 'פיזיותרפיה.פלוס',
      url: 'https://physio-plus.co.il',
    },
  }))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {individualReviewSchemas.map((schema, index) => (
        <script
          key={`review-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <BoldSection surface="paper">
        <div className="max-w-6xl mx-auto">
          {reviewsData.averageRating > 0 && (
            <div className="mb-10 flex flex-wrap items-end gap-5 border-b-2 pb-6" style={{ borderColor: INK }}>
              <div className={`${display.className}`} style={{ color: INK, fontSize: 'clamp(4rem, 14vw, 6.5rem)', lineHeight: 0.85 }}>
                {reviewsData.averageRating.toFixed(1)}
              </div>
              <div className="pb-2">
                <Stars rating={Math.round(reviewsData.averageRating)} size="h-7 w-7" />
                <div className="mt-1.5 font-bold" style={{ color: SURFACES.paper.sub, fontSize: '0.95rem' }}>
                  {reviewsData.totalReviews} המלצות מטופלים
                </div>
              </div>
            </div>
          )}

          {allReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
              {allReviews.map((review, i) => (
                <article
                  key={review.id}
                  className="relative flex flex-col border-2 bg-white p-6 shadow-[6px_6px_0_#14161F]"
                  style={{ borderColor: INK }}
                >
                  <div
                    className={`${display.className} absolute -top-5 left-5 px-2 leading-none`}
                    style={{ background: i % 2 ? BLUE : YELLOW, color: i % 2 ? PAPER : INK, fontSize: '3rem' }}
                    aria-hidden="true"
                  >
                    &rdquo;
                  </div>
                  <Stars rating={review.rating} />
                  <p className="mt-4! mb-6! flex-1" style={{ color: INK, fontSize: '1.05rem', lineHeight: 1.75 }}>
                    {review.text}
                  </p>
                  <div className="flex items-center gap-3 border-t-2 pt-4" style={{ borderColor: INK }}>
                    {review.profilePhotoUrl ? (
                      <Image
                        src={review.profilePhotoUrl}
                        alt={`תמונת פרופיל של ${review.authorName}, מטופל בקליניקת פיזיותרפיה.פלוס`}
                        width={48}
                        height={48}
                        className="h-12 w-12 object-cover border-2"
                        style={{ borderColor: INK }}
                        loading="lazy"
                        quality={85}
                      />
                    ) : (
                      <div
                        className="flex h-12 w-12 flex-shrink-0 items-center justify-center font-extrabold"
                        style={{ background: INK, color: YELLOW }}
                        aria-hidden="true"
                      >
                        {getInitials(review.authorName)}
                      </div>
                    )}
                    <div>
                      <h3 className="m-0!" style={{ color: INK, fontSize: '1.05rem', lineHeight: 1.3, fontWeight: 800 }}>
                        {review.authorName}
                      </h3>
                      <div style={{ color: SURFACES.paper.sub, fontSize: '0.875rem' }}>{review.relativeTimeDescription}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="mb-6!" style={{ color: SURFACES.paper.sub }}>אין ביקורות זמינות כרגע.</p>
              <LeaveReviewButton className={boldReviewButtonClass('paper')} />
            </div>
          )}
        </div>
      </BoldSection>

      <BoldSection surface="yellow">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`${display.className} m-0!`}
            style={{ color: INK, fontSize: 'clamp(2.6rem, 9vw, 4.5rem)', lineHeight: 0.92, fontWeight: 700, letterSpacing: 0 }}
          >
            חווית טיפול טובה? נשמח לשמוע!
          </h2>
          <p className="mt-4! mb-7!" style={{ color: SURFACES.yellow.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
            השאירו ביקורת ב-Google ועזרו לאחרים למצוא טיפול שמתאים להם
          </p>
          <LeaveReviewButton redirectTo="/review" variant="primary" className={boldReviewButtonClass('yellow')} />
        </div>
      </BoldSection>

      <BoldSection surface="ink">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`${display.className} m-0! mb-6!`}
            style={{ color: PAPER, fontSize: 'clamp(2.6rem, 9vw, 4.5rem)', lineHeight: 0.92, fontWeight: 700, letterSpacing: 0 }}
          >
            רוצים להתחיל טיפול?
          </h2>
          <BoldCtaRow surface="ink" page="testimonials" section="testimonials_cta" center />
        </div>
      </BoldSection>
    </>
  )
}

function Stars({ rating, size = 'h-5 w-5' }: { rating: number; size?: string }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`דירוג ${rating} מתוך 5`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={size}
          style={{ color: i < rating ? '#E8A400' : '#c9c4ba' }}
          fill="currentColor"
          strokeWidth={0}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
