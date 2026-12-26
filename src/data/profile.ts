// Researcher-supplied CV dated 21 September 2026. Review through a PR before publication.
export const profile = {
  name: 'Anurak Wongta',
  credentials: 'PhD, MT',
  role: 'Assistant Professor',
  institution: 'Research Institute for Health Sciences, Chiang Mai University',
  location: 'Chiang Mai, Thailand',
  orcid: '0000-0003-0308-8477',
  biography: [
    'Anurak Wongta is an Assistant Professor at the Research Institute for Health Sciences, Chiang Mai University, Thailand. His research focuses on environmental and occupational health, particularly exposure assessment, biomarker development, and respiratory health in agricultural communities and populations affected by pollution.',
    'With training in medical technology, environmental science, and occupational health and safety, he connects laboratory science with community-based research. His work includes low-cost pesticide detection methods, blood cholinesterase measurement, and participatory approaches to health and safety in Northern Thailand.',
  ],
  interests: [
    [
      'Exposure & respiratory health',
      'Pesticides, air pollution, and occupational exposures in agricultural and community settings.',
    ],
    [
      'Practical laboratory innovation',
      'Biomarkers, immunoassays, low-cost pesticide detection, and cholinesterase measurement.',
    ],
    [
      'Community-based research',
      'Participatory health interventions and practical approaches to agricultural health and safety.',
    ],
  ],
  education: [
    {
      year: '2021',
      degree: 'Ph.D. in Environmental Science',
      institution: 'Chiang Mai University',
    },
    {
      year: '2023',
      degree: 'B.Sc. in Occupational Health and Safety',
      institution: 'Sukhothai Thammathirat Open University',
    },
    {
      year: '2000',
      degree: 'B.Sc. in Medical Technology',
      institution: 'Chiang Mai University',
    },
  ],
  appointments: [
    {
      period: '2025–present',
      title: 'Assistant Professor',
      institution:
        'Research Institute for Health Sciences, Chiang Mai University',
    },
    {
      period: '2022–2024',
      title: 'Lecturer',
      institution:
        'School of Health Sciences Research, Research Institute for Health Sciences, Chiang Mai University',
    },
    {
      period: '2021',
      title: 'Researcher',
      institution:
        'Environmental & Health Research Unit, Chiang Mai University',
    },
    {
      period: '2016–2020',
      title: 'Research Assistant (Medical Technologist) and PhD Student',
      institution:
        'Environmental & Health Research Unit, Chiang Mai University',
    },
  ],
  service: [
    'Peer reviewer for international journals, including International Journal of Environmental Research and Public Health, Cogent Food & Agriculture, Brain Sciences, Discover Public Health, Clinics and Practice, and Human and Ecological Risk Assessment.',
    'Member of the University Occupational Safety and Health Committee and Chairperson of the Division-Level Occupational Safety and Health Committee, Chiang Mai University.',
    'Associate Member of the Institutional Review Board, Research Institute for Health Sciences, Chiang Mai University.',
  ],
};

// Unit roles follow the RIHES directory. English name spellings follow published research records.
type ResearchUnitPerson = {
  name: string;
  role: string;
  owner?: boolean;
};
export const researchUnit: {
  name: string;
  parent: string;
  source: string;
  checked: string;
  personnel: ResearchUnitPerson[];
} = {
  name: 'Environmental and Occupational Health Sciences Research Unit',
  parent:
    'Health Sciences Research Center (HSRC), Research Institute for Health Sciences, Chiang Mai University',
  source: 'https://www.rihes.cmu.ac.th/hsrc/eohs',
  checked: '26 December 2026',
  personnel: [
    {
      name: 'Anurak Wongta',
      role: 'Lecturer',
      owner: true,
    },
    {
      name: 'Tippawan Prapamontol',
      role: 'Senior Researcher',
    },
    {
      name: 'Surat Hongsibsong',
      role: 'Lecturer',
    },
    {
      name: 'Sawaeng Kawichai',
      role: 'Specialised Researcher',
    },
    {
      name: 'Sumed Yadoung',
      role: 'Lecturer',
    },
    {
      name: 'Kawinwut Somsunun',
      role: 'Postdoctoral researcher (frontier track)',
    },
    {
      name: 'Phannika Tongchai',
      role: 'Researcher',
    },
    {
      name: 'Jintana Pheepakpraw',
      role: 'Researcher',
    },
    {
      name: 'Pichamon Yana',
      role: 'Post-master researcher (frontier track)',
    },
    {
      name: 'Kunrunya Sutan',
      role: 'Scientist',
    },
  ],
};
