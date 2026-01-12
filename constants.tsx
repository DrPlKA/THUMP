
import { DTechCourse, Year } from './types';

export const MAJORS = [
  "Computer Science",
  "Biology",
  "Business Administration",
  "Psychology",
  "Engineering",
  "Digital Media",
  "Accounting",
  "Nursing",
  "Kinesiology",
  "Physics",
  "Art",
  "Mathematics",
  "Sociology",
  "Communications"
];

export const DTECH_COURSES: DTechCourse[] = [
  // English
  { id: 'eng1', title: 'English 1', discipline: 'English', teacher: 'Ms. Ayers', year: [Year.Freshman], isHonorsOptional: false, canBeCE: false, isRequired: true },
  { id: 'eng2', title: 'English 2', discipline: 'English', teacher: 'Ms. Allen', year: [Year.Sophomore], isHonorsOptional: true, canBeCE: false, isRequired: true },
  { id: 'eng3', title: 'English 3', discipline: 'English', teacher: 'Mr. Groh', year: [Year.Junior], isHonorsOptional: true, canBeCE: false, isRequired: true },
  { id: 'eng4', title: 'English 4', discipline: 'English', teacher: 'Mr. Pierce', year: [Year.Senior], isHonorsOptional: true, canBeCE: false, isRequired: true },
  // Social Science
  { id: 'eth', title: 'Ethnic Studies', discipline: 'Social Science', teacher: 'Ms. Efland', year: [Year.Freshman], isHonorsOptional: false, canBeCE: false, isRequired: true },
  { id: 'whist', title: 'World History', discipline: 'Social Science', teacher: 'Ms. O\'Horo', year: [Year.Sophomore], isHonorsOptional: false, canBeCE: false, isRequired: true },
  { id: 'ushist', title: 'US History', discipline: 'Social Science', teacher: 'Mr. Glickman', year: [Year.Junior], isHonorsOptional: true, canBeCE: true, isRequired: true },
  { id: 'ecogov', title: 'Economics and American Govt', discipline: 'Social Science', teacher: 'Mr. Lonneman', year: [Year.Senior], isHonorsOptional: false, canBeCE: true, isRequired: true },
  // Math
  { id: 'alg1', title: 'Algebra I', discipline: 'Math', teacher: 'Mr. McGowan', year: [Year.Freshman], isHonorsOptional: false, canBeCE: true, isRequired: true },
  { id: 'geom', title: 'Geometry', discipline: 'Math', teacher: 'Mr. Murthy', year: [Year.Freshman, Year.Sophomore], isHonorsOptional: true, canBeCE: true, isRequired: true },
  { id: 'alg2', title: 'Algebra II & Trig', discipline: 'Math', teacher: 'Mr. Silva', year: [Year.Sophomore, Year.Junior], isHonorsOptional: true, canBeCE: true, isRequired: true },
  { id: 'precalc', title: 'PreCalculus', discipline: 'Math', teacher: 'Ms. Atkinson', year: [Year.Junior, Year.Senior], isHonorsOptional: true, canBeCE: true, isRequired: true },
  { id: 'calc', title: 'Calculus', discipline: 'Math', teacher: 'Ms. Dy', year: [Year.Senior], isHonorsOptional: true, canBeCE: true, isRequired: true },
  { id: 'stats', title: 'Adv Statistics', discipline: 'Math', teacher: 'Ms. Mitra', year: [Year.Junior], isHonorsOptional: true, canBeCE: true, isRequired: true },
  { id: 'mathcs', title: 'Math for Computer Science', discipline: 'Math', teacher: 'Ms. Dy and Ms. Atkinson', year: [Year.Junior], isHonorsOptional: true, canBeCE: true, isRequired: true },
  // Lab Science
  { id: 'envsci', title: 'Environmental Science', discipline: 'Lab Science', teacher: 'Ms. Sabido', year: [Year.Freshman, Year.Sophomore], isHonorsOptional: false, canBeCE: false, isRequired: true },
  { id: 'chem', title: 'Chemistry', discipline: 'Lab Science', teacher: 'Staff', year: [Year.Sophomore, Year.Junior], isHonorsOptional: true, canBeCE: false, isRequired: true },
  { id: 'bio', title: 'Biology', discipline: 'Lab Science', teacher: 'Mr. Addicott', year: [Year.Freshman, Year.Sophomore], isHonorsOptional: true, canBeCE: true, isRequired: true },
  { id: 'phys', title: 'Advanced Physics', discipline: 'Lab Science', teacher: 'Mr. Geva', year: [Year.Junior, Year.Senior], isHonorsOptional: true, canBeCE: true, isRequired: true },
  { id: 'engr', title: 'Engineering', discipline: 'Lab Science', teacher: 'Mr. Brock', year: [Year.Senior], isHonorsOptional: false, canBeCE: false, isRequired: true },
  // World Language
  { id: 'span1', title: 'Spanish 1', discipline: 'World Language', teacher: 'Mr. Schneider', year: [Year.Freshman], isHonorsOptional: false, canBeCE: true, isRequired: true },
  { id: 'span2', title: 'Spanish 2', discipline: 'World Language', teacher: 'Mr. Olaya-Pardo', year: [Year.Sophomore], isHonorsOptional: false, canBeCE: true, isRequired: true },
  { id: 'span3', title: 'Spanish 3', discipline: 'World Language', teacher: 'Mr. Schneider', year: [Year.Junior], isHonorsOptional: false, canBeCE: true, isRequired: true },
  { id: 'span4', title: 'Spanish 4', discipline: 'World Language', teacher: 'Mr. Schneider', year: [Year.Senior], isHonorsOptional: false, canBeCE: true, isRequired: true },
  // Design Lab
  { id: 'fdt', title: 'Foundations in Design Thinking', discipline: 'Design Lab', teacher: 'Mr. Silva', year: [Year.Freshman], isHonorsOptional: false, canBeCE: false, isRequired: true },
  { id: 'codesign', title: 'CoDesigners', discipline: 'Design Lab', teacher: 'Mr. Cady', year: [Year.Sophomore], isHonorsOptional: true, canBeCE: false, isRequired: true },
  { id: 'gamedesign', title: 'Game Design', discipline: 'Design Lab', teacher: 'Mr. Addicott', year: [Year.Junior, Year.Senior], isHonorsOptional: false, canBeCE: false, isRequired: true },
  { id: 'idm', title: 'Innovation Diploma', discipline: 'Design Lab', teacher: 'Mr. McGowan/Mr. Groh/Ms. O\'Horo', year: [Year.Junior], isHonorsOptional: false, canBeCE: false, isRequired: true },
  // VPA
  { id: 'vpa', title: 'Intro to Visual Arts', discipline: 'VPA', teacher: 'Mr. Bam', year: [Year.Sophomore], isHonorsOptional: false, canBeCE: true, isRequired: true },
];
