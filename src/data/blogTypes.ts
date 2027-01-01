export const blogTypes = [
  { name: 'Story', desc: 'One experience told with what happened, what I felt, and what I learned.' },
  { name: 'Explainer', desc: 'Something I understand well, explained in plain words.' },
  { name: 'Project', desc: 'The story behind something I built, including what failed.' },
  { name: 'Notes', desc: 'A few paragraphs on something interesting: a book, a paper or a trip.' },
];
export const typeSlug = (n: string) => n.toLowerCase();
