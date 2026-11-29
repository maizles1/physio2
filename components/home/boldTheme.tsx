// Shared look for the homepage "bold" design: colours, display font and section heading.
// Note: globals.css styles h1-h6 and p without a layer, which beats Tailwind utilities,
// so sizes and colours on those elements are set inline.
import Link from 'next/link'
import { Karantina } from 'next/font/google'
import { ArrowLeft, MessageCircle, Phone, Plus } from 'lucide-react'
import MeuhedetContactLink from '@/components/MeuhedetContactLink'

export const display = Karantina({ subsets: ['hebrew'], weight: ['700'], display: 'swap' })

export const INK = '#14161F'
export const PAPER = '#F3EEE5'
export const YELLOW = '#FFD23F'
export const BLUE = '#1E78B8'

export const PAPER_GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")"

export type Surface = 'paper' | 'ink' | 'yellow'

export const SURFACES: Record<Surface, { bg: string; fg: string; sub: string; accent: string; rule: string }> = {
  paper: { bg: PAPER, fg: INK, sub: '#3b3f4c', accent: BLUE, rule: 'rgba(20,22,31,0.2)' },
  ink: { bg: INK, fg: PAPER, sub: 'rgba(243,238,229,0.78)', accent: YELLOW, rule: 'rgba(243,238,229,0.22)' },
  yellow: { bg: YELLOW, fg: INK, sub: '#2b2d36', accent: INK, rule: 'rgba(20,22,31,0.25)' },
}

/** Section wrapper with the paper grain on light surfaces. */
export function BoldSection({
  surface,
  id,
  children,
  className = '',
}: {
  surface: Surface
  id?: string
  children: React.ReactNode
  className?: string
}) {
  const s = SURFACES[surface]
  return (
    <section id={id} className={`relative overflow-hidden py-14 sm:py-20 ${className}`} style={{ background: s.bg }}>
      {surface !== 'ink' && (
        <div
          className="pointer-events-none absolute inset-0 hidden sm:block opacity-[0.16] mix-blend-multiply"
          style={{ backgroundImage: PAPER_GRAIN }}
          aria-hidden="true"
        />
      )}
      <div className="container mx-auto px-5 relative">{children}</div>
    </section>
  )
}

/** Numbered eyebrow + giant condensed heading. */
export function BoldHeading({
  surface,
  index,
  label,
  title,
  center = false,
}: {
  surface: Surface
  index: string
  label: string
  title: React.ReactNode
  center?: boolean
}) {
  const s = SURFACES[surface]
  return (
    <div className={`mb-8 sm:mb-10 ${center ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-3 mb-2 ${center ? 'justify-center' : ''}`}>
        <div className={`${display.className} text-2xl leading-none`} style={{ color: s.accent }}>
          {index}
        </div>
        <div className="h-[2px] w-8" style={{ background: s.fg }} />
        <div className="text-sm font-bold tracking-wide" style={{ color: s.fg }}>
          {label}
        </div>
      </div>
      <h2
        className={`${display.className} m-0!`}
        style={{ color: s.fg, fontSize: 'clamp(3.2rem, 11vw, 6rem)', lineHeight: 0.88, fontWeight: 700, letterSpacing: 0 }}
      >
        {title}
      </h2>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Shared pieces for inner pages in the same design                    */
/* ------------------------------------------------------------------ */

/**
 * WhatsApp + phone buttons. Real <a> links through MeuhedetContactLink, so the
 * GTM link-click conversions and whatsapp_click / click_to_call events keep working.
 */
export function BoldCtaRow({
  surface = 'ink',
  page,
  section,
  whatsappText = 'שלום, אשמח לתאם אבחון',
  center = false,
}: {
  surface?: Surface
  page: string
  section: string
  whatsappText?: string
  center?: boolean
}) {
  const s = SURFACES[surface]
  const shadow = surface === 'ink' ? 'shadow-[5px_5px_0_#FFD23F]' : 'shadow-[5px_5px_0_#14161F]'
  const border = surface === 'ink' ? 'border-[#F3EEE5]' : 'border-[#14161F]'
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${center ? 'sm:justify-center' : ''}`}>
      <MeuhedetContactLink
        page={page}
        type="whatsapp"
        href={`https://wa.me/972508838982?text=${encodeURIComponent(whatsappText)}`}
        section={section}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-between gap-4 whitespace-nowrap rounded-md bg-[#25D366] px-6 py-3.5 text-lg font-extrabold text-[#14161F] ${shadow} hover:translate-x-[-3px] hover:translate-y-[3px] transition-all`}
      >
        <span className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          כתבו לנו ב-WhatsApp
        </span>
        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
      </MeuhedetContactLink>
      <MeuhedetContactLink
        page={page}
        type="phone"
        href="tel:+972-50-883-8982"
        section={section}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border-2 ${border} px-6 py-3.5 text-lg font-bold hover:opacity-80 transition-opacity`}
      >
        <Phone className="h-5 w-5" style={{ color: s.fg }} aria-hidden="true" />
        <span style={{ color: s.fg }}>050-883-8982</span>
      </MeuhedetContactLink>
    </div>
  )
}

/** Question / answer list with native <details> (no JS). Pair with an FAQPage schema on the page. */
export function BoldFaqList({ surface = 'paper', faqs }: { surface?: Surface; faqs: { question: string; answer: string }[] }) {
  const s = SURFACES[surface]
  return (
    <div className="border-t-2" style={{ borderColor: s.fg }}>
      {faqs.map((f) => (
        <details key={f.question} className="group border-b-2" style={{ borderColor: s.fg }}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="m-0!" style={{ color: s.fg, fontSize: '1.125rem', lineHeight: 1.4, fontWeight: 700, letterSpacing: 0 }}>
              {f.question}
            </h3>
            <span
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center transition-transform group-open:rotate-45"
              style={{ background: s.fg }}
              aria-hidden="true"
            >
              <Plus className="h-5 w-5" style={{ color: surface === 'ink' ? INK : YELLOW }} />
            </span>
          </summary>
          <p className="m-0! pb-5!" style={{ color: s.sub, fontSize: '1rem', lineHeight: 1.75 }}>
            {f.answer}
          </p>
        </details>
      ))}
    </div>
  )
}

/** Breadcrumb trail for dark heroes, with the BreadcrumbList schema. */
export function BoldBreadcrumbs({ items, surface = 'ink' }: { items: { label: string; href: string }[]; surface?: Surface }) {
  const s = SURFACES[surface]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: `https://physio-plus.co.il${item.href === '/' ? '' : item.href}`,
    })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="ניווט דרך" className="mb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm list-none m-0! p-0!">
          {items.map((item, i) => (
            <li key={item.href} className="m-0! flex items-center gap-1.5">
              {i > 0 && (
                <span aria-hidden="true" style={{ color: s.accent }}>
                  ‹
                </span>
              )}
              {i === items.length - 1 ? (
                <span aria-current="page" style={{ color: s.fg }} className="font-bold">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:underline" style={{ color: s.sub }}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}

/** Big page title in the display font, used as the page's <h1>. The small eyebrow line sits above it, outside the <h1>. */
export function BoldTitle({ surface = 'ink', eyebrow, children }: { surface?: Surface; eyebrow?: string; children: React.ReactNode }) {
  const s = SURFACES[surface]
  return (
    <>
      {eyebrow && (
        <div className="flex items-center gap-2.5 mb-3">
          <span className="h-[3px] w-8" style={{ background: s.accent }} aria-hidden="true" />
          <span className="font-bold tracking-wide" style={{ color: s.fg, fontSize: '0.95rem', lineHeight: 1.3 }}>
            {eyebrow}
          </span>
        </div>
      )}
      <h1
        className={`${display.className} m-0!`}
        style={{ color: s.fg, fontSize: 'clamp(3.2rem, 11vw, 6.5rem)', lineHeight: 0.9, fontWeight: 700, letterSpacing: 0 }}
      >
        {children}
      </h1>
    </>
  )
}
