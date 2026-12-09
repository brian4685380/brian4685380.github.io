export type Publication = {
  id: string;
  title: string;
  authors: string[];
  equalContributors?: string[];
  venue: string;
  year?: number | string;
  selected: boolean;
  preprint: boolean;
  submitted?: boolean;
  sample?: boolean;
  teaser?: { src: string; alt: string };
  links?: Partial<Record<'PDF' | 'arXiv' | 'Code' | 'Poster' | 'Slides' | 'BibTeX', string>>;
};

export const publications: Publication[] = [
  {
    id: 'llm-complexity',
    title: 'LLM Complexity: Towards a Computational Complexity View of Large Language Model Inference',
    authors: [
      'Yu-Hung Wu',
      'Shao-Xiang Yuan',
      'Chan-Hung Yu',
      'Zih-Ching Chen',
      'Kuan-Hao Huang',
      'Shao-Hua Sun',
    ],
    equalContributors: ['Yu-Hung Wu', 'Shao-Xiang Yuan'],
    venue: 'arXiv preprint',
    year: 2026,
    selected: true,
    preprint: true,
    links: {
      arXiv: 'https://arxiv.org/abs/2611.24943v1',
      PDF: 'https://arxiv.org/pdf/2611.24943v1',
    },
  },
  {
    id: 'think-slow-act-fast',
    title: 'Think Slow, Act Fast: Distilling Slow Frontier Agents for Dynamic Manipulation',
    authors: ['Shao-Xiang Yuan', 'Yu Chan', 'Wen-Ai Ho', 'Chen-Yu Lin', 'Shao-Hua Sun'],
    equalContributors: ['Shao-Xiang Yuan', 'Yu Chan', 'Wen-Ai Ho'],
    venue: 'Submitted to RSS 2027',
    selected: true,
    preprint: false,
    submitted: true,
  },
];
