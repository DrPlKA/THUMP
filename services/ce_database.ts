
import { CECourse } from '../types';

export const CE_DATABASE: CECourse[] = [
  // Skyline College (Extracted from OCR)
  { id: 'sky-30006', crn: '30006', title: 'ACTG 100: Accounting Procedures', college: 'Skyline', professor: 'Fang, Ling', textbookCost: 45, graduationRequirement: false, availableSeats: 15, totalSeats: 35, rmpDifficulty: 3.1, reviewCount: 12, status: 'Open', tags: ['Accounting', 'Business'] },
  { id: 'sky-30009', crn: '30009', title: 'ACTG 121: Financial Accounting', college: 'Skyline', professor: 'Viertel, Clayton Tony', textbookCost: 110, graduationRequirement: false, availableSeats: 8, totalSeats: 40, rmpDifficulty: 4.2, reviewCount: 28, status: 'Open', tags: ['Accounting', 'Business'] },
  { id: 'sky-49092', crn: '49092', title: 'ADMJ 100: Intro to Criminal Justice', college: 'Skyline', professor: 'Phipps, Kevin Edmund', textbookCost: 30, graduationRequirement: true, availableSeats: 20, totalSeats: 45, rmpDifficulty: 2.5, reviewCount: 15, status: 'Open', tags: ['Social Science', 'Justice'] },
  { id: 'sky-46711', crn: '46711', title: 'ANTH 125: Biological Anthropology', college: 'Skyline', professor: 'Cecil, Charles L.', textbookCost: 55, graduationRequirement: true, availableSeats: 5, totalSeats: 35, rmpDifficulty: 3.8, reviewCount: 42, status: 'Open', tags: ['Science', 'Anthropology'] },
  { id: 'sky-36803', crn: '36803', title: 'ART 101: History of Western Art I', college: 'Skyline', professor: 'Zarur, Kathy Yusuf', textbookCost: 0, graduationRequirement: true, availableSeats: 12, totalSeats: 30, rmpDifficulty: 2.9, reviewCount: 18, status: 'Open', tags: ['Art', 'VPA'] },
  { id: 'sky-42794', crn: '42794', title: 'ART 204: Drawing I', college: 'Skyline', professor: 'Artola, Aya Ishibashi', textbookCost: 25, graduationRequirement: true, availableSeats: 10, totalSeats: 25, rmpDifficulty: 3.4, reviewCount: 10, status: 'Open', tags: ['Art', 'VPA'] },
  { id: 'sky-48166', crn: '48166', title: 'ASL 100: American Sign Language I', college: 'Skyline', professor: 'Cheung, Michael Ping Shin', textbookCost: 65, graduationRequirement: true, availableSeats: 0, totalSeats: 30, rmpDifficulty: 4.5, reviewCount: 55, status: 'Waitlist', tags: ['Language', 'ASL'] },

  // College of San Mateo (Extracted from OCR)
  { id: 'csm-31612', crn: '31612', title: 'ACTG 131: Managerial Accounting', college: 'CSM', professor: 'Cabrera, Leonor Marie', textbookCost: 95, graduationRequirement: false, availableSeats: 14, totalSeats: 40, rmpDifficulty: 3.9, reviewCount: 33, status: 'Open', tags: ['Accounting', 'Business'] },
  { id: 'csm-40200', crn: '40200', title: 'ADMJ 102: Principles & Procedures of CJS', college: 'CSM', professor: 'Singh, Kulvindar K', textbookCost: 40, graduationRequirement: true, availableSeats: 25, totalSeats: 45, rmpDifficulty: 2.2, reviewCount: 9, status: 'Open', tags: ['Social Science', 'Justice'] },
  { id: 'csm-45516', crn: '45516', title: 'ANTH 125: Biological Anthropology', college: 'CSM', professor: 'Titus, Michele Diane', textbookCost: 60, graduationRequirement: true, availableSeats: 18, totalSeats: 45, rmpDifficulty: 3.5, reviewCount: 22, status: 'Open', tags: ['Science', 'Anthropology'] },
  { id: 'csm-32636', crn: '32636', title: 'OCEN 100: Oceanography', college: 'CSM', professor: 'Wiese, Katryn', textbookCost: 0, graduationRequirement: true, availableSeats: 10, totalSeats: 50, rmpDifficulty: 4.0, reviewCount: 88, status: 'Open', tags: ['Science', 'Earth Science'] },
  { id: 'csm-32645', crn: '32645', title: 'PHIL 100: Introduction to Philosophy', college: 'CSM', professor: 'Ball, Jeremy Clarence', textbookCost: 20, graduationRequirement: true, availableSeats: 5, totalSeats: 35, rmpDifficulty: 4.1, reviewCount: 61, status: 'Open', tags: ['Humanities', 'Social Science'] },
  { id: 'csm-31482', crn: '31482', title: 'PSYC 100: Introduction to Psychology', college: 'CSM', professor: 'Smith, Ami L', textbookCost: 50, graduationRequirement: true, availableSeats: 0, totalSeats: 45, rmpDifficulty: 3.3, reviewCount: 120, status: 'Waitlist', tags: ['Social Science', 'Psychology'] },
  { id: 'csm-48968', crn: '48968', title: 'STAT C1000: Introduction to Statistics', college: 'CSM', professor: 'Meng, Hongyan', textbookCost: 75, graduationRequirement: true, availableSeats: 12, totalSeats: 40, rmpDifficulty: 4.4, reviewCount: 45, status: 'Open', tags: ['Math', 'Statistics'] },

  // Canada College (Extracted from OCR)
  { id: 'can-39309', crn: '39309', title: 'ACTG 131: Managerial Accounting', college: 'Cañada', professor: 'Fang, Ling', textbookCost: 105, graduationRequirement: false, availableSeats: 10, totalSeats: 35, rmpDifficulty: 3.1, reviewCount: 12, status: 'Open', tags: ['Accounting', 'Business'] },
  { id: 'can-43569', crn: '43569', title: 'ANTH 110: Cultural Anthropology', college: 'Cañada', professor: 'Marshall, Jessica Anne', textbookCost: 45, graduationRequirement: true, availableSeats: 22, totalSeats: 45, rmpDifficulty: 2.8, reviewCount: 19, status: 'Open', tags: ['Social Science', 'Anthropology'] },
  { id: 'can-30846', crn: '30846', title: 'ARCH 110: Interior Architect. Drafting', college: 'Cañada', professor: 'Torres, Elsa', textbookCost: 85, graduationRequirement: false, availableSeats: 5, totalSeats: 25, rmpDifficulty: 4.3, reviewCount: 14, status: 'Open', tags: ['Art', 'Design'] },
  { id: 'can-40632', crn: '40632', title: 'ART 104: History of Modern Art', college: 'Cañada', professor: 'Erickson, Denise S', textbookCost: 0, graduationRequirement: true, availableSeats: 15, totalSeats: 30, rmpDifficulty: 3.7, reviewCount: 25, status: 'Open', tags: ['Art', 'VPA'] },
  { id: 'can-41477', crn: '41477', title: 'PHYS 260: Physics with Calculus II', college: 'Cañada', professor: 'Kumar, Traptilisa', textbookCost: 130, graduationRequirement: true, availableSeats: 2, totalSeats: 20, rmpDifficulty: 4.8, reviewCount: 30, status: 'Open', tags: ['Science', 'Physics'] },
  { id: 'can-48231', crn: '48231', title: 'CHEM 220: General Chemistry II', college: 'Cañada', professor: 'Parker, Anjana Mitra', textbookCost: 120, graduationRequirement: true, availableSeats: 0, totalSeats: 24, rmpDifficulty: 4.6, reviewCount: 52, status: 'Closed', tags: ['Science', 'Chemistry'] },
  { id: 'can-45492', crn: '45492', title: 'MATH 225: Path to Calculus', college: 'Cañada', professor: 'Monarres, David Matthew', textbookCost: 90, graduationRequirement: true, availableSeats: 8, totalSeats: 35, rmpDifficulty: 3.5, reviewCount: 18, status: 'Open', tags: ['Math'] },
];

export const COMMON_SUBSTITUTIONS = [
  { ceKeyword: 'ENGL 100', dtechId: 'eng4', label: 'English 4 Substitute' },
  { ceKeyword: 'HIST 201', dtechId: 'ushist', label: 'US History Substitute' },
  { ceKeyword: 'MATH 251', dtechId: 'calc', label: 'Calculus Substitute' },
  { ceKeyword: 'STAT', dtechId: 'stats', label: 'Adv Statistics Substitute' },
  { ceKeyword: 'SPAN', dtechId: 'span3', label: 'Spanish Substitute' },
  { ceKeyword: 'PSYC 100', dtechId: 'ecogov', label: 'Elective Credit' },
  { ceKeyword: 'ART 101', dtechId: 'vpa', label: 'VPA Substitute' },
  { ceKeyword: 'CIS 110', dtechId: 'gamedesign', label: 'Major Prep' },
];
