export type UserRole = 'Faculty' | 'HOD' | 'Admin';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  department: string;
  designation: string;
  avatarUrl: string;
}

export type BloomLevel =
  | 'Remember'
  | 'Understand'
  | 'Apply'
  | 'Analyze'
  | 'Evaluate'
  | 'Create';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export type QuestionType = 'Theory' | 'Numerical' | 'Scenario-based';

export type MarkValue = 1 | 2 | 8 | 10 | 16;

export type QuestionStatus = 'Approved' | 'Pending Review' | 'Draft';

export interface TopicItem {
  id: string;
  title: string;
  subtopics: string[];
  hours: number;
  courseOutcome: string;
}

export interface UnitItem {
  id: string;
  number: number;
  title: string;
  weightagePercent: number;
  topics: TopicItem[];
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  shortName: string;
  semester: number;
  credits: number;
  department: string;
  coordinator: string;
  syllabusStatus: 'Analyzed' | 'Pending Analysis';
  units: UnitItem[];
}

export type DocumentCategory =
  | 'Syllabus PDF'
  | 'Previous Question Paper'
  | 'Lecture Notes';

export interface UploadedDocument {
  id: string;
  fileName: string;
  category: DocumentCategory;
  subjectId: string;
  uploadedBy: string;
  uploadedAt: string;
  fileSize: string;
  pages: number;
  status: 'Analyzed' | 'Ready' | 'Processing';
  extractedTopicsCount?: number;
}

export interface RubricPoint {
  step: string;
  marks: number;
}

export interface QuestionItem {
  id: string;
  subjectId: string;
  unitId: string;
  unitNumber: number;
  topicName: string;
  marks: MarkValue;
  difficulty: DifficultyLevel;
  bloomLevel: BloomLevel;
  questionType: QuestionType;
  prompt: string;
  answerKey: string;
  rubric: RubricPoint[];
  status: QuestionStatus;
  diversityScore: number;
  createdBy: string;
  createdAt: string;
  usageCount: number;
  courseOutcome: string;
}

export interface ExamPatternSection {
  id: string;
  label: string;
  title: string;
  questionCount: number;
  marksPerQuestion: MarkValue;
  hasChoice: boolean;
  choiceNote?: string;
}

export interface ExamPattern {
  id: string;
  name: string;
  examType: 'End-Semester' | 'Mid-Semester' | 'Internal Assessment';
  totalMarks: number;
  durationMinutes: number;
  instructions: string[];
  sections: ExamPatternSection[];
  isDefault?: boolean;
}

export interface ExamPaperSectionInstance {
  sectionId: string;
  label: string;
  title: string;
  marksPerQuestion: MarkValue;
  targetCount: number;
  questionIds: string[];
}

export interface ExamPaper {
  id: string;
  title: string;
  subjectId: string;
  patternId: string;
  academicTerm: string;
  examDate: string;
  durationMinutes: number;
  totalMarks: number;
  instructions: string[];
  sections: ExamPaperSectionInstance[];
  status: 'Finalized' | 'Draft';
  createdAt: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  designation: string;
  assignedSubjectIds: string[];
  questionsAuthored: number;
  status: 'Active' | 'On Leave';
}

export interface ActivityLogItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  category: 'generation' | 'approval' | 'upload' | 'paper';
}

export type NavPage =
  | 'dashboard'
  | 'subjects'
  | 'upload'
  | 'analysis'
  | 'generator'
  | 'question-bank'
  | 'paper-builder'
  | 'answer-keys'
  | 'analytics'
  | 'admin';
