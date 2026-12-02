import { Metadata } from 'next'
import Link from 'next/link'
import LegalHero from '@/components/LegalHero'
import MeuhedetContactLink from '@/components/MeuhedetContactLink'
import { display } from '@/components/home/boldTheme'

export const metadata: Metadata = {
  title: 'הצהרת נגישות',
  description: 'הצהרת הנגישות של פיזיותרפיה.פלוס: מחויבות לנגישות האתר והקליניקה לפי WCAG 2.1 ברמה AA, ודרכי פנייה לתיאום התאמות נגישות באשדוד.',
  alternates: {
    canonical: 'https://physio-plus.co.il/accessibility',
  },
}

export default function AccessibilityPage() {
  return (
    <div style={{ background: '#F3EEE5' }}>
      <LegalHero title="הצהרת נגישות" subtitle="מחויבותנו לנגישות השירותים והאתר" href="/accessibility" />

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg max-w-none">
            <div className="border-2 bg-[#FFD23F] p-6 shadow-[5px_5px_0_#14161F] mb-8" style={{ borderColor: '#14161F' }}>
              <p className="text-lg font-semibold mb-2" style={{ color: '#14161F' }}>
                עדכון אחרון: {new Date().toLocaleDateString('he-IL')}
              </p>
              <p className="text-gray-700">
                קליניקת פיזיותרפיה.פלוס מחויבת לספק נגישות לכלל המטופלים והמבקרים באתר ובקליניקה.
              </p>
            </div>

            <h2 className={`${display.className} mb-4!`} style={{ color: '#14161F', fontSize: '2.4rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>נגישות האתר</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              אתר פיזיותרפיה.פלוס מופעל לפי תקן WCAG 2.1 ברמה AA. אנו עושים מאמצים מתמידים 
              להבטיח שכל דפי האתר והתוכן נגישים ונוחים לשימוש עבור כל המשתמשים, כולל אנשים 
              עם מוגבלויות.
            </p>

            <h2 className={`${display.className} mb-4! mt-10!`} style={{ color: '#14161F', fontSize: '2.4rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>מה עשינו כדי לשפר את הנגישות?</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>תמיכה מלאה בכיוון RTL (עברית)</li>
              <li>ניגודיות צבעים מתאימה לקריאה</li>
              <li>ניווט באמצעות מקלדת</li>
              <li>תגיות אלטרנטיביות לתמונות</li>
              <li>מבנה HTML סמנטי ונגיש</li>
              <li>גודל טקסט ניתן לשינוי</li>
              <li>תמיכה בקוראי מסך</li>
            </ul>

            <h2 className={`${display.className} mb-4! mt-10!`} style={{ color: '#14161F', fontSize: '2.4rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>נגישות הקליניקה</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              הקליניקה שלנו ממוקמת במרכז כלניות, אשדוד, ואנו שואפים להבטיח נגישות פיזית 
              לכל המטופלים. הקליניקה נגישה לכיסאות גלגלים וכוללת שירותים נגישים.
            </p>

            <h2 className={`${display.className} mb-4! mt-10!`} style={{ color: '#14161F', fontSize: '2.4rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>דיווח על בעיית נגישות</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              אם נתקלתם בבעיית נגישות באתר או בקליניקה, נשמח לשמוע מכם. אנא צרו איתנו קשר:
            </p>
            <div className="bg-white border-2 border-[#14161F] p-6 mb-6">
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5" style={{ color: '#1a6ea5' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  טלפון: <MeuhedetContactLink page="accessibility" type="phone" href="tel:+972-50-883-8982" section="legal" className="font-bold text-[#14161F] underline decoration-[#1E78B8] decoration-2 underline-offset-4 hover:opacity-80">050-883-8982</MeuhedetContactLink>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5" style={{ color: '#1a6ea5' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  דואר אלקטרוני: <Link href="/contact" className="font-bold text-[#14161F] underline decoration-[#1E78B8] decoration-2 underline-offset-4 hover:opacity-80">דרך טופס יצירת קשר</Link>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5" style={{ color: '#1a6ea5' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  כתובת: יקינטון 3, מרכז כלניות, אשדוד
                </li>
              </ul>
            </div>

            <h2 className={`${display.className} mb-4! mt-10!`} style={{ color: '#14161F', fontSize: '2.4rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>פנייה לממונה על הנגישות</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              אם לא טיפלנו בבקשתכם בצורה מספקת, תוכלו לפנות לממונה על הנגישות במשרד הכלכלה והתעשייה:
            </p>
            <div className="bg-white border-2 border-[#14161F] p-6">
              <p className="text-gray-700 mb-2">
                <strong>משרד הכלכלה והתעשייה - הממונה על נגישות</strong>
              </p>
              <p className="text-gray-700 mb-2">טלפון: 03-666-2600</p>
              <p className="text-gray-700 mb-2">פקס: 03-666-2633</p>
              <p className="text-gray-700">דוא&quot;ל: <a href="mailto:negishut@economy.gov.il" className="font-bold text-[#14161F] underline decoration-[#1E78B8] decoration-2 underline-offset-4 hover:opacity-80">negishut@economy.gov.il</a></p>
            </div>

            <h2 className={`${display.className} mb-4! mt-10!`} style={{ color: '#14161F', fontSize: '2.4rem', lineHeight: 1, fontWeight: 700, letterSpacing: 0 }}>הבטחת איכות</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              אנו ממשיכים לשפר את הנגישות של האתר והשירותים שלנו. האתר נבדק באופן קבוע 
              לבעיות נגישות, ואנו פועלים לתיקון כל בעיה שזוהתה.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

