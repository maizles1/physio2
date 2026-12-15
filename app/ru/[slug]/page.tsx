import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ForeignServicePage from '@/components/ForeignServicePage'
import { languageAlternates } from '@/config/page-languages'
import { getRuServicePage, ruServicePages } from '@/config/ru-pages.config'

export const dynamicParams = false

type RuServicePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return ruServicePages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: RuServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getRuServicePage(slug)
  if (!page) return {}

  const url = `https://physio-plus.co.il/ru/${page.slug}`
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
      locale: 'ru_RU',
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

export default async function RuServiceSlugPage({ params }: RuServicePageProps) {
  const { slug } = await params
  const page = getRuServicePage(slug)
  if (!page) notFound()
  return <ForeignServicePage page={page} lang="ru" />
}
