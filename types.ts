
export enum Year {
  Freshman = 'Freshman',
  Sophomore = 'Sophomore',
  Junior = 'Junior',
  Senior = 'Senior'
}

export enum Semester {
  Fall = 'Fall',
  Spring = 'Spring'
}

export enum Status {
  Ongoing = 'Ongoing',
  Planned = 'Planned'
}

export interface DTechCourse {
  id: string;
  title: string;
  discipline: string;
  teacher: string;
  year: Year[];
  isHonorsOptional: boolean;
  canBeCE: boolean;
  isRequired: boolean;
}

export interface CECourse {
  id: string;
  crn: string;
  title: string;
  college: string;
  professor: string;
  textbookCost: number;
  graduationRequirement: boolean;
  availableSeats: number;
  totalSeats: number;
  rmpDifficulty?: number;
  reviewCount: number;
  status: string;
  tags: string[];
}

export interface StudentPlan {
  year: Year;
  semester: Semester;
  status: Status;
  major: string;
  courses: (DTechCourse | CECourse)[];
}
