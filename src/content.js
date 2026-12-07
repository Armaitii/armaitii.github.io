
export const PROFILE = {
  name: 'Armita Hoda',
  shortName: 'Can you make the ball fall? :]',
  initials: 'AR',
  role: 'Biotechnology | Computational Biology | Epigenetics',
  education: "Master's degree Department of Biotechnology · University of Tehran",

  lede: 'Interested in understanding more about chromatin organization and gene regulation. Exploring through computational biology, epigenomics, and mechanistic modelling.',

  about: [
    'I have a background in biotechnology and computational biology, with a growing interest in the epigenetic mechanisms underlying disease.',
    'My research interests center on how regulatory mechanisms shape cellular phenotypes and how understanding these processes can provide insights into disease mechanisms and potential therapeutic strategies.',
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
    title: 'TRIMED: Epigenome-aware modelling of cfDNA fragmentation',

    desc:
      'Thesis: Epigenome-aware modeling of cell-free DNA fragmentation using stochastic simulation, nucleosome organization, nuclease-specific cleavage preferences, and fragmentomics analysis.',

    tags: [
      'cfDNA',
      'ATAC-seq',
      'MNase-seq',
      'Stochastic simulation',
      'Optuna'
    ],

    lang: 'Python',
    langColor: '#e15cff',
    link: 'https://github.com/armaitii/TRIMED',

    badge: 'Thesis',
    featured: true,
  },
  {
    title: 'Cell-type-specific heritability enrichment',

    desc:
      'Workflow for the analysis of cell-type-specific heritability enrichment for neuropsychiatric traits using GWAS summary statistics, single-nucleus ATAC-seq annotations, and stratified LD score regression.',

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
      'Compared machine learning approaches for predicting NAFLD status from transcriptomic data, incorporating feature selection and model evaluation.',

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
    title: 'Somatic variant analysis in glioblastoma',
    desc:
      'NGS analysis project for identifying and prioritizing candidate somatic variants and designing a personalized liquid-biopsy panel for monitoring',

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
    title: 'Computational protein engineering of asparaginase',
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
    'In my free time I enjoy martial arts, swimming, crafting with clay, and playing the piano, or just reading books while sipping coffee.',
    'I also love learning languages. Besides English and French, I am learning Korean, Chinese, Japanese, Dutch, and German!',
  ],
};
