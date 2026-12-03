import type { ImageId } from './images'

/**
 * SAMPLE specialists for the Our Team page. They are fictional placeholders: the names, the
 * AI-generated portraits and the one-line descriptions are not real practitioners and carry no
 * credential. Nothing here states a degree, licence, board certification, employer or experience.
 *
 * To replace a placeholder with a real practitioner, change the name, role, specialty, bio and
 * portraitId, then fill `profile` with details the clinic has verified.
 * (The older, stricter profiles in ./team.ts stay as they were.)
 */
export interface Specialist {
  slug: string
  name: string
  role: string
  specialty: string
  bio: string
  portraitId: ImageId
}

export const specialists: Specialist[] = [
  { slug: 'dr-adrian-santos', name: 'Dr. Adrian Santos', role: 'Plastic Surgeon', specialty: 'Aesthetic and reconstructive surgery', bio: 'Specializing in aesthetic and reconstructive surgery.', portraitId: 'specialist-adrian-santos' },
  { slug: 'dr-isabella-reyes', name: 'Dr. Isabella Reyes', role: 'Aesthetic Surgeon', specialty: 'Facial aesthetics and rejuvenation', bio: 'Expert in facial aesthetics and rejuvenation.', portraitId: 'specialist-isabella-reyes' },
  { slug: 'dr-camille-navarro', name: 'Dr. Camille Navarro', role: 'Dermatologist', specialty: 'Skin health and aesthetic dermatology', bio: 'Focused on skin health and aesthetic dermatology.', portraitId: 'specialist-camille-navarro' },
]

export const getSpecialist = (slug: string) => specialists.find((s) => s.slug === slug)

/** Fields the clinic must supply and verify before a real profile is shown. Never filled by guesswork. */
export const profileFields = [
  'Practitioner name',
  'Verified professional title',
  'Verified qualifications',
  'Professional registration',
  'Biography',
  'Clinical interests',
] as const
