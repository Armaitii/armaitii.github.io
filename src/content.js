
export const PROFILE = {
  name: 'Armita Hoda',
  shortName: 'Can you make the ball fall? :]',
  initials: 'AR',
  role: 'Biotechnology | Computational Biology | Epigenetics',
  education: "Master's degree Department of Biotechnology · University of Tehran",

  lede: 'Interested in understanding how chromatin organization and gene regulation shape cellular identity, development, and disease. Exploring these questions through computational biology, epigenomics, and mechanistic modelling.',

  about: [
    'I have a background in biotechnology and computational biology, with a growing interest in the epigenetic mechanisms underlying disease.',
    'My research interests center on chromatin organization and gene regulation, particularly how regulatory mechanisms shape cellular phenotypes and how understanding these processes can provide insights into disease mechanisms and potential therapeutic strategies.',
    'My previous work has involved computational modelling of cell-free DNA fragmentation in relation to chromatin architecture, as well as statistical genomic analyses of neuropsychiatric traits. These experiences have shaped my interest in understanding biological systems not only through their observable outcomes, but also through the molecular processes that give rise to them.',
    'I am particularly interested in research that combines functional epigenomics, statistical genetics, and experimental approaches such as genome engineering to investigate these mechanisms.',
  ],

  location: 'University Tehran, IR',
  email: 'armita.hoda@gmail.com',
  github: 'https://github.com/armaitii',

  interests: ['chromatin regulation', 'neurodevelopmental disorders', 'functional genomics', 'RNA biology', 'therapeutics'],

  // Download filename. The reader imports the PDF from src/assets/Armita_Hoda_CV.pdf.
  resume: 'Armita_Hoda_CV.pdf',
};


// Optional badge: any label, e.g. "Thesis" or "Research". Omit to keep the featured default.
export const PROJECTS = [
  {
    title: 'Cell-free DNA fragmentation process simulation',

    desc:
      'Thesis: Epigenome-aware modeling of cfDNA fragmentation using stochastic simulation, nucleosome organization, nuclease-specific cleavage preferences, and fragmentomics analysis.',

    tags: [
      'cfDNA',
      'ATAC-seq',
      'MNase-seq',
      'Stochastic simulation',
      'Optuna',
      'ABC-SMC'
    ],

    lang: 'Python',
    langColor: '#e15cff',
    link: 'https://github.com/armaitii/TRIMED',

    badge: 'Thesis',
    featured: true,
  },
  {
    title: 'GWAS Trait regulation analysis',

    desc:
      'Workflow for genetic associations between neuropsychiatric traits and cell-type-specific chromatin accessibility using GWAS summary statistics and stratified LD score regression.',

    tags: [
      'GWAS',
      'S-LDSC',
      'snATAC-seq',
      'Snakemake'
    ],

    lang: 'Python',
    langColor: '#e15cff',
    link: 'https://github.com/armaitii/PsychCellLDSC',
    featured: true,
  },  
  {
    title: 'Settle Up',
    desc:
      'A lightweight expense-settlement tool that simplifies shared expenses by calculating the minimum set of payments needed to settle balances.',

    tags: [
      'TypeScript',
      'algorithms',
      'React',
      'PostgreSQL'
    ],
    lang: 'TypeScript',
    langColor: '#37eeff',
    link: 'https://github.com/armaitii/Settle-up',
    featured: true,
  },  
  {
    title: 'Non-alcoholic Fatty Liver disease prediction',
    desc:
      'Machine learning project for disease prediction using transcriptomics data comparing multiple methods (SVM, Random Forest, Logistic regression, Neural Network).',

    tags: [
      'RNA-seq',
      'feature selection',
      'Machine learning',
      'Genetic Algorithm'
    ],
    lang: 'Python',
    langColor: '#37eeff',
    link: '',
    featured: false,
  },  
  {
    title: 'NGS analysis on Glioblastoma tumor and normal tissue',
    desc:
      'Project for finding patient specific cancer-causing mutations and designing a personalized liquid-biopsy panel for monitoring',

    tags: [
      'Galaxy',
      'variant calling',
      'Whole Exome Sequencing',
    ],
    lang: '',
    langColor: '',
    link: '',
    featured: false,
  },  
  {
    title: 'Protein engineering on Asparaginase',
    desc:
      'Exploring rational protein engineering techniques for the objective of enhancing the thermostability of Asparaginase.',

    tags: [
      'PyMOL',
      'DynaMUT',
      'Hotspot Wizard',
    ],
    lang: '',
    langColor: '',
    link: '',
    featured: false,
  },  
  {
    title: 'Portfolio',
    desc: 'The exact visual that runs behind this page. A ball does gradient descent while your cursor deforms the surface.',
    tags: ['three.js', 'WebGL'],
    lang: 'JavaScript',
    langColor: '#f1e05a',
    link: 'https://github.com/armaitii/armaitii.github.io',
    featured: false,
  },
];


export const SKILLS = [
  {
    group: 'Computational biology',
    items: [
      'Advanced Programming',
      'Bioinformatics',
      'Systems Biology',
      'Biostatistics',
      'Machine Learning'
    ]
  },

  {
    group: 'Genomics & molecular biology',
    items: [
      'Genetic Engineering',
      'Omics',
      'Nucleic Acid Technology',
      'Synthetic Biology',
      'Protein Engineering'
    ]
  },

  {
    group: 'Cellular & biomedical sciences',
    items: [
      'Cell & Tissue Culture',
      'Stem Cells',
      'Cellular & Molecular Immunology',
      'Personalized Medicine'
    ]
  },

  {
    group: 'Experimental methods',
    items: [
      'Molecular Biology Laboratory',
      'Mammalian Cell Culture',
      'Synchrotron Micro-CT',
      'Infrared Microspectroscopy',
      'X-ray Absorption Spectroscopy'
    ]
  },

];


export const MORE_ABOUT = {
  kicker: 'hobbies',
  title: 'More about me',
  paragraphs: [
    'In my free time I do martial arts, go swimming, craft with clays, and play the piano, or just read books while sipping coffee.',
    'I also love learning languages. Aside from English and French, I am learning Korean, Chinese, Japanese, Dutch, and German!',
  ],
};
