/**
 * English service pages (/en/<slug>). Same structure and clinical content as the
 * Russian pages in ru-pages.config.ts, each paired with its Hebrew page (`hePath`).
 * No promises of cure, no new claims.
 */
import type { ForeignServicePageData } from '@/config/ru-pages.config'

const CLINIC_PRICE =
  'A clinic session costs from ₪350. Many private insurance policies refund part of the cost; the amount depends on your policy. We provide receipts for your claim.'

export const enServicePages: ForeignServicePageData[] = [
  {
    slug: 'vertigo',
    hePath: '/vertigo-ashdod',
    navTitle: 'Vertigo and dizziness',
    cardText: 'BPPV and positional vertigo: assessment and a repositioning manoeuvre in one visit.',
    pageTitle: 'Vertigo Treatment in Ashdod | Physiotherapy.Plus',
    pageDescription:
      'Does the room spin when you turn over in bed? Treatment of positional vertigo (BPPV) in Ashdod. During an episode we aim to see you the same or next day.',
    h1: 'Vertigo and dizziness treatment in Ashdod',
    lead:
      'Dizziness is often caused by a mechanical problem in the inner ear that can be identified with a simple examination and treated in the clinic, without medication. Assessment and treatment happen in the same visit. No referral needed.',
    whatsappText: 'Hello, I have dizziness and would like to book an appointment',
    image: {
      src: '/images/services/vestibular/service-image.png',
      width: 1600,
      height: 873,
      alt: 'Vestibular assessment and vertigo treatment at Physiotherapy.Plus in Ashdod',
    },
    symptoms: {
      title: 'Does this sound familiar?',
      items: [
        'The room spins when you turn from side to side in bed',
        'Strong dizziness when you get up in the morning or lie down',
        'Spinning when you look up at a high shelf or bend down to tie a shoe',
        'Each episode is short, usually under a minute, but keeps coming back',
        'Nausea, and sometimes unsteadiness when walking, even between episodes',
      ],
    },
    about: {
      title: 'Why the room spins',
      paragraphs: [
        'The most common cause of spinning dizziness from the inner ear is benign paroxysmal positional vertigo (BPPV). Tiny calcium crystals move out of place and into one of the semicircular canals that sense balance.',
        'Every head movement shifts the crystals, and the brain receives a false signal of rotation. That is why the episode is short and comes on when you change position.',
        'BPPV is diagnosed with a positional test called the Dix-Hallpike. We watch your eye movements through Frenzel goggles: the direction of the nystagmus shows which canal is involved. We then perform a repositioning manoeuvre (such as the Epley manoeuvre) that moves the crystals back into place.',
      ],
    },
    includes: [
      'A short conversation and positional tests',
      'Eye movement observation through Frenzel goggles',
      'A repositioning manoeuvre matched to the affected canal, in the same visit',
      'A follow-up check a few days later',
      'Balance exercises for home if some unsteadiness remains',
    ],
    approach: [
      'With BPPV, one to three sessions are usually enough. When dizziness has another cause, for example after inflammation of the vestibular nerve, rehabilitation takes longer and relies on regular exercise at home.',
      'During the tests and the manoeuvre the dizziness comes on briefly, usually for less than a minute. We explain each step beforehand and go at your pace.',
    ],
    redFlags: {
      title: 'When to see a doctor urgently',
      text: 'These signs need the emergency room or an ambulance (101), not physiotherapy:',
      items: [
        'Weakness or numbness in an arm, leg or the face',
        'Difficulty speaking or swallowing',
        'Double vision',
        'Sudden hearing loss',
        'A severe headache unlike any you have had before',
        'Continuous dizziness lasting hours that does not settle even when you keep still',
      ],
    },
    price: CLINIC_PRICE,
    faq: [
      {
        question: 'How many sessions does vertigo treatment take?',
        answer:
          'With BPPV, one to three sessions are usually enough. If the cause is different, rehabilitation takes longer. After the first assessment we will tell you what to expect.',
      },
      {
        question: 'Do I need a referral or tests before the visit?',
        answer:
          'No referral is needed for private treatment. If you have already seen your family doctor or an ENT specialist, or have a hearing test or imaging, bring the documents with you.',
      },
      {
        question: 'Can I do the Epley manoeuvre myself at home?',
        answer:
          'You can, but only once you know which ear and which canal is involved. A manoeuvre to the wrong side or for the wrong canal will not help, and sometimes moves the crystals into another canal. That is why we assess first and, if needed, teach you an exercise that fits your case.',
      },
      {
        question: 'Can vertigo come back?',
        answer:
          'Yes. In some people BPPV returns after months or years. If it does, it can be recognised quickly and treated the same way.',
      },
      {
        question: 'How do I get to the clinic if I am dizzy?',
        answer:
          'It is better not to drive during an episode; ask someone to take you. The clinic is at Yakinton 3, Kalaniyot Center, Ashdod, with parking nearby.',
      },
    ],
  },
  {
    slug: 'back-pain',
    hePath: '/services/back-pain-ashdod',
    navTitle: 'Back pain',
    cardText: 'Low back pain, disc herniation, sciatica and acute back spasm: assessment and active rehab.',
    pageTitle: 'Back Pain Treatment in Ashdod | Physiotherapy.Plus',
    pageDescription:
      'Private physiotherapy for back pain in Ashdod: low back pain, disc herniation, sciatica and acute back spasm. Assessment and an active rehabilitation plan.',
    h1: 'Back pain treatment in Ashdod: low back, disc and sciatica',
    lead:
      'Back pain, especially low back pain, is the most common reason people see a physiotherapist. In most cases it is not dangerous and improves with graded movement rather than bed rest. We find out where the pain is coming from, rule out warning signs and build a plan that gets you back to normal life.',
    whatsappText: 'Hello, I would like to book an appointment for back pain',
    image: {
      src: '/images/services/back-pain/service-image.jpg',
      width: 1067,
      height: 1600,
      alt: 'Physiotherapy for back pain at Physiotherapy.Plus in Ashdod',
    },
    symptoms: {
      title: 'What people come in with',
      items: [
        'Acute low back pain ("locked back") after lifting or a sudden movement',
        'A herniated or bulging disc, with or without pain down the leg',
        'Sciatica: pain, numbness or tingling down the leg',
        'Back pain that keeps returning or has lasted more than 6 weeks',
        'Upper back pain and stiffness after long periods of sitting or standing',
        'Pain linked to desk work, physical work or training',
      ],
    },
    about: {
      title: 'What you should know',
      paragraphs: [
        'A locked back after lifting, pain spreading to the buttock or leg, morning stiffness and pain that returns every few months each have a different mechanism and a different treatment plan. At the first visit we check movement, strength, sensation and reflexes, and find out which positions and movements ease the pain and which make it worse.',
        'The current evidence is clear: in most cases of back pain a CT or MRI is not needed, and findings such as a "disc bulge" are common in people without any pain. So decisions are based on the clinical examination.',
        'Treatment combines hands-on therapy for short-term relief, graded exercise for strength and movement control, and a return to normal activity as early as possible. You can start without a referral, without waiting for the pain to "go away on its own".',
      ],
    },
    includes: [
      'Clinical examination of the lumbar spine, pelvis and legs',
      'Screening for warning signs and referral to a doctor when needed',
      'Hands-on therapy and mobilisation for pain relief in the acute phase',
      'A graded exercise programme for strength, stability and movement control',
      'Advice on lifting, sitting and sleeping with less strain',
      'Dry needling as an add-on for pain relief, when appropriate',
    ],
    approach: [
      'Most cases of acute low back pain improve considerably within 2–6 weeks. The aim of treatment is to shorten that time and reduce the risk of recurrence. When pain spreads down the leg, the process is usually longer: 6–12 weeks of graded exercise.',
      'With long-standing pain, the work also includes reducing fear of movement and gradually building tolerance to load. In every case we set a functional goal and check it at each session.',
    ],
    redFlags: {
      title: 'When to see a doctor urgently',
      text: 'These signs need urgent medical assessment. If you have them, we will refer you straight away:',
      items: [
        'Progressive weakness in the leg',
        'Loss of bladder or bowel control',
        'Numbness in the groin area',
        'Night pain with a fever',
      ],
    },
    price: CLINIC_PRICE,
    faq: [
      {
        question: 'Do I need an MRI before physiotherapy for low back pain?',
        answer:
          'In most cases, no. Clinical guidelines recommend imaging only when there are warning signs or when surgery is being planned. Disc bulges and degenerative changes are also found in people without pain, so the clinical examination guides treatment. If you already have scans, bring them along.',
      },
      {
        question: 'I have a herniated disc. Will physiotherapy help, or do I need surgery?',
        answer:
          'Most disc herniations, even with pain down the leg, improve with conservative treatment over weeks to months. Surgery is mainly considered when there is progressive weakness, bladder or bowel problems, or pain that does not improve after a proper course of conservative care. We will examine you and tell you honestly what to expect.',
      },
      {
        question: 'When my back "locks", is rest or movement better?',
        answer:
          'Graded movement. Bed rest beyond a day or two slows recovery and weakens the muscles. Keep up light activity as far as the pain allows, avoid positions that clearly make it worse, and come in for an assessment to get exercises that suit you.',
      },
      {
        question: 'Do you offer dry needling?',
        answer:
          'Yes. Dry needling is used as an add-on, mainly when there is marked muscle tenderness. Research shows it can reduce pain in the short term, so we use it alongside active exercise rather than instead of it, and only with the patient’s consent.',
      },
    ],
  },
  {
    slug: 'knee-pain',
    hePath: '/services/knee-pain-ashdod',
    navTitle: 'Knee pain',
    cardText: 'Osteoarthritis, meniscus, pain around the kneecap and running injuries: a strengthening plan.',
    pageTitle: 'Knee Pain Treatment in Ashdod | Physiotherapy.Plus',
    pageDescription:
      'Physiotherapy for knee pain in Ashdod: osteoarthritis, meniscus, ligaments, kneecap pain and running injuries. Assessment and a strengthening programme.',
    h1: 'Knee pain treatment in Ashdod',
    lead:
      'Knee pain on the stairs, after running, when squatting or after sitting for a long time: the knee responds to the load placed on it and to the strength of the muscles around it. We identify the source of the pain and build a strengthening and load-management plan so you can walk, run and train again.',
    whatsappText: 'Hello, I would like to book an appointment for knee pain',
    image: {
      src: '/images/services/knee-pain/service-image.jpg',
      width: 1067,
      height: 1600,
      alt: 'Physiotherapy for knee pain at Physiotherapy.Plus in Ashdod',
    },
    symptoms: {
      title: 'What people come in with',
      items: [
        'Pain at the front of the knee on stairs, when squatting or after sitting',
        'Meniscus injury: an acute or degenerative tear',
        'Patellar tendinopathy or iliotibial band syndrome',
        'Knee osteoarthritis',
        'Running and sports injuries of the knee',
      ],
    },
    about: {
      title: 'What you should know',
      paragraphs: [
        'The most common reason people come in is pain around the kneecap, followed by meniscus injuries, tendinopathy, pain from osteoarthritis and ligament injuries. We examine not only the knee but also the hip, pelvis and foot: weakness in the thigh and buttock muscles often overloads the knee.',
        'Research shows that for many kinds of knee pain, including degenerative meniscus tears and osteoarthritis, a graded strengthening programme gives results comparable to arthroscopic surgery, without its risks.',
        'For osteoarthritis, international guidelines recommend exercise and patient education as core treatment, before other interventions. We do not tell runners to "stop running"; we manage volume and intensity, because complete rest weakens the tissues that need to get stronger.',
      ],
    },
    includes: [
      'Clinical examination of the knee, hip, pelvis and foot',
      'Differential diagnosis: kneecap, meniscus, tendon, ligament or cartilage',
      'A graded strengthening programme for the quadriceps, glutes and calf',
      'Load management for runners and athletes',
      'Functional training: stairs, squats, running and jumping',
    ],
    approach: [
      'Treatment combines a temporary reduction of the loads that aggravate the pain, gradual strengthening and work on walking, running and jumping. The programme includes exercises such as standing up from a chair and stepping up onto a step, as well as balance training.',
      'After knee surgery (cruciate ligament, meniscus, joint replacement), rehabilitation follows the surgeon’s protocol; see the page on rehabilitation after surgery.',
    ],
    redFlags: {
      title: 'When to see an orthopaedic doctor first',
      text: 'An orthopaedic assessment is needed before starting exercise if:',
      items: [
        'The knee is very swollen after an injury',
        'The knee is locked and will not straighten',
        'You cannot put weight on the leg after an injury',
      ],
    },
    price: CLINIC_PRICE,
    faq: [
      {
        question: 'Do I need surgery for a meniscus tear?',
        answer:
          'For a degenerative meniscus tear, structured exercise is usually recommended first: research shows results comparable to arthroscopy. Surgery is considered, for example, when the knee locks. After the assessment we will explain what fits your situation.',
      },
      {
        question: 'Does physiotherapy help knee osteoarthritis?',
        answer:
          'Exercise and patient education are the foundation of osteoarthritis treatment in international guidelines. The programme targets strength, function and tolerance to load. Results depend on the state of the joint and on how regularly the exercises are done.',
      },
      {
        question: 'Should I stop running if my knee hurts?',
        answer:
          'Usually not. We set a running volume and intensity your knee tolerates now and build it up gradually alongside strengthening.',
      },
      {
        question: 'Do I need a referral?',
        answer:
          'No, you can book a private appointment directly. If you have scans or an orthopaedic report, bring them along.',
      },
    ],
  },
  {
    slug: 'shoulder-pain',
    hePath: '/services/shoulder-pain-ashdod',
    navTitle: 'Shoulder pain',
    cardText: 'Rotator cuff, frozen shoulder and pain when lifting the arm.',
    pageTitle: 'Shoulder Pain Treatment in Ashdod | Physiotherapy.Plus',
    pageDescription:
      'Physiotherapy for shoulder pain in Ashdod: frozen shoulder, rotator cuff, tendinopathy and pain when lifting the arm. Assessment and a rehabilitation plan.',
    h1: 'Shoulder pain treatment in Ashdod',
    lead:
      'Shoulder pain when lifting the arm, sleeping on your side or putting on a shirt quickly limits everyday life. We identify which structure is involved — tendon, capsule, joint or shoulder blade — and build a rehabilitation plan for the stage you are at.',
    whatsappText: 'Hello, I would like to book an appointment for shoulder pain',
    image: {
      src: '/images/services/shoulder-pain/service-image.jpg',
      width: 1067,
      height: 1600,
      alt: 'Physiotherapy for shoulder pain at Physiotherapy.Plus in Ashdod',
    },
    symptoms: {
      title: 'What people come in with',
      items: [
        'Pain when lifting the arm, sleeping on your side or reaching behind your back',
        'Frozen shoulder: gradually increasing stiffness',
        'Rotator cuff injury or a partial tear',
        'Tendinopathy, bursitis or impingement',
      ],
    },
    about: {
      title: 'What you should know',
      paragraphs: [
        'The shoulder is the most mobile joint in the body, and its stability depends on muscles and tendons, above all the rotator cuff. Most shoulder pain is linked to overload of these tendons, to frozen shoulder (adhesive capsulitis), to instability or to restricted shoulder blade movement. A clinical examination tells these apart, and imaging is usually not needed to start.',
        'Treatment is based on graded exercise: a partial tendon tear, for example, responds well to gradual strengthening and in most cases does not need surgery. With frozen shoulder the work depends on the stage: in the painful stage the focus is on relief and gentle movement, in the stiff stage on restoring range.',
        'The programme starts with exercises your shoulder tolerates today, such as external rotation with a band or isometric exercises, and progresses according to how it responds. Mild, controlled pain during exercise is acceptable as long as it settles by the next day.',
      ],
    },
    includes: [
      'Clinical examination of the shoulder, shoulder blade and neck',
      'Differential diagnosis: tendon, capsule, joint or neck',
      'Hands-on therapy for relief and restoring range of movement',
      'A graded strengthening programme for the rotator cuff and shoulder blade muscles',
      'Advice on sleep, work and training without making things worse',
      'Dry needling as an add-on for pain relief, when appropriate',
    ],
    approach: [
      'Hands-on therapy helps ease pain, but it supports exercise rather than replacing it. Timelines depend on the diagnosis and stage, so we set measurable goals and review progress regularly.',
      'After shoulder surgery (tendon repair, stabilisation, joint replacement), rehabilitation follows the surgeon’s protocol; see the page on rehabilitation after surgery.',
    ],
    redFlags: {
      title: 'When it is not ordinary shoulder pain',
      text: 'Left shoulder pain together with any of these signs needs an ambulance (101) straight away:',
      items: ['Chest pressure or pain', 'Shortness of breath', 'Cold sweat'],
    },
    price: CLINIC_PRICE,
    faq: [
      {
        question: 'Do I need an MRI or ultrasound before shoulder treatment?',
        answer:
          'Usually not: a clinical examination distinguishes the main conditions, and treatment can start without imaging. If you already have scans, bring them along.',
      },
      {
        question: 'How long does frozen shoulder take to recover?',
        answer:
          'Frozen shoulder goes through stages and can last a long time. Treatment is matched to the stage: first pain relief and gentle movement, then restoring range. We review progress regularly and adjust the plan.',
      },
      {
        question: 'Does a partial rotator cuff tear need surgery?',
        answer:
          'In most cases a partial tear responds well to gradual strengthening and does not need surgery. If the examination shows you need a surgeon’s opinion, we will tell you.',
      },
    ],
  },
  {
    slug: 'post-surgery',
    hePath: '/services/post-surgery-ashdod',
    navTitle: 'Rehabilitation after surgery',
    cardText: 'Knee, shoulder, hip and spine, including joint replacement: rehab in stages.',
    pageTitle: 'Rehabilitation After Surgery in Ashdod | Physiotherapy.Plus',
    pageDescription:
      'Physiotherapy after orthopaedic surgery in Ashdod: knee, shoulder, hip, spine and joint replacement. Rehab in stages, following your surgeon’s guidance.',
    h1: 'Rehabilitation after surgery in Ashdod',
    lead:
      'After orthopaedic surgery it is important to progress by stages, not by a rigid timetable from the internet. We build a rehabilitation plan around the type of operation, your surgeon’s instructions and how you are on the day of treatment.',
    whatsappText: 'Hello, I would like to book rehabilitation after surgery',
    image: {
      src: '/images/services/post-surgery/service-image.jpg',
      width: 1600,
      height: 1067,
      alt: 'Rehabilitation after surgery at Physiotherapy.Plus in Ashdod',
    },
    symptoms: {
      title: 'Who it is for',
      items: [
        'After knee, shoulder or hip surgery',
        'After knee or hip replacement',
        'After spinal surgery',
        'After fracture fixation',
        'Returning to sport after a sports operation',
      ],
    },
    about: {
      title: 'What you should know',
      paragraphs: [
        'Rehabilitation after knee, shoulder, hip or spine surgery starts with understanding what is allowed at the current stage: range of movement, load, swelling, scar and pain. We do not skip stages to "catch up"; we set a pace that matches tissue healing.',
        'Treatment includes reducing swelling and restrictions, gradually restoring movement, controlled strengthening and a return to daily life. If you have a discharge letter or a protocol from your surgeon, we work to it and adapt it to how your body actually responds.',
        'If getting to the clinic is hard in the first weeks, ask about a home visit in Ashdod.',
      ],
    },
    includes: [
      'Coordination with your surgeon’s instructions and the post-operative stage',
      'Work on swelling, scar and restricted movement',
      'Strengthening and gradual loading',
      'A controlled return to walking, work or sport',
    ],
    approach: [
      'The pace of rehabilitation depends on the type of operation, possible complications and how you train between sessions. We set goals by stage, such as straightening the knee fully, climbing stairs or lifting the arm, and check them at each visit.',
    ],
    price: CLINIC_PRICE,
    faq: [
      {
        question: 'When should physiotherapy start after surgery?',
        answer:
          'According to your surgeon’s instructions and the type of operation. Some patients start in the first days, others after the stitches are removed or after a follow-up visit. If you have a discharge letter, bring it to the first session.',
      },
      {
        question: 'Can rehabilitation be done at home in Ashdod?',
        answer:
          'In the early stages, if getting to the clinic is hard, a home visit in Ashdod is an option. Later it is usually better to continue in the clinic, which has equipment for the strengthening and loading stages.',
      },
      {
        question: 'How long does rehabilitation after surgery take?',
        answer:
          'From weeks to months, depending on the type of operation and the final goal. Rehab for everyday walking differs from rehab for returning to sport. We do not set a "magic number" of sessions in advance without an assessment.',
      },
    ],
  },
  {
    slug: 'home-visits',
    hePath: '/services/home-visits-ashdod',
    navTitle: 'Home physiotherapy',
    cardText: 'Home visits in Ashdod after surgery, a hospital stay or a fall.',
    pageTitle: 'Home Physiotherapy in Ashdod | Physiotherapy.Plus',
    pageDescription:
      'A physiotherapist at your home in Ashdod: after surgery, joint replacement, a hospital stay or a fall, or when it is hard to leave home. Ashdod only.',
    h1: 'Home physiotherapy in Ashdod',
    lead:
      'Not everyone can get to the clinic: after surgery, because of limited mobility or in older age. We offer home visits in Ashdod with the same clinical approach: assessment, a personalised plan and exercise in the real setting of your home.',
    whatsappText: 'Hello, I would like to ask about home physiotherapy in Ashdod',
    image: {
      src: '/images/services/home-visits/service-image.png',
      width: 1600,
      height: 873,
      alt: 'Home physiotherapy in Ashdod, Physiotherapy.Plus',
    },
    symptoms: {
      title: 'Who it is for',
      items: [
        'The first weeks after orthopaedic surgery, especially after knee or hip replacement',
        'Older adults who have fallen or are afraid of falling',
        'After a long hospital stay, with loss of strength and stamina',
        'Neurological conditions, for example after a stroke, when leaving home is difficult',
        'Temporary difficulty getting to the clinic',
      ],
    },
    about: {
      title: 'What happens during a visit',
      paragraphs: [
        'We start with a conversation and read the discharge letter or surgeon’s instructions, if there are any. Then we check strength, range of movement, balance, and how you get up from the bed, a chair and the toilet, and how you walk around the home.',
        'Next we build an exercise programme that needs no special equipment, using a chair, a step or a band, and go through it together to make sure it is safe. Family members also receive guidance.',
        'An important part of the visit is home safety and fall prevention: rugs and obstacles on walking routes, night lighting, bed and chair height, grab rails in the shower and toilet, and fitting a walker or cane. Research shows that exercise combining balance and strength reduces falls in older adults living at home.',
      ],
    },
    includes: [
      'Assessment at the patient’s home in Ashdod',
      'Walking and transfer training in the home setting',
      'Support after surgery when getting to the clinic is hard',
      'Guidance for family members on safe exercise between visits',
      'A home safety check and fall-prevention advice',
      'Fitting and training with a walker, cane or crutches',
    ],
    approach: [
      'Home visits are available in Ashdod only, subject to availability. We agree a day and time in advance, within clinic hours. The number of visits depends on the goal: independence at home, moving on to the clinic, or short support after discharge.',
      'A home visit does not replace the emergency room or urgent medical care. If a fracture, infection or sudden deterioration is suspected, see a doctor first.',
    ],
    price:
      'A home visit is priced differently from a clinic session because of travel time. We will give you the exact price and insurance refund options when we arrange the visit, before the first appointment.',
    faq: [
      {
        question: 'Which areas do home visits cover?',
        answer:
          'Home visits are available in Ashdod only, subject to availability. When we arrange the visit we will check the address and find a time.',
      },
      {
        question: 'Is treatment at home or in the clinic better?',
        answer:
          'Home is better when mobility is limited or when you need to practise in your own surroundings. The clinic offers more options for strengthening and loading at a later stage. Sometimes treatment starts at home and continues in the clinic.',
      },
      {
        question: 'Does insurance cover a home visit?',
        answer:
          'It depends on your policy. Together we will check what can be claimed and what is paid privately. We will give you the exact price when we arrange the visit, before the first appointment.',
      },
    ],
  },
]

const bySlug = new Map(enServicePages.map((p) => [p.slug, p]))
const byHePath = new Map(enServicePages.map((p) => [p.hePath, p]))

export function getEnServicePage(slug: string): ForeignServicePageData | undefined {
  return bySlug.get(slug)
}

/** English URL for a Hebrew page, when one exists (for hreflang). */
export function enAlternateFor(hePath: string): string | undefined {
  const page = byHePath.get(hePath)
  return page ? `https://physio-plus.co.il/en/${page.slug}` : undefined
}
