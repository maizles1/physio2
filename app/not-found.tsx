import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { display, INK, PAPER, YELLOW, BoldCtaRow } from '@/components/home/boldTheme'

export const metadata: Metadata = {
  title: 'דף לא נמצא - 404',
  description: 'הדף שביקשת לא נמצא. חזור לדף הבית או עיין בתפריט הניווט.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://physio-plus.co.il/404',
  },
}

const LINKS = [
  { href: '/services', label: 'שירותים' },
  { href: '/about', label: 'אודות' },
  { href: '/blog', label: 'בלוג' },
  { href: '/contact', label: 'קבע טיפול עכשיו' },
]

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 min-h-[70vh] flex items-center" style={{ background: INK }}>
      <div className="container mx-auto px-5 relative max-w-3xl">
        <div
          className={`${display.className} leading-none select-none`}
          style={{ color: YELLOW, fontSize: 'clamp(7rem, 30vw, 14rem)' }}
          aria-hidden="true"
        >
          404
        </div>
        <h1
          className={`${display.className} m-0! mb-4!`}
          style={{ color: PAPER, fontSize: 'clamp(3rem, 10vw, 5.5rem)', lineHeight: 0.9, fontWeight: 700, letterSpacing: 0 }}
        >
          הדף לא נמצא
        </h1>
        <p className="m-0! mb-8!" style={{ color: 'rgba(243,238,229,0.78)', fontSize: '1.125rem', lineHeight: 1.7 }}>
          נראה שהדף שביקשת לא קיים או הועבר למיקום אחר.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-3 rounded-md px-6 py-3.5 text-lg font-extrabold shadow-[5px_5px_0_#F3EEE5] hover:translate-x-[-3px] hover:translate-y-[3px] transition-all"
          style={{ background: YELLOW, color: INK }}
        >
          חזור לדף הבית
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </Link>

        <p className="m-0! mt-10! mb-4!" style={{ color: PAPER, fontSize: '1rem', fontWeight: 700 }}>
          או נסה אחד מהקישורים הבאים:
        </p>
        <ul className="flex flex-wrap gap-3 list-none m-0! p-0! mb-10">
          {LINKS.map((l) => (
            <li key={l.href} className="m-0!">
              <Link
                href={l.href}
                className="inline-block border-2 px-4 py-2 font-bold hover:bg-[#F3EEE5] hover:text-[#14161F] transition-colors"
                style={{ borderColor: PAPER, color: PAPER }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <BoldCtaRow page="404" section="not_found" />
      </div>
    </section>
  )
}
