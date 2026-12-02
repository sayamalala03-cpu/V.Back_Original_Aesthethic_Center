import { contact as clinic } from './contact'

/** Brand copy from the clinic's brief. Contact details come from ./contact.ts. */
export const site = {
  name: 'V.Back Original',
  descriptor: 'Aesthetic Center',
  fullName: 'V.Back Original Aesthetic Center',
  statement: 'Where Advanced Aesthetics Meets the Art of Refinement.',
  supporting:
    'Discover a thoughtful approach to aesthetic care through modern treatment options, personalized consultations, and professional guidance.',
  hero: {
    headline: 'Your Skin. Your Confidence. Your Radiance.',
    copy: 'Discover a more thoughtful approach to skin health and aesthetic care, guided by expertise, innovation, and personalized attention.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Explore our treatments',
  },
  /** Shown in the footer on every page. */
  disclaimer:
    'V.Back Original Aesthetic Center is a fictional clinic created for portfolio demonstration. Every name, line of copy, treatment description and image is sample content. It is not a real medical practice, and nothing on this site is medical advice.',
  // Supplied by the site owner in ./contact.ts. Leave a value null to hide it in the footer.
  contact: {
    address: clinic.address as string | null,
    city: null as string | null,
    phone: clinic.phoneDisplay as string | null,
    email: clinic.email as string | null,
    whatsapp: null as string | null,
    hours: clinic.hours as string | null,
    facebook: clinic.facebookUrl as string | null,
    instagram: null as string | null,
  },
}
