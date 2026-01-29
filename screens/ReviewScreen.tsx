import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { s } from 'react-native-wind';
import { AvoidScreen } from '../components/AvoidingView';
import { useQuiz } from '../contexts/QuizContext';
import { useTheme } from '../contexts/ThemeContext';
import { QuizQuestion } from '../data/quizQuestions';

interface ReviewScreenProps {
  onBackToResults: () => void;
  onRestartQuiz: () => void;
}

export const ReviewScreen: React.FC<ReviewScreenProps> = ({ 
  onBackToResults, 
  onRestartQuiz 
}) => {
  const { isDark } = useTheme();
  const { questions, userAnswers, score, totalQuestions } = useQuiz();
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  const getAnswerStatus = (question: QuizQuestion) => {
    const userAnswer = userAnswers.find(a => a.questionId === question.id);
    if (!userAnswer || userAnswer.selectedAnswer === null) {
      return { status: 'unanswered', color: 'text-yellow-500', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' };
    }
    if (userAnswer.isCorrect) {
      return { status: 'correct', color: 'text-green-500', bgColor: 'bg-green-50', borderColor: 'border-green-200' };
    }
    return { status: 'incorrect', color: 'text-red-500', bgColor: 'bg-red-50', borderColor: 'border-red-200' };
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'correct': return 'checkmark-circle';
      case 'incorrect': return 'close-circle';
      case 'unanswered': return 'help-circle';
      default: return 'help-circle';
    }
  };

  const toggleExpanded = (questionId: number) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
  };

  return (
    <AvoidScreen>
      <ScrollView style={s`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <View style={s`flex-1 p-6`}>
        {/* Header */}
        <View style={s`mb-6`}>
          <View style={s`flex-row items-center justify-between mb-4`}>
            <Text style={s`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Answer Review
            </Text>
            <Pressable
              onPress={onBackToResults}
              style={s`p-2 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${
                isDark ? 'border-gray-700' : 'border-gray-200'
              }`}
            >
              <Ionicons 
                name="arrow-back" 
                size={24} 
                color={isDark ? '#d1d5db' : '#374151'} 
              />
            </Pressable>
          </View>
          
          <Text style={s`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
            Review all questions and see the correct answers
          </Text>

          {/* Summary Stats */}
          <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-4 border ${
            isDark ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <View style={s`flex-row justify-between items-center`}>
              <View style={s`flex-row items-center`}>
                <View style={s`w-3 h-3 rounded-full bg-green-500 mr-2`} />
                <Text style={s`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Correct: {score}
                </Text>
              </View>
              <View style={s`flex-row items-center`}>
                <View style={s`w-3 h-3 rounded-full bg-red-500 mr-2`} />
                <Text style={s`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Incorrect: {totalQuestions - score - userAnswers.filter(a => a.selectedAnswer === null).length}
                </Text>
              </View>
              <View style={s`flex-row items-center`}>
                <View style={s`w-3 h-3 rounded-full bg-yellow-500 mr-2`} />
                <Text style={s`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Unanswered: {userAnswers.filter(a => a.selectedAnswer === null).length}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Questions List */}
        <View style={s`space-y-4 mb-6`}>
          {questions.map((question, index) => {
            const userAnswer = userAnswers.find(a => a.questionId === question.id);
            const answerStatus = getAnswerStatus(question);
            const isExpanded = expandedQuestion === question.id;
            
            return (
              <View 
                key={question.id} 
                style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl border-2 ${
                  isDark 
                    ? answerStatus.status === 'correct' 
                      ? 'border-green-600' 
                      : answerStatus.status === 'incorrect' 
                        ? 'border-red-600' 
                        : 'border-yellow-600'
                    : answerStatus.borderColor
                } overflow-hidden`}
              >
                <Pressable
                  onPress={() => toggleExpanded(question.id)}
                  style={s`p-4`}
                  android_ripple={{ 
                    color: isDark ? '#374151' : '#f3f4f6',
                    borderless: false 
                  }}
                >
                  <View style={s`flex-row items-start justify-between mb-3`}>
                    <View style={s`flex-1 mr-4`}>
                      <View style={s`flex-row items-center mb-2`}>
                        <Text style={s`text-sm font-medium ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        } mr-2`}>
                          Question {index + 1}
                        </Text>
                        <View style={s`px-2 py-1 rounded-full ${
                          isDark ? 'bg-gray-700' : 'bg-gray-100'
                        }`}>
                          <Text style={s`text-xs ${
                            isDark ? 'text-gray-300' : 'text-gray-600'
                          }`}>
                            {question.category}
                          </Text>
                        </View>
                      </View>
                      <Text style={s`text-base font-medium ${
                        isDark ? 'text-white' : 'text-gray-900'
                      } leading-6`}>
                        {question.question}
                      </Text>
                    </View>
                    
                    <View style={s`items-center`}>
                      <Ionicons 
                        name={getStatusIcon(answerStatus.status)} 
                        size={28} 
                        color={
                          answerStatus.status === 'correct' 
                            ? '#10b981' 
                            : answerStatus.status === 'incorrect' 
                              ? '#ef4444' 
                              : '#f59e0b'
                        } 
                      />
                      <Ionicons 
                        name={isExpanded ? "chevron-up" : "chevron-down"} 
                        size={20} 
                        color={isDark ? '#9ca3af' : '#6b7280'} 
                        style={s`mt-1`}
                      />
                    </View>
                  </View>

                  {/* Quick Status */}
                  <View style={s`flex-row items-center`}>
                    <Text style={s`text-sm ${answerStatus.color} font-medium`}>
                      {answerStatus.status === 'correct' && 'Correct'}
                      {answerStatus.status === 'incorrect' && 'Incorrect'}
                      {answerStatus.status === 'unanswered' && 'Not Answered'}
                    </Text>
                    {userAnswer?.selectedAnswer !== null && userAnswer && (
                      <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} ml-2`}>
                        • Your answer: {String.fromCharCode(65 + userAnswer.selectedAnswer!)}
                      </Text>
                    )}
                  </View>
                </Pressable>

                {/* Expanded Details */}
                {isExpanded && (
                  <View style={s`px-4 pb-4 border-t ${
                    isDark ? 'border-gray-700' : 'border-gray-200'
                  }`}>
                    <View style={s`pt-4 space-y-3`}>
                      {/* Answer Options */}
                      {question.options.map((option, optionIndex) => {
                        const isCorrect = optionIndex === question.correctAnswer;
                        const isUserAnswer = userAnswer?.selectedAnswer === optionIndex;
                        const optionLetter = String.fromCharCode(65 + optionIndex);
                        
                        return (
                          <View 
                            key={optionIndex}
                            style={s`flex-row items-center p-3 rounded-lg border ${
                              isCorrect 
                                ? isDark ? 'bg-green-900/20 border-green-600' : 'bg-green-50 border-green-200'
                                : isUserAnswer && !isCorrect
                                  ? isDark ? 'bg-red-900/20 border-red-600' : 'bg-red-50 border-red-200'
                                  : isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                            }`}
                          >
                            <View style={s`w-6 h-6 rounded-full border-2 ${
                              isCorrect 
                                ? 'border-green-500 bg-green-500' 
                                : isUserAnswer && !isCorrect
                                  ? 'border-red-500 bg-red-500'
                                  : isDark ? 'border-gray-500' : 'border-gray-400'
                            } items-center justify-center mr-3`}>
                              <Text style={s`text-xs font-bold ${
                                isCorrect || (isUserAnswer && !isCorrect) ? 'text-white' : isDark ? 'text-gray-400' : 'text-gray-600'
                              }`}>
                                {optionLetter}
                              </Text>
                            </View>
                            
                            <Text style={s`flex-1 text-sm ${
                              isCorrect 
                                ? isDark ? 'text-green-300' : 'text-green-800'
                                : isUserAnswer && !isCorrect
                                  ? isDark ? 'text-red-300' : 'text-red-800'
                                  : isDark ? 'text-gray-300' : 'text-gray-700'
                            }`}>
                              {option}
                            </Text>
                            
                            {isCorrect && (
                              <Ionicons name="checkmark" size={20} color="#10b981" />
                            )}
                            {isUserAnswer && !isCorrect && (
                              <Ionicons name="close" size={20} color="#ef4444" />
                            )}
                          </View>
                        );
                      })}

                      {/* Explanation */}
                      <View style={s`mt-4 p-3 rounded-lg ${
                        isDark ? 'bg-blue-900/20 border border-orange-600' : 'bg-blue-50 border border-orange-200'
                      }`}>
                        <View style={s`flex-row items-center mb-2`}>
                          <Ionicons 
                            name="information-circle" 
                            size={20} 
                            color={isDark ? '#fb923c' : '#f97316'} 
                          />
                          <Text style={s`ml-2 font-medium text-sm ${
                            isDark ? 'text-orange-300' : 'text-orange-800'
                          }`}>
                            Explanation
                          </Text>
                        </View>
                        <Text style={s`text-sm ${
                          isDark ? 'text-orange-200' : 'text-orange-700'
                        } leading-5`}>
                          {question.explanation}
                        </Text>
                      </View>
                    </View>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {/* Action Buttons */}
        <View style={s`space-y-4 pb-8`}>
          <Pressable
            onPress={onRestartQuiz}
            style={s`${isDark ? 'bg-orange-600' : 'bg-orange-500'} rounded-xl p-4 mb-2 flex-row items-center justify-center`}
            android_ripple={{ 
              color: '#ea580c',
              borderless: false 
            }}
          >
            <Ionicons name="refresh" size={24} color="white" />
            <Text style={s`ml-3 text-white font-semibold text-lg`}>
              Take Quiz Again
            </Text>
          </Pressable>

          <Pressable
            onPress={onBackToResults}
            style={s`${isDark ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-300'} rounded-xl p-4 mb-2 flex-row items-center justify-center`}
            android_ripple={{ 
              color: isDark ? '#374151' : '#f3f4f6',
              borderless: false 
            }}
          >
            <Ionicons 
              name="arrow-back" 
              size={24} 
              color={isDark ? '#d1d5db' : '#374151'} 
            />
            <Text style={s`ml-3 ${isDark ? 'text-gray-200' : 'text-gray-700'} font-semibold text-lg`}>
              Back to Results
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
    </AvoidScreen>
  );
};
