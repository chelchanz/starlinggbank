export type ViewId =
  | 'judul'
  | 'pendahuluan'
  | 'teori'
  | 'pembahasan'
  | 'kesimpulan-dan-saran'
  | 'sumber';

export interface NavItem {
  id: ViewId;
  label: string;
  mobileLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'judul', label: 'Judul', mobileLabel: '1. Judul' },
  { id: 'pendahuluan', label: 'Pendahuluan', mobileLabel: '2. Pendahuluan' },
  { id: 'teori', label: 'Teori', mobileLabel: '3. Teori' },
  { id: 'pembahasan', label: 'Pembahasan', mobileLabel: '4. Pembahasan' },
  {
    id: 'kesimpulan-dan-saran',
    label: 'Kesimpulan dan Saran',
    mobileLabel: '5. Kesimpulan dan Saran',
  },
  { id: 'sumber', label: 'Sumber', mobileLabel: '6. Sumber' },
];

export const HERO_BG_IMAGE = '/assets/aistudio/image_8d320d2e.png';

export const HERO_BG_FALLBACK = '/assets/aistudio/image_8d320d2e.png';

export const SECTION_BG_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAqA8gtnPjzbENCKXqEDVF1IJUOmZrfkaUeoEzxvjPc4XfKPSM0rnGSl8ZGIggJoisiBQ63PqK9yH4gCslOp5qs9O1P_nGUwgyjnwr9PiOaIRDWv4ACQfm6MMZqUBVP02CqVo7ie8T6_paKEMK0crFS0KOuVn9ebRMwWTVjP6pT6DhKke6c2w2hRYYaShzq0C8Jfcx7sBGFV49czzy_RoH9JBTuY-ZFvPW7j2tXKEhWhf9Aaxf5_Yf5-w';

export const SECTION_BG_FALLBACK =
  '/src/assets/images/section_architectural_light_1796718517305.jpg';

export interface TeamMember {
  name: string;
  nim: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Felicia Larissa Jonathan', nim: '322410005' },
  { name: 'Michelle Angelina Chandra', nim: '322410012' },
  { name: 'Monica Clarista Gracianna', nim: '322410014' },
];

export interface PdfDocument {
  id: string;
  title: string;
  subtitle: string;
  authorYear: string;
  pages: string;
  publisher: string;
  fileUrl?: string;
  citation: string;
  keyPoints: string[];
  excerpt: string;
}

export const TEORI_1_PDFS: PdfDocument[] = [
  {
    id: 'banking-on-it',
    title: 'Banking On It',
    subtitle:
      'How I Disrupted an Industry and Changed the Way We Manage Our Money For Ever',
    authorYear: 'Anne Boden (2021)',
    pages: '29 hlm',
    publisher: 'Penguin Business',
    fileUrl: '/assets/aistudio/9780241453599-sample_5a6c6f03.pdf',
    citation:
      'Boden, A. (2021). Banking On It: How I Disrupted an Industry and Changed the Way We Manage Our Money For Ever. London: Penguin Business.',
    keyPoints: [
      'Pengalaman Anne Boden di industri perbankan konvensional yang memperlihatkan proses layanan yang kurang efisien dan belum sepenuhnya berorientasi pada nasabah.',
      'Inisiatif Process Reinvention di AIB yang menyederhanakan pembukaan rekening dan pengajuan kredit secara online.',
      'Pemikiran tersebut menjadi salah satu landasan dalam membangun Starling Bank sebagai bank digital.',
    ],
    excerpt:
      'Sumber rujukan utama mengenai latar belakang pendirian Starling Bank oleh Anne Boden.',
  },
  {
    id: 'cloud-native-transformation',
    title: 'Cloud Native Transformation',
    subtitle: 'Practical Patterns for Innovation (Bab 14: Building a Bank in a Year)',
    authorYear: 'Reznik, Dobson, & Gienow (2019)',
    pages: '54 hlm',
    publisher: "O'Reilly Media",
    fileUrl: '/assets/aistudio/preview-9781492048879_A49444673_ef4e9463.pdf',
    citation:
      "Reznik, P., Dobson, J., & Gienow, M. (2019). Cloud Native Transformation: Practical Patterns for Innovation (Bab 14 oleh G. Hawkins). Sebastopol: O'Reilly Media.",
    keyPoints: [
      'Ditulis oleh Greg Hawkins, mantan CTO Starling Bank periode 2016–2018.',
      'Pembangunan full-stack banking system dari awal dengan pendekatan cloud-native.',
      'Mencakup arsitektur sistem, continuous delivery, pendekatan You Build It, You Run It, serta resilient architecture.',
    ],
    excerpt:
      'Studi kasus pembangunan infrastruktur sistem perbankan Starling Bank secara terintegrasi di cloud.',
  },
];

export const TEORI_2_PDFS: PdfDocument[] = [
  {
    id: 'factors-affecting-neobanks',
    title: 'Factors Affecting Neobanks Sustainability',
    subtitle: 'Neobank dan Keberlanjutan Perbankan Digital',
    authorYear: 'Zoran Temelkov (2022)',
    pages: '10 hlm',
    publisher: 'Journal of Economics',
    fileUrl:
      '/assets/aistudio/milamitreva__Factors_affecting_neobanks_sustainability_and_0629a78c.pdf',
    citation:
      'Temelkov, Z. (2022). Factors affecting neobanks sustainability and development. Journal of Economics, 7(1), 1–10.',
    keyPoints: [
      'Neobank menjalankan aktivitas perbankan tanpa kantor fisik melalui aplikasi seluler maupun desktop.',
      'Menawarkan kemudahan akses, proses layanan lebih cepat, biaya operasional efisien, dan orientasi kebutuhan nasabah.',
      'Mencantumkan Starling Bank sebagai salah satu neobank asal Inggris yang didirikan pada tahun 2014.',
    ],
    excerpt:
      'Referensi konsep neobank dan posisi Starling Bank sebagai bank digital dari Inggris.',
  },
  {
    id: 'early-days-neobanks-europe',
    title: 'The Early Days of Neobanks in Europe',
    subtitle: 'Teknologi Operasional dan Ekosistem Open Banking',
    authorYear: 'Citterio, Marques, & Tanda (2025)',
    pages: '47 hlm',
    publisher: 'Journal of Financial Services Research',
    fileUrl: '/assets/aistudio/s10693-024-00433-x_66490b3b.pdf',
    citation:
      'Citterio, A., Marques, B. P., & Tanda, A. (2025). The Early Days of Neobanks in Europe: Identification, Performance, and Riskiness. Journal of Financial Services Research, 68, 153–199.',
    keyPoints: [
      'Menyediakan layanan perbankan bagi nasabah individu maupun usaha kecil dan menengah (UKM).',
      'Infrastruktur berbasis cloud melalui Amazon Web Services (AWS) dan analisis AI/ML dengan Google BigQuery.',
      'Menerapkan Open Banking API bersama mitra seperti Moneybox, SumUp, Currencycloud, dan Vitesse.',
    ],
    excerpt:
      'Penelitian mengenai infrastruktur digital dan kolaborasi mitra pada operasional Starling Bank.',
  },
];

export interface TimelineMilestone {
  step: string;
  year: string;
  title: string;
  description: string;
  positionPct: number;
  accent: 'primary' | 'secondary' | 'tertiary' | 'success';
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    step: '01',
    year: '2014',
    title: 'Pendirian Bank',
    description: 'Didirikan oleh Anne Boden',
    positionPct: 4,
    accent: 'primary',
  },
  {
    step: '02',
    year: 'Juli 2016',
    title: 'Izin Perbankan',
    description: 'Memperoleh izin perbankan',
    positionPct: 55.1,
    accent: 'secondary',
  },
  {
    step: '03',
    year: 'Mei 2017',
    title: 'Rekening Pribadi',
    description: 'Meluncurkan rekening pribadi melalui aplikasi',
    positionPct: 72,
    accent: 'tertiary',
  },
  {
    step: '04',
    year: 'Maret 2018',
    title: 'Rekening Bisnis',
    description: 'Meluncurkan rekening bisnis',
    positionPct: 89.3,
    accent: 'success',
  },
];

export type SourceCategory = 'berita' | 'jurnal' | 'buku';

export interface SourceLink {
  number: number;
  category: SourceCategory;
  title: string;
  publisher: string;
  citation?: string;
  url?: string;
}

export const SOURCE_LINKS: SourceLink[] = [
  {
    number: 1,
    category: 'berita',
    title: 'Starling turns to UK sovereign cloud to develop banking AI model',
    publisher: 'FinTech Global',
    url: 'https://fintech.global/2026/10/15/starling-turns-to-uk-sovereign-cloud-to-develop-banking-ai-model/',
  },
  {
    number: 2,
    category: 'berita',
    title: 'Starling launches agentic AI assistant for business',
    publisher: 'FF News',
    url: 'https://ffnews.com/news/starling-bank-starling-launches-agentic-ai-assistant-for-business-a191ef3a',
  },
  {
    number: 3,
    category: 'berita',
    title: 'Starling Bank adds AI-powered skills to customer-facing chatbot',
    publisher: 'Computer Weekly',
    url: 'https://www.computerweekly.com/news/366648785/Starling-Bank-adds-AI-powered-skills-to-customer-facing-chatbot',
  },
  {
    number: 4,
    category: 'berita',
    title: 'Starling launches AI tool for scam monitoring',
    publisher: 'Finextra',
    url: 'https://www.finextra.com/newsarticle/46824/starling-launches-ai-tool-for-scam-monitoring',
  },
  {
    number: 5,
    category: 'berita',
    title: "UK's Starling signs software deal with Canada's Tangerine, plans 100 hires",
    publisher: 'Reuters',
    url: 'https://www.reuters.com/business/finance/uks-starling-signs-software-deal-with-canadas-tangerine-plans-100-hires-2025-11-04/',
  },
  {
    number: 6,
    category: 'berita',
    title: 'Starling Luncurkan AI Asisten Agentic untuk Perbankan Modern',
    publisher: 'Telset.id',
    url: 'https://telset.id/news/ai/starling-luncurkan-ai-asisten-agentic-untuk-perbankan-modern',
  },
  {
    number: 7,
    category: 'berita',
    title: 'Starling UK sovereign cloud for AI model',
    publisher: 'Computing',
    url: 'https://www.computing.co.uk/feature/2026/starling-uk-sovereign-cloud-for-ai-model',
  },
  {
    number: 8,
    category: 'berita',
    title:
      'Starling delivers fifth year of profitability and accelerates global growth strategy',
    publisher: 'Starling Bank News',
    url: 'https://www.starlingbank.com/news/starling-delivers-fifth-year-of-profitability-and-accelerates-global-growth-strategy/',
  },
  {
    number: 9,
    category: 'berita',
    title:
      "Starling Bank to train transactional foundation model on Civo's UK sovereign cloud platform",
    publisher: 'Data Center Dynamics',
    url: 'https://www.datacenterdynamics.com/en/news/starling-bank-to-train-transactional-foundation-model-on-civos-uk-sovereign-cloud-platform/',
  },
  {
    number: 10,
    category: 'berita',
    title: 'Starling launches agentic AI assistant for business',
    publisher: 'Starling Bank News',
    url: 'https://www.starlingbank.com/news/starling-launches-agentic-ai-assistant-for-business/',
  },
  {
    number: 11,
    category: 'berita',
    title:
      "We've removed the biggest barrier to customer AI adoption: Starling Bank AI boss on agentic AI",
    publisher: 'TechRadar Pro',
    url: 'https://www.techradar.com/pro/weve-removed-the-biggest-barrier-to-customer-ai-adoption-writers-block-starling-bank-ai-boss-on-why-agentic-ai-could-be-the-key-to-help-customers-manage-their-money-better',
  },
  {
    number: 12,
    category: 'berita',
    title: 'Starling says no plans to pursue EU bank license, focus on Engine',
    publisher: 'CNBC',
    url: 'https://www.cnbc.com/2024/06/05/starling-says-no-plans-to-pursue-eu-bank-license-focus-on-engine.html',
  },
  {
    number: 13,
    category: 'berita',
    title: 'Starling launches AI smart tools for personalised banking',
    publisher: 'FinTech Magazine',
    url: 'https://fintechmagazine.com/news/starling-launches-ai-smart-tools-for-personalised-banking',
  },
  {
    number: 14,
    category: 'berita',
    title: 'Starling Bank pushes for growth with new brand platform',
    publisher: 'FinTech Alliance',
    url: 'https://fintech-alliance.com/news-insights/article/starling-bank-pushes-for-growth-with-new-brand-platform',
  },
  {
    number: 15,
    category: 'berita',
    title:
      'Starling achieves record pricing debut bond, international investors oversubscribe',
    publisher: 'Financial IT',
    url: 'https://financialit.net/news/investment/starling-achieves-record-pricing-debut-bond-international-investors-oversubscribe',
  },
  {
    number: 16,
    category: 'jurnal',
    title: 'Factors affecting neobanks sustainability and development',
    publisher: 'Journal of Economics · Zoran Temelkov (2022)',
    citation:
      'Temelkov, Z. (2022). Factors affecting neobanks sustainability and development. Journal of Economics, 7(1), 1–10.',
    url: '/assets/aistudio/milamitreva__Factors_affecting_neobanks_sustainability_and_0629a78c.pdf',
  },
  {
    number: 17,
    category: 'jurnal',
    title:
      'The Early Days of Neobanks in Europe: Identification, Performance, and Riskiness',
    publisher:
      'Journal of Financial Services Research · Citterio, Marques, & Tanda (2025)',
    citation:
      'Citterio, A., Marques, B. P., & Tanda, A. (2025). The Early Days of Neobanks in Europe: Identification, Performance, and Riskiness. Journal of Financial Services Research, 68, 153–199.',
    url: '/assets/aistudio/s10693-024-00433-x_66490b3b.pdf',
  },
  {
    number: 18,
    category: 'buku',
    title:
      'Banking On It: How I Disrupted an Industry and Changed the Way We Manage Our Money For Ever',
    publisher: 'Penguin Business · Anne Boden (2021)',
    citation:
      'Boden, A. (2021). Banking On It: How I Disrupted an Industry and Changed the Way We Manage Our Money For Ever. London: Penguin Business.',
    url: '/assets/aistudio/9780241453599-sample_5a6c6f03.pdf',
  },
  {
    number: 19,
    category: 'buku',
    title:
      'Cloud Native Transformation: Practical Patterns for Innovation (Bab 14: Building a Bank in a Year)',
    publisher: "O'Reilly Media · Reznik, Dobson, & Gienow (2019)",
    citation:
      "Reznik, P., Dobson, J., & Gienow, M. (2019). Cloud Native Transformation: Practical Patterns for Innovation (Bab 14 oleh G. Hawkins). Sebastopol: O'Reilly Media.",
    url: '/assets/aistudio/preview-9781492048879_A49444673_ef4e9463.pdf',
  },
];
