export interface Job {
  company: string;
  title: string;
  dates: string;
  highlights: string[];
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export interface ResumeData {
  full_name: string;
  email: string;
  phone: string;
  linkedin: string;
  summary: string;
  work_experience: Job[];
  education: Education[];
  skills: string;
}

export interface ProcessingStatus {
  step: 'idle' | 'processing' | 'complete' | 'error';
  message?: string;
}