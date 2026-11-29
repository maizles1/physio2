import { BoldBreadcrumbs, BoldTitle, INK } from '@/components/home/boldTheme'

/** Dark hero for the legal pages (accessibility, privacy, terms) in the bold design. */
export default function LegalHero({ title, subtitle, href }: { title: string; subtitle: string; href: string }) {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16" style={{ background: INK }}>
      <div className="container mx-auto px-5 relative">
        <BoldBreadcrumbs items={[{ label: 'דף הבית', href: '/' }, { label: title, href }]} />
        <BoldTitle eyebrow="פיזיותרפיה.פלוס">{title}</BoldTitle>
        <p className="m-0! mt-4!" style={{ color: 'rgba(243,238,229,0.78)', fontSize: '1.125rem', lineHeight: 1.6 }}>
          {subtitle}
        </p>
      </div>
    </section>
  )
}
