import type { Metadata } from 'next'
import ForeignLanding, { type ForeignLandingContent } from '@/components/ForeignLanding'

const content: ForeignLandingContent = {
  lang: 'en',
  path: '/en',
  pageTitle: 'Private Physiotherapist in Ashdod | Physiotherapy.Plus',
  pageDescription:
    'Private physiotherapy clinic in Ashdod. Andrey Meizels, M.Sc. physiotherapist, ex-Israel national judo team physio. Private insurance refunds available.',
  eyebrow: 'Physiotherapy.Plus · Kalaniyot Center, Ashdod',
  h1: 'Private Physiotherapist in Ashdod',
  lead:
    'A private physiotherapy clinic in Ashdod led by Andrey Meizels, M.Sc. Each session starts with a careful assessment and builds into a clear, active rehabilitation plan that you can follow at home.',
  whatsappText: 'Hello, I would like to book a physiotherapy assessment',
  ctaWhatsapp: 'Message us on WhatsApp',
  imageAlt: 'Andrey Meizels, physiotherapist at Physiotherapy.Plus in Ashdod',
  about: {
    label: 'About the clinic',
    title: 'Experienced, evidence-based care',
    paragraphs: [
      'Physiotherapy.Plus is a private clinic at Yakinton 3, in the Kalaniyot Center in Ashdod. The clinic is run by Andrey Meizels, a physiotherapist with a Master of Science (M.Sc.) in physiotherapy from Ariel University.',
      'Andrey previously worked as a physiotherapist for the Israel national judo team and for the Sayeret Haruv elite unit. He brings that experience to everyday patients: people with back or neck pain, office workers, runners and people recovering from surgery.',
      'Treatment follows current clinical guidelines. We explain what is likely causing your symptoms, agree on goals you can measure, and progress your exercises step by step.',
    ],
    facts: [
      'M.Sc. in physiotherapy, Ariel University',
      'Former physiotherapist, Israel national judo team',
      'Physiotherapist, Sayeret Haruv elite unit',
      'Private clinic in the Kalaniyot Center, Ashdod',
    ],
  },
  services: {
    label: 'What we treat',
    title: 'Conditions we treat',
    items: [
      { title: 'Back and neck pain', text: 'Assessment and graded exercise for low back pain, neck pain and sciatica-type symptoms.', href: '/en/back-pain' },
      { title: 'Shoulder pain', text: 'Rotator cuff problems, frozen shoulder and pain when lifting the arm.', href: '/en/shoulder-pain' },
      { title: 'Knee pain', text: 'Knee osteoarthritis, patellofemoral pain, ligament and meniscus injuries.', href: '/en/knee-pain' },
      { title: 'Sports injuries', text: 'Muscle strains, ankle sprains and a planned return to training and competition.' },
      { title: 'Rehabilitation after surgery', text: 'Structured rehab after knee, shoulder, hip and spine operations, including joint replacement.', href: '/en/post-surgery' },
      { title: 'Vertigo and dizziness', text: 'Vestibular assessment and treatment, including repositioning manoeuvres for BPPV.', href: '/en/vertigo' },
      { title: 'Jaw pain (TMJ)', text: 'Treatment for jaw pain, clicking and limited mouth opening.' },
      { title: 'Home visits', text: 'Physiotherapy at home in Ashdod for people who cannot easily reach the clinic.', href: '/en/home-visits' },
    ],
  },
  payment: {
    label: 'Payment and insurance',
    title: 'Private clinic, with refund options',
    items: [
      { title: 'Private insurance', text: 'Many private health insurance policies refund part of the cost of private physiotherapy. Check the terms of your own policy.' },
      { title: 'Meuhedet members', text: 'The clinic is a Meuhedet provider for sports injuries. Contact us and we will explain the process.' },
      { title: 'Ministry of Defense', text: 'The clinic is a recognised provider for people eligible through the Ministry of Defense rehabilitation department.' },
    ],
  },
  approach: {
    label: 'How we work',
    title: 'What to expect',
    paragraphs: [
      'Your first visit includes a detailed history and physical examination. We then explain the findings in plain language and agree on a plan.',
      'Most plans combine hands-on techniques for short-term pain relief with an exercise programme that gradually increases what your body can tolerate. Recovery time depends on the condition and on how consistently the exercises are done, so we review progress regularly and adjust the plan.',
      'If your symptoms suggest a problem that needs a doctor or imaging, we will tell you and refer you.',
    ],
  },
  faq: {
    label: 'Questions',
    title: 'Frequently asked questions',
    items: [
      {
        question: 'Do I need a referral to see a private physiotherapist?',
        answer: 'No. You can book a private assessment directly. Some insurance policies ask for a doctor’s referral before they refund the cost, so check your policy if you plan to claim.',
      },
      {
        question: 'Can I get a refund from my insurance?',
        answer: 'Many private insurance policies refund part of the cost of private physiotherapy sessions. The amount depends on your policy. We provide receipts for your claim.',
      },
      {
        question: 'Is the treatment in English?',
        answer: 'Andrey treats in Hebrew and Russian. If you need English, write to us on WhatsApp before your visit and we will discuss how to make the session work for you.',
      },
      {
        question: 'Where is the clinic?',
        answer: 'Yakinton 3, Kalaniyot Center, Ashdod. Opening hours are Sunday to Thursday 08:00–20:00 and Friday 08:00–14:00.',
      },
    ],
  },
  visit: {
    label: 'Visit us',
    title: 'Book an assessment',
    address: 'Yakinton 3, Kalaniyot Center, Ashdod',
    hours: 'Sun–Thu 08:00–20:00 · Fri 08:00–14:00 · Saturday closed',
    mapLabel: 'Open in Google Maps',
    note: 'Send us a WhatsApp message or call, and we will find a time that suits you.',
  },
  hebrewLink: 'Hebrew site: פיזיותרפיה פרטית באשדוד',
}

export const metadata: Metadata = {
  title: { absolute: content.pageTitle },
  description: content.pageDescription,
  alternates: {
    canonical: 'https://physio-plus.co.il/en',
    languages: {
      he: 'https://physio-plus.co.il',
      ru: 'https://physio-plus.co.il/ru',
      en: 'https://physio-plus.co.il/en',
      'x-default': 'https://physio-plus.co.il',
    },
  },
  openGraph: {
    title: content.pageTitle,
    description: content.pageDescription,
    url: 'https://physio-plus.co.il/en',
    type: 'website',
    locale: 'en_US',
    siteName: 'Physiotherapy.Plus',
    images: [
      {
        url: 'https://physio-plus.co.il/images/andrey-meizels.JPG',
        width: 1024,
        height: 825,
        alt: content.imageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: content.pageTitle,
    description: content.pageDescription,
  },
}

export default function EnglishPage() {
  return <ForeignLanding c={content} />
}
