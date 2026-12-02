import Link from 'next/link'

/**
 * One natural sentence linking back to the homepage, with a varied anchor text.
 * The variant is picked from `seed` (page slug), so each page keeps a stable sentence.
 */
const VARIANTS: { before: string; anchor: string; after: string }[] = [
  { before: 'מחפשים ', anchor: 'פיזיותרפיסט פרטי באשדוד', after: '? הטיפול ניתן בקליניקה במרכז כלניות, יקינטון 3, עם תור תוך 24–48 שעות.' },
  { before: 'הטיפול ניתן ב', anchor: 'קליניקת פיזיותרפיה פרטית באשדוד', after: ' שלנו במרכז כלניות, בניהולו הקליני של אנדריי מייזלס (M.Sc).' },
  { before: 'כל המידע על ', anchor: 'פיזיותרפיה.פלוס באשדוד', after: ': הצוות, הקופות והביטוחים שאנחנו עובדים איתם ודרכי ההגעה.' },
  { before: 'למה לבחור ', anchor: 'פיזיותרפיה פרטית באשדוד', after: '? זמינות, אבחון מעמיק ומדידות כוח בכל שלב בתהליך.' },
  { before: 'הצוות של ', anchor: 'מכון הפיזיותרפיה הפרטי באשדוד', after: ' עובד בשיטה אחת: אבחון, מדידה ותוכנית תרגול מדורגת.' },
]

function pick(seed: string) {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  return VARIANTS[h % VARIANTS.length]
}

export default function HomeBacklink({ seed, color = '#3b3f4c', linkColor = '#14161F' }: { seed: string; color?: string; linkColor?: string }) {
  const v = pick(seed)
  return (
    <p className="m-0! mb-5!" style={{ color, fontSize: '1.08rem', lineHeight: 1.8 }}>
      {v.before}
      <Link href="/" className="font-bold underline decoration-2 underline-offset-4" style={{ color: linkColor, textDecorationColor: '#1E78B8' }}>
        {v.anchor}
      </Link>
      {v.after.split(/(\d+–\d+)/).map((part, i) =>
        /^\d+–\d+$/.test(part) ? (
          <span key={i} dir="ltr" className="inline-block">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </p>
  )
}
