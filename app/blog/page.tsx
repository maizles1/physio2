import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getAllPosts } from '@/config/blog.config'
import { getPostSeoTitle } from '@/lib/blog-utils'
import { ArrowLeft } from 'lucide-react'
import { BLUE, BoldBreadcrumbs, BoldCtaRow, BoldSection, BoldTitle, INK, PAPER, SURFACES, YELLOW, display } from '@/components/home/boldTheme'

export const metadata: Metadata = {
  title: 'בלוג פיזיותרפיה - מאמרים מקצועיים וטיפים',
  description: 'מאמרים מקצועיים על פיזיותרפיה, טיפים לבריאות ושיקום, תרגילי פיזיותרפיה ומידע מקצועי על טיפולים. פיזיותרפיה.פלוס - מכון פיזיותרפיה פרטי באשדוד.',
  keywords: [
    'מאמרים פיזיותרפיה',
    'טיפים פיזיותרפיה',
    'תרגילי פיזיותרפיה',
    'בלוג פיזיותרפיה',
    'מידע על פיזיותרפיה',
  ],
  authors: [{ name: 'אנדריי מייזלס' }],
  openGraph: {
    title: 'בלוג פיזיותרפיה - מאמרים מקצועיים',
    description: 'מאמרים מקצועיים על פיזיותרפיה, טיפים לבריאות ושיקום',
    url: 'https://physio-plus.co.il/blog',
    images: [
      {
        url: 'https://physio-plus.co.il/images/logo/clinic-logo.png',
        width: 1200,
        height: 630,
        alt: 'בלוג פיזיותרפיה - פיזיותרפיה.פלוס',
      },
    ],
  },
  alternates: {
    canonical: 'https://physio-plus.co.il/blog',
    types: {
      'application/rss+xml': [{ url: 'https://physio-plus.co.il/rss', title: 'RSS Feed' }],
    },
  },
  other: {
    'geo.region': 'IL',
    'geo.placename': 'אשדוד',
  },
}

export default function BlogPage() {
  const blogPosts = getAllPosts()
  const s = SURFACES.ink

  return (
    <div style={{ background: PAPER }}>
      <BoldSection surface="ink" className="pt-24! sm:pt-28!">
        <BoldBreadcrumbs
          items={[
            { label: 'דף בית', href: '/' },
            { label: 'בלוג', href: '/blog' },
          ]}
        />
        <BoldTitle eyebrow="מהקליניקה, בגובה העיניים">בלוג ומאמרים</BoldTitle>
        <p className="mt-5! mb-0! max-w-2xl" style={{ color: s.sub, fontSize: '1.15rem', lineHeight: 1.7 }}>
          מאמרים מקצועיים, טיפים ומידע שימושי על פיזיותרפיה ובריאות
        </p>
      </BoldSection>

      <BoldSection surface="paper">
        {blogPosts && blogPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {blogPosts.map((post, i) => (
              <article
                key={post.id}
                className="group flex flex-col border-2 bg-white shadow-[6px_6px_0_#14161F] transition-all hover:translate-x-[-3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_#14161F]"
                style={{ borderColor: INK }}
              >
                {post.image ? (
                  <Link href={`/blog/${post.slug}`} className="relative block h-48 w-full overflow-hidden border-b-2" style={{ borderColor: INK }} tabIndex={-1} aria-hidden="true">
                    <Image
                      src={post.image}
                      alt={getPostSeoTitle(post)}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading={i < 3 ? undefined : 'lazy'}
                      quality={85}
                    />
                  </Link>
                ) : (
                  <div className="h-48 border-b-2" style={{ background: i % 2 ? BLUE : YELLOW, borderColor: INK }} />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <div className="px-2.5 py-0.5 text-xs font-extrabold" style={{ background: INK, color: YELLOW }}>
                      {post.category}
                    </div>
                    <div className="text-sm font-bold" style={{ color: SURFACES.paper.sub }}>
                      {post.date}
                    </div>
                  </div>
                  <h2 className="m-0! mb-3!" style={{ color: INK, fontSize: '1.3rem', lineHeight: 1.35, fontWeight: 800, letterSpacing: 0 }}>
                    <Link href={`/blog/${post.slug}`} className="no-underline hover:underline decoration-2 underline-offset-4" style={{ color: INK }}>
                      {getPostSeoTitle(post)}
                    </Link>
                  </h2>
                  <p className="m-0! mb-5! flex-1" style={{ color: SURFACES.paper.sub, fontSize: '1rem', lineHeight: 1.7 }}>
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 self-start font-extrabold"
                    style={{ color: '#1a6ea5' }}
                    aria-label={`קראו עוד: ${getPostSeoTitle(post)}`}
                  >
                    קראו עוד
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p style={{ color: SURFACES.paper.sub, fontSize: '1.25rem' }}>אין מאמרים זמינים כרגע</p>
          </div>
        )}
      </BoldSection>

      <BoldSection surface="ink">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`${display.className} m-0! mb-6!`}
            style={{ color: PAPER, fontSize: 'clamp(2.6rem, 9vw, 4.5rem)', lineHeight: 0.92, fontWeight: 700, letterSpacing: 0 }}
          >
            יש לכם שאלה על כאב או פציעה?
          </h2>
          <BoldCtaRow surface="ink" page="blog" section="blog_index_cta" center />
        </div>
      </BoldSection>
    </div>
  )
}
