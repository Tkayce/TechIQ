import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Alert, Dimensions, Pressable, ScrollView, Text, View } from 'react-native';
import { s } from 'react-native-wind';
import { AvoidScreen } from '../components/AvoidingView';
import { Timer } from '../components/Timer';
import { useQuiz } from '../contexts/QuizContext';
import { useTheme } from '../contexts/ThemeContext';

export const QuestionScreen: React.FC = () => {
  const { isDark } = useTheme();
  const {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    userAnswers,
    timeLeft,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    cancelQuiz,
    selectedCategory
  } = useQuiz();

  if (!currentQuestion) return null;

  // Get user's selected answer for current question
  const currentAnswer = userAnswers.find(a => a.questionId === currentQuestion.id);
  const selectedAnswerIndex = currentAnswer?.selectedAnswer;

  const handleAnswerSelect = (answerIndex: number) => {
    selectAnswer(answerIndex);
  };

  const handleCancelQuiz = () => {
    Alert.alert(
      'Cancel Quiz',
      `Are you sure you want to exit the ${selectedCategory?.name || 'current'} quiz? Your progress will be lost.`,
      [
        {
          text: 'Continue Quiz',
          style: 'cancel',
        },
        {
          text: 'Exit Quiz',
          style: 'destructive',
          onPress: () => {
            cancelQuiz();
          },
        },
      ]
    );
  };

  const canGoNext = currentQuestionIndex < totalQuestions - 1;
  const canGoPrevious = currentQuestionIndex > 0;

  // Get screen width for progress bar
  const screenWidth = Dimensions.get('window').width;
  const progressBarWidth = screenWidth - 48; // Account for padding (24px on each side)
  const progressWidth = ((currentQuestionIndex + 1) / totalQuestions) * progressBarWidth;

  return (
    <AvoidScreen>
      <ScrollView style={s`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <View style={s`flex-1 p-6`}>
        {/* Header */}
        <View style={s`flex-row items-center justify-between mb-6`}>
          <View style={s`flex-row items-center flex-1`}>
            <View style={s`w-8 h-8 rounded-full ${
              isDark ? 'bg-orange-600' : 'bg-orange-500'
            } items-center justify-center mr-3`}>
              <Text style={s`text-white font-bold text-sm`}>
                {currentQuestionIndex + 1}
              </Text>
            </View>
            <Text style={s`text-lg font-semibold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </Text>
          </View>
          
          <View style={s`flex-row items-center`}>
            <View style={s`px-3 py-1 rounded-full ${
              isDark ? 'bg-gray-800' : 'bg-white'
            } border ${isDark ? 'border-gray-700' : 'border-gray-200'} mr-3`}>
              <Text style={s`text-sm font-medium ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {currentQuestion.category}
              </Text>
            </View>
            
            {/* Cancel Button */}
            <Pressable
              onPress={handleCancelQuiz}
              style={s`p-2 rounded-full ${
                isDark ? 'bg-red-900/30 border border-red-800' : 'bg-red-50 border border-red-200'
              }`}
              android_ripple={{ 
                color: isDark ? '#ef4444' : '#f87171',
                borderless: true 
              }}
            >
              <Ionicons 
                name="close" 
                size={20} 
                color={isDark ? '#f87171' : '#dc2626'} 
              />
            </Pressable>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={s`mb-8`}>
          <View style={s`h-2 rounded-full ${
            isDark ? 'bg-gray-800' : 'bg-gray-200'
          }`}>
            <View 
              style={[
                s`h-2 rounded-full ${isDark ? 'bg-orange-600' : 'bg-orange-500'}`,
                { width: progressWidth }
              ]} 
            />
          </View>
          <Text style={s`text-sm mt-2 text-center ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}% Complete
          </Text>
        </View>

        {/* Timer */}
        <Timer timeLeft={timeLeft} totalTime={30} />

        {/* Question */}
        <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 mb-8 shadow-sm border ${
          isDark ? 'border-gray-700' : 'border-gray-100'
        }`}>
          <Text style={s`text-xl font-semibold leading-7 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {currentQuestion.question}
          </Text>
        </View>

        {/* Answer Options */}
        <View style={s`space-y-4 mb-8 pb-20`}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswerIndex === index;
            const optionLetter = String.fromCharCode(65 + index); // A, B, C, D
            
            return (
              <Pressable
                key={index}
                onPress={() => handleAnswerSelect(index)}
                style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-4 border-2 ${
                  isSelected 
                    ? isDark ? 'border-orange-500 bg-orange-900/30' : 'border-orange-500 bg-orange-50'
                    : isDark ? 'border-gray-700' : 'border-gray-200'
                } shadow-sm mb-3`}
                android_ripple={{ 
                  color: isDark ? '#ea580c' : '#f97316',
                  borderless: false 
                }}
              >
                <View style={s`flex-row items-center`}>
                  <View style={s`w-8 h-8 rounded-full border-2 ${
                    isSelected 
                      ? 'border-orange-500 bg-orange-500' 
                      : isDark ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-gray-50'
                  } items-center justify-center mr-4`}>
                    <Text style={s`font-bold text-sm ${
                      isSelected ? 'text-white' : isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {optionLetter}
                    </Text>
                  </View>
                  <Text style={s`flex-1 text-base font-medium leading-6 ${
                    isSelected 
                      ? isDark ? 'text-orange-200' : 'text-orange-800'
                      : isDark ? 'text-gray-100' : 'text-gray-900'
                  }`} numberOfLines={0}>
                    {option}
                  </Text>
                  {isSelected && (
                    <Ionicons 
                      name="checkmark-circle" 
                      size={24} 
                      color={isDark ? '#fb923c' : '#f97316'} 
                    />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

      </View>
    </ScrollView>
    
    {/* Fixed Navigation Buttons at Bottom */}
    <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} border-t ${
      isDark ? 'border-gray-700' : 'border-gray-200'
    } px-4 py-4 pb-14`}>
      <View style={s`flex-row justify-between items-center max-w-md mx-auto`}>
        <Pressable
          onPress={previousQuestion}
          disabled={!canGoPrevious}
          style={s`flex-row items-center px-4 py-3 rounded-xl min-w-[90px] justify-center ${
            canGoPrevious
              ? isDark ? 'bg-gray-700 border border-gray-600' : 'bg-gray-100 border border-gray-300'
              : isDark ? 'bg-gray-800/50' : 'bg-gray-50'
          }`}
          android_ripple={{ 
            color: isDark ? '#374151' : '#f3f4f6',
            borderless: false 
          }}
        >
          <Ionicons 
            name="chevron-back" 
            size={18} 
            color={canGoPrevious 
              ? (isDark ? '#d1d5db' : '#374151')
              : (isDark ? '#6b7280' : '#9ca3af')
            } 
          />
          <Text style={s`ml-1 font-medium text-sm ${
            canGoPrevious
              ? isDark ? 'text-gray-200' : 'text-gray-700'
              : isDark ? 'text-gray-600' : 'text-gray-400'
          }`}>
            Back
          </Text>
        </Pressable>

        <View style={s`flex-row items-center mx-3 px-3 py-2 rounded-lg ${
          isDark ? 'bg-gray-700' : 'bg-gray-100'
        } border ${isDark ? 'border-gray-600' : 'border-gray-200'}`}>
          <Text style={s`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            {selectedAnswerIndex !== undefined ? '1' : '0'} / 1 answered
          </Text>
        </View>

        <Pressable
          onPress={nextQuestion}
          disabled={!canGoNext && selectedAnswerIndex === undefined}
          style={s`flex-row items-center px-4 py-3 rounded-xl min-w-[90px] justify-center ${
            canGoNext || selectedAnswerIndex !== undefined
              ? isDark ? 'bg-orange-600' : 'bg-orange-500'
              : isDark ? 'bg-gray-800/50' : 'bg-gray-50'
          }`}
          android_ripple={{ 
            color: '#ea580c',
            borderless: false 
          }}
        >
          <Text style={s`mr-1 font-medium text-sm ${
            canGoNext || selectedAnswerIndex !== undefined
              ? 'text-white'
              : isDark ? 'text-gray-600' : 'text-gray-400'
          }`}>
            {currentQuestionIndex === totalQuestions - 1 ? 'Submit' : 'Next'}
          </Text>
          <Ionicons 
            name={currentQuestionIndex === totalQuestions - 1 ? "send" : "chevron-forward"} 
            size={18} 
            color={canGoNext || selectedAnswerIndex !== undefined
              ? '#ffffff'
              : (isDark ? '#6b7280' : '#9ca3af')
            } 
          />
        </Pressable>
      </View>
    </View>
    </AvoidScreen>
  );
};