export type Publication = {
  id: string;
  title: string;
  authors: string[];
  equalContributors?: string[];
  venue: string;
  year?: number | string;
  selected: boolean;
  preprint: boolean;
  inPreparation?: boolean;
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
    venue: 'Manuscript in preparation for submission to RSS 2027',
    selected: true,
    preprint: false,
    inPreparation: true,
  },
  {
    id: 'dynamic-superb-phase-2',
    title: 'Dynamic-SUPERB Phase-2: A Collaboratively Expanding Benchmark for Measuring the Capabilities of Spoken Language Models with 180 Tasks',
    authors: ['Chien-yu Huang et al.'],
    venue: 'ICLR',
    year: 2025,
    selected: true,
    preprint: false,
    links: {
      PDF: 'https://proceedings.iclr.cc/paper_files/paper/2025/file/ce1a7774429d5c06cc744ff4260a8e9f-Paper-Conference.pdf',
    },
  },
];
