import Image from 'next/image'
import Link from 'next/link'
import { authorEntity, clinicEntity } from '@/config/geo.config'
import { BLUE, INK, PAPER, SURFACES, YELLOW } from '@/components/home/boldTheme'

export default function ArticleAuthor() {
  return (
    <aside
      className="geo-author relative mt-12 border-2 p-6 shadow-[6px_6px_0_#14161F]"
      style={{ borderColor: INK, background: PAPER }}
      aria-label="על כותב המאמר"
    >
      <div
        className="absolute -top-3.5 right-5 px-2.5 py-0.5 text-xs font-extrabold tracking-wide"
        style={{ background: YELLOW, color: INK, border: `2px solid ${INK}` }}
      >
        נכתב ונסקר מקצועית
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden border-2" style={{ borderColor: INK }}>
          <Image
            src="/images/andrey-meizels.JPG"
            alt={`${authorEntity.name}, ${authorEntity.jobTitle}`}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>
        <div>
          <p className="m-0!" style={{ color: INK, fontSize: '1.15rem', fontWeight: 800, lineHeight: 1.3 }}>
            {authorEntity.name}
          </p>
          <p className="mt-1! mb-2!" style={{ color: BLUE, fontSize: '0.875rem', fontWeight: 700, lineHeight: 1.5 }}>
            {authorEntity.jobTitle} · {clinicEntity.clinician.credentials} · {clinicEntity.clinician.university.nameHe}
          </p>
          <p className="m-0! mb-3!" style={{ color: SURFACES.paper.sub, fontSize: '0.925rem', lineHeight: 1.7 }}>
            {authorEntity.description}
          </p>
          <Link href="/about" className="text-sm font-extrabold underline underline-offset-4 decoration-2" style={{ color: INK }}>
            קראו עוד על המטפל ←
          </Link>
        </div>
      </div>
    </aside>
  )
}
