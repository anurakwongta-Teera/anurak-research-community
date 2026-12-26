export const pages = {
  about: {
    title: 'About me & team',
    eyebrow: 'PEOPLE BEHIND THE QUESTIONS',
    intro: 'Anurak Wongta, PhD, MT',
    description:
      'Assistant Professor · Research Institute for Health Sciences, Chiang Mai University, Thailand.',
    blocks: [],
  },
  community: {
    title: 'Community engagement',
    eyebrow: 'SCIENCE IN EVERYDAY SETTINGS',
    intro: 'Research grounded in local health and environmental questions.',
    description:
      'Selected projects address community health promotion, air pollution, local health screening, and community enterprise. Summaries describe recorded project aims, not measured outcomes.',
    blocks: [
      [
        'Health and environment',
        'Projects examine PM2.5, chronic disease, respiratory health, and approaches to community screening.',
      ],
      [
        'Networks and local action',
        'Some project aims involve community leaders, village health volunteers, or rural schoolchildren.',
      ],
      [
        'Community enterprise',
        'Project records also describe work on food production and processing with local community enterprises. No impact claim is made here.',
      ],
    ],
  },
  contact: {
    title: 'Contact & collaboration',
    eyebrow: 'START A CONVERSATION',
    intro: 'Connect around a question that matters.',
    description:
      'Potential conversations include environmental and occupational health, community-based research, practical measurement, and laboratory method development.',
    blocks: [
      [
        'Research unit',
        'Anurak Wongta is listed by the Environmental and Occupational Health Research Unit, Research Institute for Health Sciences, Chiang Mai University.',
      ],
      [
        'Research collaboration',
        'Introduce the research question, intended setting, and the expertise or contribution you are seeking.',
      ],
      [
        'Laboratory & field methods',
        'Describe the measurement challenge, practical constraints, and intended application. Please share only non-confidential information.',
      ],
      [
        'Community engagement',
        'Outline the community context and the questions or needs you would like to explore together.',
      ],
    ],
  },
};
export const listings = {
  research: {
    collection: 'projects',
    title: 'Research projects',
    eyebrow: 'QUESTIONS WITH PURPOSE',
    intro: 'Health, environment, and the places we share.',
    description:
      'Explore the intersection of environmental and occupational health, community-based research, and practical measurement.',
  },
  laboratory: {
    collection: 'innovation',
    title: 'Laboratory & Innovation',
    eyebrow: 'FROM METHODS TO APPLICATION',
    intro: 'Practical measurement tools and laboratory methods.',
    description:
      'Selected projects cover assay development, exposure measurement, and methods for food and environmental samples. Project aims are not claims of validated performance.',
  },
  publications: {
    collection: 'publications',
    title: 'Publications',
    eyebrow: 'EVIDENCE & SCHOLARSHIP',
    intro: 'A record of research, carefully documented.',
    description:
      'Research publications spanning environmental and occupational health, respiratory health, and practical laboratory methods.',
  },
  news: {
    collection: 'news',
    title: 'News & activities',
    eyebrow: 'FROM THE RESEARCH NOTEBOOK',
    intro: 'Ideas, activities, and updates.',
    description:
      'A space for research updates, laboratory notes, and community activities. Sample entries are explicitly labeled until verified news is available.',
  },
} as const;
