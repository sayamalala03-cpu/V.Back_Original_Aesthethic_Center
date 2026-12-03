import type { ImageId } from './images'

/**
 * ILLUSTRATIVE CONCEPTS ONLY. These pairs are AI-generated. They are not real patients, not real
 * treatment outcomes, and carry no promise. Replace a pair only with a case that has the patient's
 * signed written consent (see docs/IMAGE-LIBRARY.md).
 */
export interface ResultCase {
  id: string
  category: string
  title: string
  caption: string
  before: ImageId
  after: ImageId
}

export const resultCases: ResultCase[] = [
  { id: 'skin', category: 'Skin rejuvenation', title: 'Brighter, Healthier Skin', caption: 'A refreshed, more radiant complexion.', before: 'result-skin-before', after: 'result-skin-after' },
  { id: 'contour', category: 'Facial contouring', title: 'Refined Facial Profile', caption: 'A balanced, natural-looking result.', before: 'result-contour-before', after: 'result-contour-after' },
  { id: 'eyes', category: 'Eye aesthetics', title: 'More Open, Defined Eyes', caption: 'A brighter, more refreshed look.', before: 'result-eyes-before', after: 'result-eyes-after' },
]
