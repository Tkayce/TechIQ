import React, { createContext, useContext, useEffect, useState } from 'react';
import { professionalQuizQuestions } from '../data/professionalQuestions';
import { getOpenAIService } from '../services/OpenAIService';
import { QuizQuestion, QuizSettings, TechCategory, UserAnswer } from '../types';

// Utility function for proper array shuffling using Fisher-Yates algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};



interface QuizContextType {
  // Quiz state
  currentQuestionIndex: number;
  userAnswers: UserAnswer[];
  isQuizStarted: boolean;
  isQuizCompleted: boolean;
  timeLeft: number;
  selectedCategory: TechCategory | null;
  isGeneratingQuestions: boolean;
  
  // Quiz actions
  startQuiz: (category: TechCategory, settings: QuizSettings) => Promise<void>;
  resetQuiz: () => void;
  cancelQuiz: () => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  selectAnswer: (answerIndex: number) => void;
  completeQuiz: () => void;
  
  // Quiz data
  questions: QuizQuestion[];
  currentQuestion: QuizQuestion | null;
  score: number;
  totalQuestions: number;
  quizSettings: QuizSettings | null;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};

interface QuizProviderProps {
  children: React.ReactNode;
}

export const QuizProvider: React.FC<QuizProviderProps> = ({ children }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<TechCategory | null>(null);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [quizSettings, setQuizSettings] = useState<QuizSettings | null>(null);

  const currentQuestion = isQuizStarted && questions.length > 0 ? questions[currentQuestionIndex] : null;
  const totalQuestions = questions.length;

  // Calculate score
  const score = userAnswers.filter(answer => answer.isCorrect).length;

  // Timer effect
  useEffect(() => {
    if (!isQuizStarted || isQuizCompleted || !quizSettings) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Time's up, auto-advance to next question
          handleTimeUp();
          return quizSettings.timePerQuestion;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, isQuizStarted, isQuizCompleted, quizSettings]);

  const handleTimeUp = () => {
    if (!currentQuestion) return;

    // Mark as unanswered
    const timeSpent = Date.now() - questionStartTime;
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: null,
      timeSpent: timeSpent,
      isCorrect: false
    };

    setUserAnswers(prev => {
      const filtered = prev.filter(a => a.questionId !== currentQuestion.id);
      return [...filtered, newAnswer];
    });

    // Move to next question or complete quiz
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setQuestionStartTime(Date.now());
      setTimeLeft(quizSettings?.timePerQuestion || 30);
    } else {
      completeQuiz();
    }
  };

  const startQuiz = async (category: TechCategory, settings: QuizSettings) => {
    try {
      setIsGeneratingQuestions(true);
      setSelectedCategory(category);
      setQuizSettings(settings);
      
      let quizQuestions: QuizQuestion[];
      
      if (settings.useOpenAI) {
        console.log('=== AI MODE ENABLED ===');
        console.log('Settings received:', settings);
        
        // Generate questions using OpenAI
        const openAIService = getOpenAIService();
        console.log('OpenAI Service:', openAIService ? 'Available' : 'Not Available');
        
        if (openAIService) {
          const aiQuestions = await openAIService.generateQuestions({
            category,
            difficulty: settings.difficulty === 'Mixed' ? 'Mixed' : settings.difficulty,
            count: settings.questionCount
          });
          
          // When AI is enabled, use AI questions as primary source
          // Only mix with local questions if AI didn't generate enough
          if (aiQuestions.length >= settings.questionCount) {
            // AI generated enough questions, use them
            quizQuestions = aiQuestions.slice(0, settings.questionCount);
          } else {
            // AI generated fewer questions than requested, supplement with local questions
            const localQuestions = professionalQuizQuestions.filter(q => {
              const categoryMatch = q.category === category.id;
              const difficultyMatch = settings.difficulty === 'Mixed' || q.difficulty === settings.difficulty;
              return categoryMatch && difficultyMatch;
            });
            
            // Calculate how many local questions we need to reach the target count
            const needed = settings.questionCount - aiQuestions.length;
            const selectedLocalQuestions = shuffleArray(localQuestions).slice(0, needed);
            
            // Combine AI questions (priority) with needed local questions
            quizQuestions = [...aiQuestions, ...selectedLocalQuestions];
            
            console.log(`Mixed AI (${aiQuestions.length}) + Local (${selectedLocalQuestions.length}) questions`);
          }
        } else {
          throw new Error('AI question generation is currently unavailable. Please try again later or use the built-in questions.');
        }
      } else {
        // Use local questions filtered by category and difficulty
        // ALWAYS shuffle questions when AI is disabled to ensure variety
        let filteredQuestions = professionalQuizQuestions.filter(q => {
          const categoryMatch = q.category === category.id;
          const difficultyMatch = settings.difficulty === 'Mixed' || q.difficulty === settings.difficulty;
          return categoryMatch && difficultyMatch;
        });
        
        console.log(`Initial ${category.name} questions found: ${filteredQuestions.length} (difficulty: ${settings.difficulty})`);
        
        // If we don't have enough questions for the specific difficulty, include all questions from the category
        if (filteredQuestions.length < settings.questionCount && settings.difficulty !== 'Mixed') {
          filteredQuestions = professionalQuizQuestions.filter(q => q.category === category.id);
          console.log(`Expanded to all ${category.name} difficulties: ${filteredQuestions.length} questions`);
        }
        
        // If still not enough questions, be conservative about mixing
        if (filteredQuestions.length < settings.questionCount) {
          console.log(`Need more questions: have ${filteredQuestions.length}, requested ${settings.questionCount}`);
          
          // Only mix with very closely related categories, and only if the shortage is small
          const shortage = settings.questionCount - filteredQuestions.length;
          
          if (shortage <= 3) { // Only mix if we need 3 or fewer additional questions
            // Very conservative category mixing - only truly related roles
            const closelyRelated: Record<string, string[]> = {
              'backend': ['software-engineer'], // Backend can mix with general software engineering
              'frontend': ['software-engineer'], // Frontend can mix with general software engineering  
              'software-engineer': ['backend', 'frontend'], // General SE can mix with specific areas
              // DevOps, Mobile, Data Analyst, etc. stay pure - no mixing
            };
            
            const relatedCategories = closelyRelated[category.id] || [];
            
            if (relatedCategories.length > 0) {
              console.log(`Adding a few questions from closely related categories:`, relatedCategories);
              
              const additionalQuestions = professionalQuizQuestions.filter(q => 
                relatedCategories.includes(q.category) && 
                !filteredQuestions.some(fq => fq.id === q.id)
              );
              
              // Only take what we need, not all available
              const needed = Math.min(shortage, additionalQuestions.length);
              filteredQuestions = [...filteredQuestions, ...additionalQuestions.slice(0, needed)];
              console.log(`Added ${needed} related questions. Total: ${filteredQuestions.length}`);
            }
          }
        }
        
        // Properly shuffle all questions using Fisher-Yates algorithm
        // This ensures questions are in a different order every time
        const shuffledQuestions = shuffleArray(filteredQuestions);
        quizQuestions = shuffledQuestions.slice(0, Math.min(settings.questionCount, shuffledQuestions.length));
      }
      
      console.log(`Quiz starting with ${quizQuestions.length} questions (requested: ${settings.questionCount})`);
      console.log(`AI enabled: ${settings.useOpenAI}, Category: ${category.name}, Difficulty: ${settings.difficulty}`);
      
      if (quizQuestions.length === 0) {
        throw new Error(`No questions available for ${category.name}. Please try a different category or enable AI-generated questions.`);
      }
      
      // Show informative message if we have fewer questions than requested
      if (quizQuestions.length < settings.questionCount) {
        const shortage = settings.questionCount - quizQuestions.length;
        console.warn(`Only ${quizQuestions.length} pure ${category.name} questions available (requested ${settings.questionCount})`);
        console.log(`💡 Tip: Enable "Use AI for Dynamic Questions" in settings to get unlimited ${category.name} questions!`);
        
        if (shortage > 3) {
          console.log(`⚠️  Large shortage detected (${shortage} questions missing). Consider enabling AI for better experience.`);
        }
      }
      
      // Debug logging for question count validation
      console.log(`Quiz starting with ${quizQuestions.length} questions (requested: ${settings.questionCount})`);
      console.log(`AI enabled: ${settings.useOpenAI}, Category: ${category.name}, Difficulty: ${settings.difficulty}`);
      
      setQuestions(quizQuestions);
      setIsQuizStarted(true);
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
      setIsQuizCompleted(false);
      setTimeLeft(settings.timePerQuestion);
      setQuestionStartTime(Date.now());
      
    } catch (error) {
      console.error('Error starting quiz:', error);
      throw error;
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  const resetQuiz = () => {
    setIsQuizStarted(false);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setIsQuizCompleted(false);
    setTimeLeft(30);
    setQuestions([]);
    setSelectedCategory(null);
    setQuizSettings(null);
  };

  const cancelQuiz = () => {
    // Same as resetQuiz but specifically for cancelling ongoing quiz
    console.log('Quiz cancelled by user');
    resetQuiz();
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeLeft(quizSettings?.timePerQuestion || 30);
      setQuestionStartTime(Date.now());
    } else {
      completeQuiz();
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setTimeLeft(quizSettings?.timePerQuestion || 30);
      setQuestionStartTime(Date.now());
    }
  };

  const selectAnswer = (answerIndex: number) => {
    if (!currentQuestion) return;

    const timeSpent = Date.now() - questionStartTime;
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: answerIndex,
      timeSpent: timeSpent,
      isCorrect: isCorrect
    };

    setUserAnswers(prev => {
      // Remove any existing answer for this question and add the new one
      const filtered = prev.filter(a => a.questionId !== currentQuestion.id);
      return [...filtered, newAnswer];
    });
  };

  const completeQuiz = () => {
    setIsQuizCompleted(true);
    setIsQuizStarted(false);
  };

  const value: QuizContextType = {
    currentQuestionIndex,
    userAnswers,
    isQuizStarted,
    isQuizCompleted,
    timeLeft,
    selectedCategory,
    isGeneratingQuestions,
    startQuiz,
    resetQuiz,
    cancelQuiz,
    nextQuestion,
    previousQuestion,
    selectAnswer,
    completeQuiz,
    questions,
    currentQuestion,
    score,
    totalQuestions,
    quizSettings
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};