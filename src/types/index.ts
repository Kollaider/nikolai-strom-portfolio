export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  telegram: string;
  github: string;
  linkedin: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  achievements?: string[];
  techStack?: string | string[];
  teamSize?: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  description?: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  summary: string;
  contact: ContactInfo;
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  languages: string[];
  hobbies: string[];
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}
