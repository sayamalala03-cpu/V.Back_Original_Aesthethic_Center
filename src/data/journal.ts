import type { ImageId } from './images'

/**
 * THE journal manifest. Pages never hard-code articles; they read this file.
 *
 * MEDICAL RESPONSIBILITY
 * - Every article below is an EDITORIAL DRAFT written for a fictional portfolio clinic.
 * - Status 'pending_review': drafted, not yet reviewed by a qualified medical professional.
 *   The site says so on every card and every article page, and shows NO publication date.
 * - Status 'published' is the only state that may show a date. Do not set it until a qualified
 *   medical professional has reviewed and approved the text, then also fill in `publishedAt`.
 * - No research, citations, doctor names, qualifications, results or testimonials are invented here.
 */
export type ArticleStatus = 'draft' | 'pending_review' | 'published'

export type CategoryId = 'consultation' | 'patient-guide' | 'skincare' | 'treatment-guide' | 'aesthetic-care' | 'skin-health'

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'consultation', label: 'Consultation' },
  { id: 'patient-guide', label: 'Patient Guide' },
  { id: 'skincare', label: 'Skincare' },
  { id: 'treatment-guide', label: 'Treatment Guide' },
  { id: 'aesthetic-care', label: 'Aesthetic Care' },
  { id: 'skin-health', label: 'Skin Health' },
]

export type Block =
  | { t: 'h2'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'callout'; title: string; text: string }

export interface Article {
  slug: string
  title: string
  category: CategoryId
  excerpt: string
  image: ImageId
  status: ArticleStatus
  /** ISO date, ONLY when status is 'published'. */
  publishedAt?: string
  /** Shown first and large on the Journal page. */
  featured?: boolean
  related: string[]
  body: Block[]
}

export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? id

/** Reading time in whole minutes, from the body text (about 200 words a minute). */
export function readingMinutes(a: Article): number {
  const words = a.body.map((b) => (b.t === 'ul' ? b.items.join(' ') : b.t === 'callout' ? `${b.title} ${b.text}` : b.text)).join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

/** What the public site may show about an article's status. Never a date unless published. */
export function statusLabel(a: Article): string {
  if (a.status === 'published' && a.publishedAt) {
    return new Date(a.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
  return a.status === 'draft' ? 'Draft' : 'Draft · pending review'
}

export const articles: Article[] = [
  {
    slug: 'before-the-treatment', featured: true, category: 'consultation', status: 'pending_review', image: 'rhinoplasty-hero',
    title: 'Before the Treatment: Understanding Your Aesthetic Journey.',
    excerpt: 'A thoughtful guide to consultations, personal goals, treatment considerations, and making informed decisions about aesthetic care.',
    related: ['first-aesthetic-consultation', 'questions-before-any-procedure', 'personalized-treatment-planning'],
    body: [
      { t: 'p', text: 'Deciding to explore aesthetic care is a personal step, and it deserves an unhurried start. Before any treatment is discussed, it helps to understand what you want, why you want it, and what questions you would like answered.' },
      { t: 'h2', text: 'Begin with your own goals' },
      { t: 'p', text: 'Many people find it useful to write down what they hope to change, and what they would like to keep exactly as it is. Photographs that show the look you like can start a conversation, but they are a starting point rather than a promise. Every face and body is different, and a practitioner can explain what may or may not be realistic for you.' },
      { t: 'h2', text: 'A consultation is a conversation' },
      { t: 'p', text: 'A good consultation goes both ways. You are asked about your goals, your health and your history, and you are free to ask about anything that is unclear. You are never obliged to decide on the day.' },
      { t: 'h2', text: 'Things worth weighing up' },
      { t: 'ul', items: ['Your reasons and expectations, and how they may change over time.', 'The difference between surgical and non-surgical options, including what each involves.', 'Possible risks, alternatives and the option of doing nothing.', 'Recovery, aftercare and how it fits into your work and family life.', 'Cost, including follow-up appointments.'] },
      { t: 'h2', text: 'Give yourself time' },
      { t: 'p', text: 'It is reasonable to take a few days, to read the written information you are given and to speak with someone you trust. If anything feels rushed, it is fine to pause and ask again.' },
      { t: 'callout', title: 'Editorial draft', text: 'This article is general information for a fictional portfolio clinic. It is not medical advice and is not a recommendation for any treatment.' },
    ],
  },
  {
    slug: 'first-aesthetic-consultation', category: 'consultation', status: 'pending_review', image: 'hero-main',
    title: 'What Happens at Your First Aesthetic Consultation?',
    excerpt: 'A plain-language guide to the consultation process, the questions you may be asked, and how treatment options are discussed.',
    related: ['questions-before-any-procedure', 'personalized-treatment-planning', 'before-the-treatment'],
    body: [
      { t: 'p', text: 'A first consultation is mainly about listening. It gives you and the practitioner time to understand each other before any decision is made. Knowing what usually happens can make the visit feel calmer.' },
      { t: 'h2', text: 'Talking about your goals' },
      { t: 'p', text: 'You will usually be asked what brings you in, what you would like to improve, and how long you have been thinking about it. There are no wrong answers. Clear goals simply help the practitioner suggest suitable options.' },
      { t: 'h2', text: 'Questions you may be asked' },
      { t: 'ul', items: ['Your general health, medicines and any allergies.', 'Previous treatments or procedures.', 'Your skin care routine and lifestyle.', 'What you expect and how you feel about recovery time.'] },
      { t: 'h2', text: 'The examination' },
      { t: 'p', text: 'The practitioner may look closely at the area you are asking about and may take notes or photographs with your permission. This is where the conversation becomes specific to you.' },
      { t: 'h2', text: 'Discussing options' },
      { t: 'p', text: 'Options are explained in plain language, including how they differ, what they involve and what the alternatives are. This is the time to ask about risks, recovery and costs. If you would like to think it over, you can.' },
      { t: 'callout', title: 'Editorial draft', text: 'This is a general description for a fictional portfolio clinic. The real process depends on the clinic and the practitioner.' },
    ],
  },
  {
    slug: 'questions-before-any-procedure', category: 'patient-guide', status: 'pending_review', image: 'brand-treatment-room',
    title: 'Questions to Ask Before Any Aesthetic Procedure.',
    excerpt: 'Important questions about suitability, possible risks, alternatives, expected outcomes, recovery, and aftercare.',
    related: ['first-aesthetic-consultation', 'understanding-surgical-and-non-surgical', 'caring-for-skin-after-treatment'],
    body: [
      { t: 'p', text: 'Good decisions rest on good information. A short list of questions can help you leave a consultation feeling informed rather than hurried. You may want to bring this list, or your own, and write down the answers.' },
      { t: 'h2', text: 'About you' },
      { t: 'ul', items: ['Is this option suitable for me, and why?', 'Is there anything in my health or history that changes the advice?'] },
      { t: 'h2', text: 'About the procedure' },
      { t: 'ul', items: ['What exactly will be done, and by whom?', 'What are the possible risks and side effects?', 'What are the alternatives, including waiting or choosing not to proceed?', 'What can I realistically expect, and what cannot be promised?'] },
      { t: 'h2', text: 'About recovery and aftercare' },
      { t: 'ul', items: ['How much time may I need to rest, and what should I avoid?', 'What written aftercare instructions will I receive?', 'Who do I contact if I am worried afterwards?'] },
      { t: 'h2', text: 'About practicalities' },
      { t: 'ul', items: ['What is the full cost, including follow-up visits?', 'What happens if I change my mind?'] },
      { t: 'callout', title: 'Editorial draft', text: 'A general checklist for a fictional portfolio clinic, not medical advice. Your practitioner can tell you which questions matter most for you.' },
    ],
  },
  {
    slug: 'caring-for-skin-after-treatment', category: 'skincare', status: 'pending_review', image: 'brand-serum',
    title: 'Caring for Your Skin After Treatment.',
    excerpt: 'An educational overview of aftercare principles and why following individualized professional instructions matters.',
    related: ['questions-before-any-procedure', 'understanding-skin-rejuvenation', 'personalized-treatment-planning'],
    body: [
      { t: 'p', text: 'Aftercare is part of the treatment, not an afterthought. The aim of this article is to explain why aftercare matters in general. It cannot replace the instructions you are given for your own treatment.' },
      { t: 'h2', text: 'Why instructions are individual' },
      { t: 'p', text: 'The right care depends on the treatment, your skin and your health. Two people having the same treatment may be given different advice. That is why written instructions from your practitioner should always come first.' },
      { t: 'h2', text: 'General ideas you may hear' },
      { t: 'ul', items: ['Be gentle with the skin and avoid rubbing or picking.', 'Protect your skin from the sun as advised.', 'Use only the products your practitioner suggests.', 'Keep follow-up appointments.'] },
      { t: 'h2', text: 'When to get in touch' },
      { t: 'p', text: 'If something feels unexpected, or you are unsure about your instructions, contact your practitioner rather than guessing. If you feel seriously unwell, seek urgent medical care.' },
      { t: 'callout', title: 'Editorial draft', text: 'General information only. Follow the instructions you receive from your own practitioner.' },
    ],
  },
  {
    slug: 'understanding-surgical-and-non-surgical', category: 'treatment-guide', status: 'pending_review', image: 'brand-clinician',
    title: 'Understanding Surgical and Non-Surgical Treatments.',
    excerpt: 'Learn about the general differences between surgical procedures and non-surgical aesthetic treatments.',
    related: ['questions-before-any-procedure', 'personalized-treatment-planning', 'understanding-skin-rejuvenation'],
    body: [
      { t: 'p', text: 'Aesthetic care covers a wide range, from procedures that involve surgery to treatments that do not. Understanding the general difference can help you ask better questions. It does not tell you which option is right for you.' },
      { t: 'h2', text: 'Surgical procedures' },
      { t: 'p', text: 'Surgical procedures involve operating on the body and are usually carried out in a clinical setting. They often involve anaesthesia, a period of recovery and follow-up care. They also carry risks, which a practitioner should explain before you decide.' },
      { t: 'h2', text: 'Non-surgical treatments' },
      { t: 'p', text: 'Non-surgical treatments are carried out without an operation. They can include injections, light or energy-based devices and skin treatments. They usually involve less downtime, but they are not risk-free, and the effects may not last.' },
      { t: 'h2', text: 'Choosing between them' },
      { t: 'ul', items: ['Your goals and how much change you want.', 'Your health and history.', 'The time you can set aside for recovery.', 'Your comfort with the risks involved.'] },
      { t: 'callout', title: 'Editorial draft', text: 'A general overview for a fictional portfolio clinic. Whether something is surgical or non-surgical should be confirmed by the clinic.' },
    ],
  },
  {
    slug: 'personalized-treatment-planning', category: 'aesthetic-care', status: 'pending_review', image: 'face-contouring-hero',
    title: 'Why Personalized Treatment Planning Matters.',
    excerpt: 'Understand why personal goals, individual assessment, and professional recommendations are important when considering aesthetic care.',
    related: ['before-the-treatment', 'first-aesthetic-consultation', 'understanding-skin-rejuvenation'],
    body: [
      { t: 'p', text: 'No two people come to aesthetic care with the same face, history or hopes. A plan made for one person starts with that person.' },
      { t: 'h2', text: 'Your goals come first' },
      { t: 'p', text: 'A plan begins with what you want and what you value. Some people want a subtle change, others a larger one, and some decide they would rather wait.' },
      { t: 'h2', text: 'Assessment makes it individual' },
      { t: 'p', text: 'A practitioner considers your features, your skin, your health and your history. This is what turns a general idea into a plan that fits you, and it can also show when a treatment is not suitable.' },
      { t: 'h2', text: 'Plans can change' },
      { t: 'p', text: 'A good plan is reviewed as you go. You can ask questions, pause or change your mind at any stage.' },
      { t: 'callout', title: 'Editorial draft', text: 'General information for a fictional portfolio clinic. It is not a recommendation for any treatment.' },
    ],
  },
  {
    slug: 'understanding-skin-rejuvenation', category: 'skin-health', status: 'pending_review', image: 'laser-hero',
    title: 'Understanding Skin Rejuvenation Treatments.',
    excerpt: 'An introduction to different approaches to skin rejuvenation and the importance of selecting treatments through professional consultation.',
    related: ['caring-for-skin-after-treatment', 'understanding-surgical-and-non-surgical', 'personalized-treatment-planning'],
    body: [
      { t: 'p', text: 'Skin rejuvenation is a broad term for treatments that aim to improve how the skin looks and feels. This article gives a general introduction, not a guide to choosing a treatment.' },
      { t: 'h2', text: 'Different approaches' },
      { t: 'p', text: 'Approaches can include treatments applied to the skin, injections, and devices that use light, sound or radiofrequency energy. Each works differently and suits different needs.' },
      { t: 'h2', text: 'Why consultation matters' },
      { t: 'p', text: 'The right approach depends on your skin, your goals and your health. A practitioner can explain what each option involves, what to expect and what the alternatives are.' },
      { t: 'h2', text: 'Looking after your skin every day' },
      { t: 'p', text: 'Day-to-day habits, such as sun protection and a gentle routine, matter whatever treatment you choose. Your practitioner can advise what suits your skin.' },
      { t: 'callout', title: 'Editorial draft', text: 'General information for a fictional portfolio clinic. Results vary and cannot be guaranteed.' },
    ],
  },
]

export const getArticle = (slug?: string) => articles.find((a) => a.slug === slug)
export const featuredArticle = () => articles.find((a) => a.featured) ?? articles[0]
export const collection = () => articles.filter((a) => !a.featured)
