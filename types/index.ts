export interface TechCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  questionCount: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'Junior' | 'Mid' | 'Senior';
  tags: string[];
}

export interface UserAnswer {
  questionId: number;
  selectedAnswer: number | null;
  timeSpent: number;
  isCorrect: boolean;
}

export interface QuizSettings {
  selectedCategory: string;
  difficulty: 'Junior' | 'Mid' | 'Senior' | 'Mixed';
  questionCount: number;
  timePerQuestion: number;
  useOpenAI: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  preferredCategories: string[];
  quizHistory: QuizResult[];
}

export interface QuizResult {
  id: string;
  category: string;
  difficulty: string;
  score: number;
  totalQuestions: number;
  timeSpent: number;
  date: string;
  answers: UserAnswer[];
}