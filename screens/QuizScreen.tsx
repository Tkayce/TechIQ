import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { s } from 'react-native-wind';
import { LoadingScreen } from '../components/LoadingScreen';
import { QuizProvider, useQuiz } from '../contexts/QuizContext';
import { QuizSettings, TechCategory } from '../types';
import { CategorySelectionScreen } from './CategorySelectionScreen';
import { QuestionScreen } from './QuestionScreen';
import { ResultsScreen } from './ResultsScreen';
import { ReviewScreen } from './ReviewScreen';
import { SettingsScreen } from './SettingsScreen';
import { StartScreen } from './StartScreen';

type QuizScreenType = 'categories' | 'settings' | 'start' | 'question' | 'results' | 'review';

const QuizContent: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<QuizScreenType>('categories');
  const [selectedCategory, setSelectedCategory] = useState<TechCategory | null>(null);
  const { isQuizStarted, isQuizCompleted, isGeneratingQuestions, startQuiz, resetQuiz } = useQuiz();

  // Update screen based on quiz state
  React.useEffect(() => {
    if (isQuizCompleted) {
      setCurrentScreen('results');
    } else if (isQuizStarted) {
      setCurrentScreen('question');
    } else if (selectedCategory) {
      setCurrentScreen('start');
    }
  }, [isQuizStarted, isQuizCompleted, selectedCategory]);

  const handleCategorySelect = (category: TechCategory) => {
    setSelectedCategory(category);
    setCurrentScreen('start');
  };

  const handleStartQuiz = async (settings: QuizSettings) => {
    if (!selectedCategory) return;
    
    try {
      await startQuiz(selectedCategory, settings);
      setCurrentScreen('question');
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error ? error.message : 'Failed to start quiz. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleViewReview = () => {
    setCurrentScreen('review');
  };

  const handleBackToResults = () => {
    setCurrentScreen('results');
  };

  const handleRestartQuiz = () => {
    resetQuiz();
    setSelectedCategory(null);
    setCurrentScreen('categories');
  };

  const handleBackToCategories = () => {
    resetQuiz();
    setSelectedCategory(null);
    setCurrentScreen('categories');
  };

  const handleOpenSettings = () => {
    setCurrentScreen('settings');
  };

  const handleCloseSettings = () => {
    if (selectedCategory) {
      setCurrentScreen('start');
    } else {
      setCurrentScreen('categories');
    }
  };

  const renderScreen = () => {
    if (isGeneratingQuestions) {
      return (
        <LoadingScreen 
          message="Preparing Your Interview"
          category={selectedCategory?.name || "tech interview"}
        />
      );
    }

    switch (currentScreen) {
      case 'categories':
        return (
          <CategorySelectionScreen 
            onSelectCategory={handleCategorySelect}
            onOpenSettings={handleOpenSettings}
          />
        );
      
      case 'settings':
        return (
          <SettingsScreen onClose={handleCloseSettings} />
        );
      
      case 'start':
        return (
          <StartScreen 
            onStartQuiz={handleStartQuiz}
            selectedCategory={selectedCategory}
            onBackToCategories={handleBackToCategories}
          />
        );
      
      case 'question':
        return <QuestionScreen />;
      
      case 'results':
        return (
          <ResultsScreen 
            onViewReview={handleViewReview}
            onRestartQuiz={handleRestartQuiz}
          />
        );
      
      case 'review':
        return (
          <ReviewScreen 
            onBackToResults={handleBackToResults}
            onRestartQuiz={handleRestartQuiz}
          />
        );
      
      default:
        return (
          <CategorySelectionScreen 
            onSelectCategory={handleCategorySelect}
            onOpenSettings={handleOpenSettings}
          />
        );
    }
  };

  return (
    <View style={s`flex-1`}>
      {renderScreen()}
    </View>
  );
};

export const QuizScreen: React.FC = () => {
  return (
    <QuizProvider>
      <QuizContent />
    </QuizProvider>
  );
};