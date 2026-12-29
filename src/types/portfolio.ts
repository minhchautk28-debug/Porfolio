export type PageRoute =
  | { view: 'intro' }
  | { view: 'projects' }
  | { view: 'assignment'; id: number }
  | { view: 'summary' };

export interface EvidenceImage {
  id: string;
  src: string;
  caption: string;
  isLocalUpload?: boolean;
}

export interface EvidencePdf {
  url: string;
  title: string;
  fileName?: string;
  isBlobSession?: boolean;
}

export interface EvidenceLink {
  id: string;
  title: string;
  platform: string;
  url: string;
}

export interface AssignmentContent {
  id: number;
  numberLabel: string;
  title: string;
  topic: string;
  imageSrc: string | null;
  imageAlt: string;
  objective: string;
  process: string;
  outcome: string;
  lessonsLearned: string;
  images: EvidenceImage[];
  pdf: EvidencePdf | null;
  links: EvidenceLink[];
}

export interface IntroContent {
  portraitSrc: string;
  portraitCaption: string;
  aboutMe: string;
  learningGoalKnowledge: string;
  learningGoalSkills: string;
  learningGoalAttitude: string;
  portfolioPurpose: string;
}

export interface SummarySkillItem {
  assignmentId: number;
  label: string;
  topic: string;
  completed: boolean;
  reflection: string;
}

export interface SummaryContent {
  skillsOverview: string;
  skillItems: SummarySkillItem[];
  experiences: string;
  challenges: string;
  shortTermGoals: string;
  longTermGoals: string;
}

export interface PortfolioData {
  profile: {
    fullName: string;
    studentId: string;
    university: string;
    className: string;
    portfolioTitle: string;
    courseName: string;
  };
  intro: IntroContent;
  assignments: AssignmentContent[];
  summary: SummaryContent;
  updatedAt: string | null;
}
