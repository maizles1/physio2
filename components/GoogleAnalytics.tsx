/**
 * קומפוננטה ל-Google Analytics 4
 * כוללת event tracking אוטומטי
 */

'use client'

import { useEffect, Suspense, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { seoConfig } from '@/config/seo.config'

// רק אם יש Google Analytics ID
const GA_ID = seoConfig.googleAnalyticsId

// Map custom event names to Meta Pixel standard events so Ads Manager can
// optimize against them; anything not in this map falls back to trackCustom.
//
// NOTE: For health-vertical pixels Meta silently suppresses certain standard
// events (Contact, Lead, etc.) with a console warning ("restricted event...
// suppressed"). For those we send a trackCustom with the same intent name so
// Meta still receives the signal and we can build a Custom Audience around it.
const META_STANDARD_EVENT: Record<string, string> = {
  purchase: 'Purchase',
  view_item: 'ViewContent',
}

const META_CUSTOM_EVENT_NAME: Record<string, string> = {
  whatsapp_click: 'WhatsAppClick',
  click_to_call: 'PhoneCall',
  email_click: 'EmailClick',
  form_submit: 'FormSubmit',
}

function fireFbqEvent(action: string, params: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { fbq?: (...args: unknown[]) => void }
  if (!w.fbq) return
  const standard = META_STANDARD_EVENT[action]
  const customName = META_CUSTOM_EVENT_NAME[action] ?? action
  try {
    if (standard) {
      w.fbq('track', standard, params)
    } else {
      w.fbq('trackCustom', customName, params)
    }
  } catch {
    // ignore pixel errors
  }
}

/**
 * GTM loads after the first scroll/tap (see CookieConsent.tsx). Its WhatsApp
 * and phone conversions use link-click triggers, which miss a click that
 * happens before GTM has loaded, e.g. a visitor whose first action is tapping
 * the call button. In that case queue the same Google Ads conversion; the
 * Google tag sends it once GTM is up. When GTM is already running we do
 * nothing here, so its own link-click tag is the only one that counts.
 */
function queueClickConversionIfGtmNotReady(action: string) {
  if (typeof window === 'undefined' || !window.gtag) return
  const w = window as unknown as { google_tag_manager?: unknown }
  if (w.google_tag_manager) return
  const conversions = seoConfig.googleAdsClickConversions
  if (!conversions) return
  const sendTo =
    action === 'whatsapp_click' ? conversions.whatsapp : action === 'click_to_call' ? conversions.phone : null
  if (!sendTo) return
  try {
    window.gtag('event', 'conversion', { send_to: sendTo })
  } catch {
    // ignore analytics errors
  }
}

/**
 * Event tracking functions
 */
export const gtag = {
  // SPA route changes. Initial page_view should come from the GA4 Google Tag
  // inside GTM (All Pages). This only fires after the first render.
  pageview: (url: string) => {
    if (typeof window !== 'undefined' && window.gtag && GA_ID) {
      window.gtag('event', 'page_view', {
        // GTM's Google tag only forwards gtag() events that name their
        // destination, so address GA4 explicitly.
        send_to: GA_ID,
        page_path: url,
        page_location: window.location.href,
        page_title: document.title,
      })
    }
    // Meta Pixel PageView for client-side route changes only.
    if (typeof window !== 'undefined') {
      const w = window as unknown as { fbq?: (...args: unknown[]) => void }
      try {
        w.fbq?.('track', 'PageView')
      } catch {
        // ignore
      }
    }
  },

  // Track custom events
  event: (action: string, category: string, label?: string, value?: number, additionalParams?: Record<string, unknown>) => {
    queueClickConversionIfGtmNotReady(action)
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', action, {
        // Without send_to the event reaches GTM triggers (Ads conversions)
        // but never GA4. Ads conversions are unaffected by this.
        ...(GA_ID ? { send_to: GA_ID } : {}),
        event_category: category,
        event_label: label,
        value: value,
        ...additionalParams,
      })
    }
    fireFbqEvent(action, {
      category,
      label,
      value,
      ...additionalParams,
    })
  },

  // Track click to call
  clickToCall: (phoneNumber: string) => {
    gtag.event('click_to_call', 'engagement', phoneNumber)
  },

  // Track form submission
  formSubmit: (formName: string) => {
    gtag.event('form_submit', 'engagement', formName)
  },

  // Track button click
  buttonClick: (buttonName: string) => {
    gtag.event('button_click', 'engagement', buttonName)
  },

  // Track scroll depth
  scrollDepth: (depth: number) => {
    gtag.event('scroll_depth', 'engagement', `${depth}%`, depth)
  },

  // Track time on page
  timeOnPage: (seconds: number) => {
    gtag.event('time_on_page', 'engagement', `${seconds} seconds`, seconds)
  },

  // Track video play
  videoPlay: (videoTitle: string) => {
    gtag.event('video_play', 'media', videoTitle)
  },

  // Track external link click
  externalLink: (url: string) => {
    gtag.event('external_link', 'outbound', url)
  },

  // Track view item (service)
  viewItem: (itemName: string, itemId?: string) => {
    gtag.event('view_item', 'engagement', itemName, undefined)
    if (itemId) {
      gtag.event('view_item', 'engagement', itemName, undefined, {
        item_id: itemId,
        item_name: itemName,
      })
    }
  },

  // Track purchase/conversion (appointment booking)
  purchase: (value: number, transactionId: string, items?: Array<{ name: string; value: number }>) => {
    gtag.event('purchase', 'conversion', transactionId, value, {
      transaction_id: transactionId,
      value: value,
      currency: 'ILS',
      items: items,
    })
  },
}

// Extend Window interface
declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'js' | 'set' | 'consent',
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void
    fbq?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

/**
 * Deprecated: tag loading moved to components/CookieConsent.tsx (Consent Mode v2).
 * Kept as a no-op so accidental imports don't double-load gtag.js.
 */
export default function GoogleAnalytics() {
  return null
}

/**
 * Component למעקב אחר שינויי דף
 */
function PageTrackingInner() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  // Skip first render: initial page_view / Meta PageView come from GTM tags
  // (All Pages). This effect only covers client-side SPA navigations.
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (!GA_ID) return
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')
    gtag.pageview(url)
  }, [pathname, searchParams])
  
  return null
}

export function PageTrackingComponent() {
  return (
    <Suspense fallback={null}>
      <PageTrackingInner />
    </Suspense>
  )
}

/**
 * Hook למעקב אחר scroll depth
 */
export function useScrollTracking() {
  useEffect(() => {
    if (!GA_ID) return

    const trackScrollDepth = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = Math.round((scrollTop / docHeight) * 100)

      // Track at 25%, 50%, 75%, 100%
      const milestones = [25, 50, 75, 100]
      milestones.forEach((milestone) => {
        if (scrollPercent >= milestone && scrollPercent < milestone + 5) {
          gtag.scrollDepth(milestone)
        }
      })
    }

    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          trackScrollDepth()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
}

/**
 * Hook למעקב אחר זמן על הדף
 */
export function useTimeOnPageTracking() {
  useEffect(() => {
    if (!GA_ID) return

    const startTime = Date.now()

    const trackTimeOnPage = () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000)
      if (timeSpent > 30) {
        // Track only if spent more than 30 seconds
        gtag.timeOnPage(timeSpent)
      }
    }

    // Track when user leaves the page
    window.addEventListener('beforeunload', trackTimeOnPage)
    
    // Track every 60 seconds
    const interval = setInterval(() => {
      trackTimeOnPage()
    }, 60000)

    return () => {
      window.removeEventListener('beforeunload', trackTimeOnPage)
      clearInterval(interval)
      trackTimeOnPage()
    }
  }, [])
}










