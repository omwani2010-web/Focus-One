
export type NoteCategory = 'Important' | 'Later' | 'Not needed';

export interface Note {
  id: string;
  content: string;
  category: NoteCategory;
  createdAt: number;
}

export interface Priority {
  id: string;
  text: string;
  completed: boolean;
}

export interface SummaryResult {
  summary: string;
  keyPoints: string[];
  takeaway: string;
}

export interface UserProfile {
  stressTrigger: string;
  workType: string;
  distractionTime: string;
}

export interface DecomposedStressor {
  tinySteps: string[];
  firstAction: string;
  encouragement: string;
}
