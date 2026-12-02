import type { Metadata } from 'next'

// The offline fallback page is for the service worker only; keep it out of search results.
export const metadata: Metadata = {
  title: 'אין חיבור לאינטרנט',
  robots: { index: false, follow: false },
}

export default function OfflineLayout({ children }: { children: React.ReactNode }) {
  return children
}
