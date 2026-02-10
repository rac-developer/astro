export interface CV {
  basics: Basics;
  work: Work[];
  education: Education[];
  projects: Project[];
}

export interface Basics {
  name?: string;
  label?: string;
  image?: string;
  email?: string;
  phone?: string;
  url?: string;
  summary?: string;
  location?: {
    address: string;
    postalCode: string;
    city: string;
    countryCode: string;
    region: string;
  };
  profiles?: Profile[];
}

export interface Profile {
  network?: string;
  username?: string;
  url?: string;
}

export interface Work {
  name?: string;
  position?: string;
  url?: string;
  startDate?: string;
  endDate?: string | null;
  summary?: string;
  highlights?: string[];
}

export interface Education {
  institution?: string;
  url?: string;
  area?: string;
  studyType?: string;
  startDate?: string;
  endDate?: string | null;
  score?: string;
  courses?: string[];
}

export interface Project {
  name?: string;
  isActive?: boolean;
  description?: string;
  highlights?: string[];
  url?: string;
  github?: string;
  image?: string;
  startDate?: string;
  endDate?: string;
  skills?: string[];
}
