import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ForeignServicePage from '@/components/ForeignServicePage'
import { languageAlternates } from '@/config/page-languages'
import { getEnServicePage, enServicePages } from '@/config/en-pages.config'

export const dynamicParams = false

type EnServicePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return enServicePages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: EnServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getEnServicePage(slug)
  if (!page) return {}

  const url = `https://physio-plus.co.il/en/${page.slug}`
  const image = `https://physio-plus.co.il${page.image.src}`

  return {
    title: { absolute: page.pageTitle },
    description: page.pageDescription,
    alternates: {
      canonical: url,
      languages: languageAlternates(page.hePath),
    },
    openGraph: {
      title: page.pageTitle,
      description: page.pageDescription,
      url,
      type: 'website',
      locale: 'en_US',
      siteName: 'Physiotherapy.Plus',
      images: [{ url: image, width: page.image.width, height: page.image.height, alt: page.image.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.pageTitle,
      description: page.pageDescription,
      images: [image],
    },
    other: { 'geo.region': 'IL', 'geo.placename': 'Ashdod' },
  }
}

export default async function EnServiceSlugPage({ params }: EnServicePageProps) {
  const { slug } = await params
  const page = getEnServicePage(slug)
  if (!page) notFound()
  return <ForeignServicePage page={page} lang="en" />
}
