import type { TreatmentCategory } from '../types/treatment'

/**
 * Treatment content for the fictional V.Back Original Aesthetic Center. Portfolio sample copy.
 *
 * Rules for editing this file:
 * - Treatment names come verbatim from the clinic's brief. Keep them.
 * - `summary`, `heading` and `intro` are the clinic's preliminary portfolio copy from the
 *   "Treatment Content Master Copy" brief. `introDraft: true` marks any stand-in written without the brief.
 * - Never add technical specifications, risks, recovery times or results here unless qualified medical
 *   professionals have supplied and approved them. Put approved text in `detail`.
 * - The surgical / non-surgical labels are an interpretation of the service names and stay
 *   unverified until the clinic confirms them.
 */
export const categories: TreatmentCategory[] = [
  {
    slug: 'eye-surgery', number: '01', name: 'Eye Surgery', kind: 'mixed', kindVerified: false, layout: 'gaze',
    tagline: 'Enhance your gaze with precision and care.',
    heading: 'A Refined Perspective on Eye Aesthetics.',
    intro: [
      'The eyes are an expressive feature of the face. V.Back Original presents a collection of eye-related aesthetic procedure categories, bringing together different approaches to eyelid aesthetics and the surrounding eye area.',
      'Explore the available procedure concepts and discover the importance of individualized assessment, professional guidance, and realistic expectations.',
    ],
    introDraft: false,
    cta: { label: 'Explore Eye Treatments' },
    related: ['rhinoplasty', 'face-lifting-and-contouring'],
    treatments: [
      { slug: 'double-eyelid-surgery', name: 'Double Eyelid Surgery', note: 'Incisional & Non-incisional', summary: 'An eye procedure category featuring incisional and non-incisional approaches to double eyelid surgery.' },
      { slug: 'epicanthoplasty', name: 'Epicanthoplasty', note: 'Inner eye corner reshaping', summary: 'A procedure category involving the inner corner of the eye.' },
      { slug: 'canthoplasty', name: 'Canthoplasty', note: 'Outer eye corner reshaping', summary: 'A procedure category involving the outer corner of the eye.' },
      { slug: 'ptosis-correction', name: 'Ptosis Correction', note: 'Droopy eyelid muscle lifting', summary: 'A procedure category concerning the assessment and correction of drooping upper eyelids.' },
      { slug: 'under-eye-fat-repositioning', name: 'Under-Eye Fat Repositioning', summary: 'A procedure category involving the repositioning of fat in the under-eye area.' },
      { slug: 'upper-and-lower-blepharoplasty', name: 'Upper & Lower Blepharoplasty', summary: 'A category covering surgical procedures involving the upper and lower eyelids.' },
      { slug: 'eyelid-fat-removal', name: 'Eyelid Fat Removal', summary: 'A procedure category involving eyelid fat removal.' },
      { slug: 'eye-revision-surgery', name: 'Eye Revision Surgery', summary: 'A category covering revision procedures following previous eye surgery.' },
    ],
  },
  {
    slug: 'rhinoplasty', number: '02', name: 'Rhinoplasty', subtitle: 'Nose Surgery', kind: 'surgical', kindVerified: false, layout: 'profile',
    tagline: 'Refine your profile with natural elegance.',
    heading: 'Facial Harmony Through Thoughtful Refinement.',
    intro: [
      'Explore the V.Back Original rhinoplasty collection, featuring procedure categories involving the nose and its surrounding aesthetic proportions.',
      'The collection includes primary rhinoplasty, alar reduction, and revision rhinoplasty. Each procedure requires individualized professional assessment.',
    ],
    introDraft: false,
    cta: { body: 'Discover the treatment categories and learn why personalized assessment and professional consultation are important before considering any aesthetic procedure.', label: 'Explore Rhinoplasty' },
    related: ['face-lifting-and-contouring', 'eye-surgery'],
    treatments: [
      { slug: 'primary-rhinoplasty', name: 'Primary Rhinoplasty', summary: 'A procedure category for primary nose surgery.' },
      { slug: 'alar-reduction', name: 'Alar Reduction', note: 'Nostril reshaping', summary: 'A procedure category involving nostril reshaping.' },
      { slug: 'revision-rhinoplasty', name: 'Revision Rhinoplasty', summary: 'A procedure category for revision surgery following a previous rhinoplasty.' },
    ],
  },
  {
    slug: 'face-lifting-and-contouring', number: '03', name: 'Face Lifting & Contouring', kind: 'mixed', kindVerified: false, layout: 'contour',
    tagline: 'Redefine your contours with advanced techniques.',
    heading: 'The Art of Facial Refinement.',
    intro: [
      'Explore facial aesthetic procedure categories focused on lifting, contouring, and facial refinement.',
      'V.Back Original brings these treatment concepts together in an organized experience that helps visitors understand the available categories and the importance of professional consultation.',
    ],
    introDraft: false,
    cta: { label: 'Discover Facial Treatments' },
    related: ['rhinoplasty', 'petit-and-non-surgical'],
    treatments: [
      {
        slug: 'flower-lift', name: 'Flower Lift',
        note: 'Signature non-surgical thread lift + skin booster for V-line contouring',
        summary: 'A signature treatment concept supplied in the original project brief.',
        verifyNote: 'The exact technique, components, and clinical description require verification.',
      },
      { slug: 'philtrum-reduction', name: 'Philtrum Reduction', summary: 'A procedure category involving the philtrum area.' },
      { slug: 'facial-fat-grafting', name: 'Facial Fat Grafting', note: 'Autologous fat transfer', summary: 'A procedure category involving the use of autologous fat for facial applications.' },
      { slug: 'facelift-rhytidectomy', name: 'Facelift (Rhytidectomy)', summary: 'A facial surgical procedure category.' },
    ],
  },
  {
    slug: 'body-procedures', number: '04', name: 'Body Contouring', kind: 'surgical', kindVerified: false, layout: 'sculpt',
    tagline: 'Shape a more confident you.',
    heading: 'A Thoughtful Approach to Body Aesthetic Procedures.',
    intro: [
      'The V.Back Original body contouring collection brings together selected procedure categories involving different areas of the body.',
      'Explore the available procedures through an organized and informative presentation. Individual suitability, possible outcomes, and treatment considerations must always be assessed by qualified professionals.',
    ],
    introDraft: false,
    cta: { label: 'Explore Body Procedures' },
    related: ['petit-and-non-surgical', 'laser-and-energy-based'],
    treatments: [
      { slug: 'belly-button-surgery', name: 'Belly Button Surgery (Umbilicoplasty)', summary: 'A surgical procedure category involving the appearance and structure of the belly button.' },
      { slug: 'breast-surgery-augmentation', name: 'Breast Surgery / Augmentation', summary: 'A category covering breast surgery and augmentation procedures.' },
      { slug: 'liposuction', name: 'Liposuction', note: 'Abdomen, thighs, arms', summary: 'A procedure category involving liposuction for the listed body areas.' },
    ],
  },
  {
    slug: 'petit-and-non-surgical', number: '05', name: 'Petit & Non-Surgical Injectables', kind: 'non-surgical', kindVerified: false, layout: 'refine',
    tagline: 'Refresh your beauty with subtle elegance.',
    heading: 'A Contemporary Approach to Aesthetic Treatments.',
    intro: [
      'Discover the V.Back Original collection of injectable and non-surgical aesthetic treatment categories.',
      'This collection introduces skin booster, lip treatment, filler, and injection-related service concepts. Treatment suitability and product information must be established through professional assessment and verified product details.',
    ],
    introDraft: false,
    cta: { label: 'Explore Non-Surgical Treatments' },
    related: ['face-lifting-and-contouring', 'laser-and-energy-based'],
    treatments: [
      { slug: 'rejuran-healer', name: 'Rejuran Healer', note: 'Polynucleotide skin regeneration', summary: 'A named injectable treatment category supplied in the original project brief.' },
      { slug: 'lip-rejuran', name: 'Lip Rejuran', summary: 'A treatment category associated with the lip area.' },
      { slug: 'juvelook', name: 'Juvelook', note: 'Collagen-stimulating skin booster', summary: 'A named skin booster treatment category.' },
      { slug: 'exosome-skin-booster', name: 'Exosome Skin Booster', summary: 'A skin booster treatment category requiring verified product and clinical information.' },
      { slug: 'lip-and-dermal-fillers', name: 'Lip & Dermal Fillers', summary: 'A category covering lip and dermal filler treatments.' },
      { slug: 'botox', name: 'Botox', summary: 'A category featuring the supplied Botox, Radiance, and PDRN terminology.', verifyNote: 'Verify the exact product and treatment names before publication.' },
      { slug: 'radiance-pdrn-injections', name: 'Radiance / PDRN Injections', summary: 'A category featuring the supplied Botox, Radiance, and PDRN terminology.', verifyNote: 'Verify the exact product and treatment names before publication.' },
    ],
  },
  {
    slug: 'laser-and-energy-based', number: '06', name: 'Laser & Energy-Based Treatments', kind: 'non-surgical', kindVerified: false, layout: 'device',
    tagline: 'Reveal healthier, radiant skin.',
    heading: 'Innovation in Modern Aesthetic Technology.',
    intro: [
      'Explore the V.Back Original collection of laser and energy-based treatment categories.',
      'The collection introduces selected technologies and treatment names associated with ultrasound, HIFU, radiofrequency, and laser-based aesthetic services.',
      'Device specifications, treatment indications, and clinical information require verification before publication.',
    ],
    introDraft: false,
    cta: { label: 'Explore Advanced Treatments' },
    related: ['face-lifting-and-contouring', 'petit-and-non-surgical'],
    treatments: [
      { slug: 'ultherapy', name: 'Ultherapy', note: 'Ultrasound skin lifting', summary: 'An ultrasound-based aesthetic treatment category.' },
      { slug: 'shrink-universe-hifu', name: 'Shrink Universe (HIFU)', note: 'HIFU skin tightening', summary: 'A treatment category associated with the supplied HIFU terminology.' },
      { slug: 'volnewmer-rf', name: 'Volnewmer (RF)', note: 'RF skin tightening', summary: 'A radiofrequency-based treatment category.' },
      { slug: 'co2-laser', name: 'CO2 Laser', summary: 'A laser treatment category.' },
      { slug: 'fraxel-laser', name: 'Fraxel Laser', summary: 'A laser treatment category.' },
      { slug: 'accento', name: 'Accento', summary: 'A treatment name supplied in the original project brief.', verifyNote: 'Its exact device, technology, and application require verification.' },
    ],
  },
]
