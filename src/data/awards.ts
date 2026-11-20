export type Award = {
  title: string;
  detail: string;
};

export const awards: readonly Award[] = [
  {
    title: "Dean's Award",
    detail: 'Awarded for academic excellence at American International University-Bangladesh (AIUB).',
  },
  {
    title: 'DU AI Challenge',
    detail:
      'Ranked 17th among 500+ participants in DU Arena Season 1 at the University of Dhaka; developed a computer vision model for traffic object detection from drone images.',
  },
];
