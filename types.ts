
export interface BaseContentItem {
  label?: string; // e.g., "Main Aim", "Instructions"
}

export interface StandardContentItem extends BaseContentItem {
  type: 'heading' | 'subheading' | 'text' | 'list' | 'note';
  en: string;
  ru?: string;
  uz?: string;
}

export interface GapFillSegment {
  text: string;
  isGap?: boolean;
  correctAnswer?: string;
}

export interface GapFillContentItem extends BaseContentItem {
  type: 'gap-fill';
  instruction: string;
  parts: GapFillSegment[];
  options: string[];
}

export type contentItem = StandardContentItem | GapFillContentItem;

export interface SlideData {
  id: number;
  title: string;
  duration: string;
  content: contentItem[];
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
  timeLimit: number;
  pointsMultiplier?: number; // 1 or 2
}

export interface KahootQuizSet {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

// --- STUDENT MODE TYPES ---

export interface StudentPreferences {
  theme: 'dark' | 'light';
  mode: 'introvert' | 'extrovert'; // Introvert = Calm/Minimal, Extrovert = Flashy/Loud
}

export interface StudentProfile {
  name: string;
  xp: number;
  coins: number;
  badges: string[]; // Array of badge IDs
  level: number; // Current max unlocked level
  streak: number;
  completedLevels: Record<number, number>; // levelId -> stars (1-3)
  preferences: StudentPreferences;
}

export interface LevelData {
  id: number;
  title: string;
  topic: string; // "9.1 Greetings", "9.2 Nature", "9.3 Verbs"
  description: string;
  questions: QuizQuestion[];
  minScoreToUnlock: number;
}

export interface QuizResult {
  score: number;
  correctCount: number;
  totalQuestions: number;
  stars: number;
  xpEarned: number;
  coinsEarned: number;
}

export interface LessonPlanSection {
  time: string;
  stage: string;
  interaction: string;
  procedure: string;
}
