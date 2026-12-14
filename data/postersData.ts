// Tonative Data Academy capstone posters, shown on /services/data-academy/posters.
// Add new cohorts' posters here; the page sorts and filters by year.

export type Poster = {
  year: number
  title: string
  authors: string
  link: string
}

const postersData: Poster[] = [
  {
    year: 2026,
    title:
      'AgbeAI Cassava Speech: Curating an English and Yorùbá Speech Dataset for Agricultural Information',
    authors: 'Pleasant Hamilton, Salomon Diei',
    link: 'https://drive.google.com/file/d/1nuGWalucXOcsYGw0nyTGrYiFj42_z-kH/view',
  },
  {
    year: 2026,
    title: 'The Dholuo-Igbo Project',
    authors: 'Judith Auma, Onyekachi Ogbu',
    link: 'https://drive.google.com/file/d/1878Ai53Nz-nDsPQKw9hq-KwGQdLFtxAq/view',
  },
  {
    year: 2026,
    title: 'AfriScam: A Dataset of Scam and Fraud Messages from Kenya and Nigeria',
    authors: 'Tosin Amuda, Chanice Wanjiku Irungu',
    link: 'https://docs.google.com/presentation/d/1PB2Pd2pQ8_v16-nsMX2O0YADpKv48L5RT9Hg7_yUUos/view',
  },
  {
    year: 2026,
    title: 'Rukiga and Yoruba Short Text and Proverbs',
    authors: 'Nabasa Amos, Jesulewami Kupoluyi',
    link: 'https://drive.google.com/file/d/1gSNWZfyOt39e2h58CI0vKpZ1Ac9lVJ-F/view',
  },
  {
    year: 2026,
    title:
      'Documenting Owo: A Parallel Text Corpus of English, Standard Yorùbá and the Owo Dialect',
    authors: 'Samuel Akinwonmi, Nunsi Shiaki, Iyanu Adegun',
    link: 'https://drive.google.com/file/d/1pUuXSJqW7x5Wmkhz2NZyy75Yoe9MbxJZ/view',
  },
  {
    year: 2026,
    title: 'Translating Open Source Projects in KDE for Low-Resource Languages: Swahili and Yoruba',
    authors: 'Tejuswi Vaghjee',
    link: 'https://drive.google.com/file/d/18BUglbPJ2NN6t5uvdQLys0dWohtNEafk/view',
  },
  {
    year: 2026,
    title:
      'Yorùbá for Public Services: An English–Yorùbá Parallel Corpus of Nigerian Government Service Information',
    authors: 'Lawrence Bunmi Adewole, Oluwatoyin Bunmi Abiola, Tolani Grace Oluwatoki',
    link: 'https://drive.google.com/file/d/17kc_-a7jemGqBOsncVbGV4adBTvoYY15/view',
  },
  {
    year: 2026,
    title: 'Duala Language',
    authors: 'Victor Jayeoba',
    link: 'https://drive.google.com/file/d/1y-SxeN3USSAY-jYLIBrVe5oVkQ4JOFpu/view',
  },
]

export default postersData
