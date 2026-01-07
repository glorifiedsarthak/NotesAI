
export interface Chapter {
  id: string;
  title: string;
  description?: string;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  chapters: Chapter[];
}

export interface NoteContent {
  subject: string;
  chapter: string;
  content: string;
  lastUpdated: string;
}
