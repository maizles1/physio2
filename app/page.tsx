import { Metadata } from 'next'
import HomePage from '@/components/home/HomePage'

export const metadata: Metadata = {
  title: 'פיזיותרפיה פרטית באשדוד | פיזיותרפיסט פרטי - פיזיותרפיה.פלוס',
  description: 'מכון פיזיותרפיה פרטי באשדוד בהובלת אנדריי מייזלס (M.Sc), לשעבר פיזיותרפיסט נבחרת הג\'ודו. אבחון מבוסס ראיות, החזרים מביטוחים פרטיים, מאוחדת ומשרד הביטחון.',
  keywords: [
    'פיזיותרפיה פרטית באשדוד',
    'פיזיותרפיסט פרטי באשדוד',
    'פיזיותרפיסט מומלץ באשדוד',
    'מכון פיזיותרפיה פרטי באשדוד',
    'אנדריי מייזלס',
  ],
  openGraph: {
    title: 'פיזיותרפיה פרטית באשדוד | פיזיותרפיסט פרטי - פיזיותרפיה.פלוס',
    description: 'מכון פיזיותרפיה פרטי באשדוד בניהולו של אנדריי מייזלס (M.Sc), לשעבר פיזיותרפיסט נבחרת ישראל בג\'ודו. החזרים מביטוחים פרטיים והסדר למאוחדת ולמשרד הביטחון.',
    url: 'https://physio-plus.co.il',
    images: [
      {
        url: 'https://physio-plus.co.il/images/og/home-og.jpg',
        width: 1200,
        height: 630,
        alt: 'אנדריי מייזלס, פיזיותרפיסט (M.Sc), בודק ברך של מטופל - פיזיותרפיה.פלוס, מכון פיזיותרפיה פרטי באשדוד',
      },
    ],
  },
  alternates: {
    canonical: 'https://physio-plus.co.il',
    languages: {
      he: 'https://physio-plus.co.il',
      ru: 'https://physio-plus.co.il/ru',
      en: 'https://physio-plus.co.il/en',
      'x-default': 'https://physio-plus.co.il',
    },
  },
  other: {
    'geo.region': 'IL',
    'geo.placename': 'אשדוד',
    'geo.position': '31.783106159195388;34.65489203389065',
    'ICBM': '31.783106159195388, 34.65489203389065',
  },
}

export default function Home() {
  return <HomePage />
}
