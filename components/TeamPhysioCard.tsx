import Image from 'next/image'
import Link from 'next/link'
import { TEAM_PHYSIO, isTeamPhysioConfigured, isPlaceholderValue } from '@/config/team.config'
import { display, INK, PAPER, BLUE } from '@/components/home/boldTheme'

/** Card for the team physiotherapist, used in "who treats you" sections. Hidden if not configured. */
export default function TeamPhysioCard() {
  if (!isTeamPhysioConfigured()) return null

  return (
    <div
      className="flex items-start gap-4 border-2 p-5 sm:p-6 shadow-[6px_6px_0_#FFD23F]"
      style={{ background: PAPER, borderColor: INK }}
    >
      {TEAM_PHYSIO.imageSrc && (
        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden border-2" style={{ borderColor: INK }}>
          <Image
            src={TEAM_PHYSIO.imageSrc}
            alt={`${TEAM_PHYSIO.name}, פיזיותרפיסטית מוסמכת`}
            fill
            className="object-cover object-top"
            sizes="80px"
            loading="lazy"
          />
        </div>
      )}
      <div>
        <h3
          className={`${display.className} m-0! mb-1!`}
          style={{ color: INK, fontSize: '2rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}
        >
          {TEAM_PHYSIO.name}
        </h3>
        <p className="m-0! mb-3!" style={{ color: '#1a6ea5', fontSize: '0.875rem', fontWeight: 700 }}>
          פיזיותרפיסטית מוסמכת (B.P.T)
          {!isPlaceholderValue(TEAM_PHYSIO.university) && ` · ${TEAM_PHYSIO.university}`}
        </p>
        <p className="m-0! mb-4!" style={{ color: '#3b3f4c', fontSize: '0.9rem', lineHeight: 1.7 }}>
          פיזיותרפיסטית בצוות הקליני של הקליניקה, מתמחה ב{TEAM_PHYSIO.specialties.join(', ')}, תחת
          המתודולוגיה הקלינית של אנדריי מייזלס.
        </p>
        <Link
          href="/about#team"
          className="inline-flex items-center gap-1 text-sm font-bold underline decoration-2 underline-offset-4 hover:opacity-80"
          style={{ color: INK, textDecorationColor: BLUE }}
        >
          עוד על הצוות
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>
    </div>
  )
}

/** "Andrey Maizels and <team physio>" for section subtitles. */
export function therapistNames(): string {
  return isTeamPhysioConfigured() ? `אנדריי מייזלס ו${TEAM_PHYSIO.name}` : 'אנדריי מייזלס'
}
