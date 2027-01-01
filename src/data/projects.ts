// Edit this file to add or hide projects. No descriptions yet (structure only).
// hidden: true keeps an entry in the data but does not show it on the site.
export interface Project {
  title: string;
  start: string; // YYYY-MM
  end?: string;  // YYYY-MM, omit if ongoing
  level: 'Undergrad' | 'MS' | 'PhD';
  college: string;
  topics: string[];
  interests: string[]; // ties to your research interests
  hidden?: boolean;
}

export const researchInterests = [
  'Modeling',
  'Reduced-order models',
  'Estimation and data assimilation',
  'Feedback control',
];

export const projects: Project[] = [
  {
    title: 'Centrifugal LVAD design, analysis and prototyping',
    start: '2025-11',
    level: 'Undergrad',
    college: 'IIT Madras',
    topics: ['Fluid mechanics', 'Turbomachinery', 'Biomedical flows', 'CFD'],
    interests: ['Modeling'],
  },
  {
    title: 'Caterpillar Tech Challenge 2025',
    start: '2025-02',
    end: '2025-06',
    level: 'Undergrad',
    college: 'IIT Madras',
    topics: ['Sensing', 'CFD', 'Competition'],
    interests: ['Modeling'],
  },
];
