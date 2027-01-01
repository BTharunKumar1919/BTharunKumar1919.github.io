// Edit this file to add or hide projects. No descriptions yet (structure only).
// featured: true shows it under Highlights; otherwise it goes in the collapsible "Other things" list.
// hidden: true keeps an entry in the data but does not show it anywhere.
export interface Project {
  title: string;
  start: string; // YYYY-MM
  end?: string;  // YYYY-MM, omit if ongoing
  level: 'Undergrad' | 'MS' | 'PhD';
  college: string;
  group: string; // the single heading this project sits under when sorted by topic
  topics: string[]; // finer tags, used for filtering and shown on the card
  interests: string[]; // ties to your research interests
  featured?: boolean; // true = highlight; false/omitted = "Other things I've worked on"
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
    group: 'Fluid & thermal systems', topics: ['Fluid mechanics', 'Turbomachinery', 'Biomedical flows', 'CFD'],
    interests: ['Modeling'],
    featured: true,
  },
  {
    title: 'Caterpillar Tech Challenge 2025',
    start: '2025-02',
    end: '2025-06',
    level: 'Undergrad',
    college: 'IIT Madras',
    group: 'Design & competitions', topics: ['Sensing', 'CFD', 'Competition'],
    interests: ['Modeling'],
    featured: true,
  },
  // ---- Other things I've worked on ----
  { title: 'Motorcycle dynamics (11-DOF model)', start: '2024-11', end: '2025-06', level: 'Undergrad', college: 'IIT Madras', group: 'Dynamics & vibrations', topics: ['Dynamics', 'Simulation'], interests: ['Modeling'] },
  { title: 'Boring-bar vibration: Kalman filter force estimation', start: '2025-07', end: '2025-11', level: 'Undergrad', college: 'IIT Madras', group: 'Estimation & control', topics: ['Estimation', 'Vibrations'], interests: ['Estimation and data assimilation'] },
  { title: '2D thermal CFD solvers', start: '2025-07', end: '2025-11', level: 'Undergrad', college: 'IIT Madras', group: 'Fluid & thermal systems', topics: ['CFD', 'Heat transfer'], interests: ['Modeling'] },
  { title: 'Autonomous wall-following robot', start: '2025-04', end: '2025-05', level: 'Undergrad', college: 'IIT Madras', group: 'Estimation & control', topics: ['Control', 'Robotics'], interests: ['Feedback control'] },
  { title: 'Optimal control of series plug-in hybrid vehicles', start: '2026-04', end: '2026-05', level: 'Undergrad', college: 'IIT Madras', group: 'Estimation & control', topics: ['Control', 'Energy systems'], interests: ['Feedback control'] },
  { title: 'Quadruple-tank state estimation and MPC', start: '2026-07', end: '2026-11', level: 'Undergrad', college: 'IIT Madras', group: 'Estimation & control', topics: ['Estimation', 'Control'], interests: ['Estimation and data assimilation', 'Feedback control'] },
  { title: 'Boring-bar active vibration control with RL', start: '2026-07', end: '2026-11', level: 'Undergrad', college: 'IIT Madras', group: 'Estimation & control', topics: ['Control', 'Vibrations', 'Machine learning'], interests: ['Feedback control'] },
  { title: 'Design of evaporators and reboilers', start: '2026-07', end: '2026-11', level: 'Undergrad', college: 'IIT Madras', group: 'Fluid & thermal systems', topics: ['Heat transfer', 'Design tools'], interests: ['Modeling'] },
];
