import { Metadata } from 'next'
import HomeBacklink from '@/components/HomeBacklink'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { blogContentReviewedOn, getAllPosts, type BlogPost } from '@/config/blog.config'
import { getRelatedPosts, getPostFaq, getPostSeoTitle } from '@/lib/blog-utils'
import { toIsoDate } from '@/lib/date-utils'
import { authorEntity, getMedicalTopic } from '@/config/geo.config'
import { optimizeMetaDescription } from '@/config/seo.config'
import { ArrowLeft } from 'lucide-react'
import { BLUE, BoldBreadcrumbs, BoldCtaRow, BoldSection, INK, PAPER, SURFACES, YELLOW, display } from '@/components/home/boldTheme'
import SocialSharing from '@/components/SocialSharing'
import ArticleAuthor from '@/components/ArticleAuthor'
import { sanitizeHtml } from '@/lib/security'
import { extractCitations } from '@/lib/citations'

// פונקציה ליצירת map מהמערך
function getBlogPostsMap(): Record<string, BlogPost> {
  const posts = getAllPosts()
  const map: Record<string, BlogPost> = {}
  posts.forEach(post => {
    map[post.slug] = post
  })
  return map
}

export async function generateStaticParams() {
  const blogPosts = getBlogPostsMap()
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const blogPosts = getBlogPostsMap()
  const post = blogPosts[slug]
  
  if (!post) {
    return {
      title: 'מאמר לא נמצא',
    }
  }

  const postImage = post.image
    ? `https://physio-plus.co.il${post.image}`
    : 'https://physio-plus.co.il/images/logo/clinic-logo.png'
  const publishedIso = toIsoDate(post.date)
  const reviewedIso = toIsoDate(blogContentReviewedOn)
  const modifiedIso = [publishedIso, reviewedIso].filter(Boolean).sort().at(-1) || publishedIso
  const seoTitle = getPostSeoTitle(post)
  const description = optimizeMetaDescription(post.seoDescription?.trim() || post.excerpt)

  return {
    title: seoTitle,
    description,
    authors: [{ name: 'אנדריי מייזלס', url: 'https://physio-plus.co.il/about' }],
    openGraph: {
      title: seoTitle,
      description,
      url: `https://physio-plus.co.il/blog/${post.slug}`,
      type: 'article',
      publishedTime: publishedIso,
      modifiedTime: modifiedIso,
      authors: ['אנדריי מייזלס'],
      tags: post.keywords || [],
      images: [
        {
          url: postImage,
          width: 1200,
          height: 630,
          alt: seoTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description,
      images: [postImage],
    },
    alternates: {
      canonical: `https://physio-plus.co.il/blog/${post.slug}`,
    },
    other: {
      'article:author': 'אנדריי מייזלס',
      'article:published_time': publishedIso,
      'article:modified_time': modifiedIso,
      'article:section': post.category,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const blogPosts = getBlogPostsMap()
  const post = blogPosts[slug]

  if (!post) {
    notFound()
  }

  const publishedIso = toIsoDate(post.date)
  const reviewedIso = toIsoDate(blogContentReviewedOn)
  const modifiedIso = [publishedIso, reviewedIso].filter(Boolean).sort().at(-1) || publishedIso
  const medicalTopic = getMedicalTopic(post.slug)
  const articleUrl = `https://physio-plus.co.il/blog/${post.slug}`
  const faqItems = getPostFaq(post)
  const citations = extractCitations(post.content)
  const displayTitle = getPostSeoTitle(post)
  const faqSchema =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${articleUrl}#faq`,
          inLanguage: 'he-IL',
          isPartOf: { '@id': articleUrl },
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }
      : null

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': ['Article', 'MedicalWebPage'],
    headline: displayTitle,
    description: post.excerpt,
    inLanguage: 'he-IL',
    image: post.image ? `https://physio-plus.co.il${post.image}` : 'https://physio-plus.co.il/images/logo/clinic-logo.png',
    datePublished: publishedIso,
    dateModified: modifiedIso,
    author: {
      '@type': 'Person',
      '@id': 'https://physio-plus.co.il/about#andrey-meizels',
      name: authorEntity.name,
      url: authorEntity.url,
      jobTitle: authorEntity.jobTitle,
      image: authorEntity.image,
    },
    reviewedBy: {
      '@type': 'Person',
      '@id': 'https://physio-plus.co.il/about#andrey-meizels',
      name: authorEntity.name,
    },
    lastReviewed: modifiedIso,
    publisher: {
      '@type': 'Organization',
      '@id': 'https://physio-plus.co.il/#organization',
      name: 'פיזיותרפיה.פלוס',
      url: 'https://physio-plus.co.il',
      logo: {
        '@type': 'ImageObject',
        url: 'https://physio-plus.co.il/images/logo/clinic-logo.png',
      },
    },
    articleSection: post.category,
    keywords: post.keywords?.join(', ') || '',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.geo-headline', '.geo-excerpt', '.geo-answer'],
    },
    ...(medicalTopic
      ? {
          about: {
            '@type': medicalTopic.schemaType || 'MedicalCondition',
            name: medicalTopic.he,
            alternateName: medicalTopic.en,
          },
        }
      : {}),
    ...(citations.length > 0
      ? {
          citation: citations.map((item) => ({
            '@type': 'ScholarlyArticle',
            headline: item.title,
            name: item.title,
            url: item.url,
            ...(item.authors ? { author: { '@type': 'Person', name: item.authors } } : {}),
            ...(item.year && /^\d{4}$/.test(item.year) ? { copyrightYear: Number(item.year) } : {}),
            ...(item.journal
              ? { isPartOf: { '@type': 'Periodical', name: item.journal } }
              : {}),
            identifier: {
              '@type': 'PropertyValue',
              propertyID: 'doi',
              value: item.doi,
            },
          })),
        }
      : {}),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <article style={{ background: PAPER }}>
        <BoldSection surface="ink" className="pt-24! sm:pt-28!">
          <div className="max-w-4xl mx-auto">
            <BoldBreadcrumbs
              items={[
                { label: 'דף בית', href: '/' },
                { label: 'בלוג', href: '/blog' },
                { label: displayTitle, href: `/blog/${post.slug}` },
              ]}
            />
            <div className="mb-4 inline-block px-2.5 py-0.5 text-sm font-extrabold" style={{ background: YELLOW, color: INK }}>
              {post.category}
            </div>
            <h1
              className="geo-headline m-0!"
              style={{ color: PAPER, fontSize: 'clamp(1.9rem, 6vw, 3.1rem)', lineHeight: 1.15, fontWeight: 800, letterSpacing: 0 }}
            >
              {displayTitle}
            </h1>
            <p className="mt-4! mb-0!" style={{ color: SURFACES.ink.sub, fontSize: '1rem', lineHeight: 1.6 }}>
              {post.date} · אנדריי מייזלס, פיזיותרפיסט (M.Sc)
            </p>
          </div>
        </BoldSection>

        <section className="py-12 sm:py-16" style={{ background: PAPER }}>
          <div className="container mx-auto px-5">
            <div className="max-w-4xl mx-auto">
              {post.image && (
                <div className="relative mb-10">
                  <div className="absolute inset-0 translate-x-[-10px] translate-y-[10px]" style={{ background: YELLOW }} aria-hidden="true" />
                  <div className="relative h-64 w-full overflow-hidden border-2 sm:h-80 md:h-96" style={{ borderColor: INK }}>
                    <Image
                      src={post.image}
                      alt={`תמונה המלווה את המאמר "${displayTitle}" - מאמר על פיזיותרפיה מאת אנדריי מייזלס`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 896px"
                      priority
                      quality={90}
                    />
                  </div>
                </div>
              )}
              <div className="mb-8 border-b-2 pb-6" style={{ borderColor: INK }}>
                <p className="geo-excerpt m-0! mb-6! border-r-4 pr-4" style={{ color: INK, borderColor: BLUE, fontSize: '1.2rem', lineHeight: 1.75, fontWeight: 600 }}>
                  {post.excerpt}
                </p>
                <SocialSharing
                  title={displayTitle}
                  description={post.seoDescription?.trim() || post.excerpt}
                  image={post.image}
                  variant="horizontal"
                  className="flex-wrap"
                />
              </div>
              <div
                className="prose prose-lg max-w-none prose-headings:mt-8 prose-headings:mb-4 prose-p:leading-relaxed prose-ul:space-y-2"
                style={{ color: INK }}
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }}
              />

              <ArticleAuthor />

              <div className="mt-12 border-2 bg-white p-6 shadow-[6px_6px_0_#14161F]" style={{ borderColor: INK }}>
                <h2 className="m-0! mb-3!" style={{ color: INK, fontSize: '1.5rem', lineHeight: 1.3, fontWeight: 800, letterSpacing: 0 }}>
                  שירותים רלוונטיים
                </h2>
                <p className="m-0! mb-5!" style={{ color: SURFACES.paper.sub, fontSize: '1rem', lineHeight: 1.7 }}>
                  למדתם על הנושא? נשמח לעזור עם טיפול מקצועי. ראו את{' '}
                  <Link href="/services" className="font-bold underline underline-offset-4" style={{ color: '#1a6ea5' }}>
                    השירותים שלנו
                  </Link>{' '}
                  או{' '}
                  <Link href="/faq" className="font-bold underline underline-offset-4" style={{ color: '#1a6ea5' }}>
                    שאלות נפוצות
                  </Link>
                  .
                </p>
                <HomeBacklink seed={post.slug} />
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 border-2 px-5 py-2.5 font-extrabold"
                    style={{ borderColor: INK, color: INK }}
                  >
                    כל השירותים
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border-2 px-5 py-2.5 font-extrabold shadow-[4px_4px_0_#14161F]"
                    style={{ borderColor: INK, background: YELLOW, color: INK }}
                    aria-label="קבעו תור - עמוד יצירת קשר"
                  >
                    קבעו תור
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 border-t-2 pt-6" style={{ borderColor: INK }}>
                <SocialSharing
                  title={displayTitle}
                  description={post.seoDescription?.trim() || post.excerpt}
                  image={post.image}
                  variant="horizontal"
                  className="flex-wrap"
                />
              </div>
            </div>
          </div>
        </section>

        <BoldSection surface="ink">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className={`${display.className} m-0! mb-3!`}
              style={{ color: PAPER, fontSize: 'clamp(2.6rem, 9vw, 4.5rem)', lineHeight: 0.92, fontWeight: 700, letterSpacing: 0 }}
            >
              רוצים שנבדוק את זה אצלכם?
            </h2>
            <p className="m-0! mb-7!" style={{ color: SURFACES.ink.sub, fontSize: '1.1rem', lineHeight: 1.7 }}>
              כתבו לנו מה כואב, ונחזור אליכם לתיאום אבחון בקליניקה באשדוד
            </p>
            <BoldCtaRow surface="ink" page="blog" section="blog_post_cta" center />
          </div>
        </BoldSection>

        {(() => {
          const relatedPosts = getRelatedPosts(post, 3)
          if (relatedPosts.length === 0) return null

          return (
            <BoldSection surface="paper">
              <div className="max-w-5xl mx-auto">
                <h2 className="m-0! mb-8!" style={{ color: INK, fontSize: 'clamp(1.6rem, 5vw, 2.2rem)', lineHeight: 1.2, fontWeight: 800, letterSpacing: 0 }}>
                  מאמרים נוספים שעשויים לעניין אתכם
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost, i) => (
                    <Link
                      key={relatedPost.id}
                      href={`/blog/${relatedPost.slug}`}
                      className="flex flex-col border-2 bg-white shadow-[5px_5px_0_#14161F] transition-all hover:translate-x-[-3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_#14161F]"
                      style={{ borderColor: INK }}
                    >
                      <div className="h-2" style={{ background: i % 2 ? BLUE : YELLOW }} aria-hidden="true" />
                      <div className="p-5">
                        <div className="mb-2 text-xs font-bold" style={{ color: SURFACES.paper.sub }}>
                          {relatedPost.date}
                        </div>
                        <h3 className="m-0! mb-2!" style={{ color: INK, fontSize: '1.1rem', lineHeight: 1.4, fontWeight: 800, letterSpacing: 0 }}>
                          {getPostSeoTitle(relatedPost)}
                        </h3>
                        <p className="m-0! line-clamp-2" style={{ color: SURFACES.paper.sub, fontSize: '0.9rem', lineHeight: 1.6 }}>
                          {relatedPost.excerpt}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-10 text-center">
                  <Link href="/blog" className="inline-flex items-center gap-2 font-extrabold underline underline-offset-4 decoration-2" style={{ color: INK }}>
                    חזרה לכל המאמרים
                  </Link>
                </div>
              </div>
            </BoldSection>
          )
        })()}
      </article>
    </>
  )
}
