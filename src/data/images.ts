export type Photo = {
  src: string;
  alt: string;
  credit: string;
  provider: string;
  width: number;
  height: number;
  source: string;
  position: string;
  temporary: boolean;
  caption?: string;
};
export const photos: Record<string, Photo> = {
  'outstanding-researcher-2026': {
    src: 'images/approved/outstanding-researcher-2026.jpg',
    alt: 'Anurak Wongta receiving outstanding researcher recognition at the RIHES awards ceremony.',
    credit: 'Photo: RIHES, Chiang Mai University · Supplied by Anurak Wongta',
    provider: '',
    width: 2048,
    height: 1248,
    source: '',
    position: '50% 50%',
    temporary: false,
    caption: 'Outstanding Researcher recognition, 2026.',
  },
  fieldwork: {
    src: 'images/approved/fieldwork-211844.jpg',
    alt: 'Anurak Wongta and a colleague discussing the mountain landscape during fieldwork.',
    credit: 'Photo provided by Anurak Wongta',
    provider: '',
    width: 1477,
    height: 1108,
    source: '',
    position: '50% 50%',
    temporary: false,
  },
  laboratory: {
    src: 'images/temporary/laboratory.jpg',
    alt: 'Temporary stock photograph of a gloved hand using a laboratory meter beside sample tubes.',
    credit: 'Polina Tankilevitch',
    provider: 'Pexels',
    width: 1200,
    height: 1800,
    source: 'https://www.pexels.com/photo/scientist-in-laboratory-3735707/',
    position: '50% 48%',
    temporary: true,
  },
  community: {
    src: 'images/temporary/village-community.jpg',
    alt: 'Temporary stock photograph of residents gathering on a village street in Indonesia; not a research team activity.',
    credit: 'Dio Alif Utomo',
    provider: 'Pexels',
    width: 1200,
    height: 800,
    source:
      'https://www.pexels.com/photo/community-gathering-in-a-rural-village-street-36596582/',
    position: '50% 62%',
    temporary: true,
  },
  'laboratory-work': {
    src: 'images/approved/laboratory-211871.jpg',
    alt: 'Three people working with samples and equipment at a laboratory bench.',
    credit: 'Illustrative lab photo · Provided by Anurak Wongta',
    provider: '',
    width: 1477,
    height: 1108,
    source: '',
    position: '50% 43%',
    temporary: false,
  },
  'laboratory-illustration': {
    src: 'images/approved/laboratory-211871.jpg',
    alt: 'Illustrative laboratory photograph of three people working with sample tubes and equipment at a bench, not the airway-cell experiment.',
    credit: 'Illustrative lab photo · Provided by Anurak Wongta',
    provider: '',
    width: 1477,
    height: 1108,
    source: '',
    position: '50% 43%',
    temporary: false,
    caption:
      'Illustrative laboratory photograph from the researcher’s collection. It does not show the airway-cell experiment described in this article.',
  },
  'community-discussion': {
    src: 'images/approved/discussion-211859.jpg',
    alt: 'People talking around a table in an open-sided gathering space.',
    credit: 'Illustrative discussion · Provided by Anurak Wongta',
    provider: '',
    width: 1477,
    height: 1108,
    source: '',
    position: '50% 45%',
    temporary: false,
  },
};
export const projectPhotos: Record<string, string> = {
  'environmental-health': 'fieldwork',
  'occupational-health': 'laboratory-work',
  'community-research': 'community-discussion',
};
export const newsPhotos: Record<string, string> = {
  'outstanding-researcher-2026': 'outstanding-researcher-2026',
  'chiang-mai-haze-airway-cell-study': 'laboratory-illustration',
  'research-notes': 'fieldwork',
  'community-activities': 'community',
  'laboratory-notes': 'laboratory',
};
