import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { s } from 'react-native-wind';
import { AvoidScreen } from '../components/AvoidingView';
import { useQuiz } from '../contexts/QuizContext';
import { useTheme } from '../contexts/ThemeContext';

interface ResultsScreenProps {
  onViewReview: () => void;
  onRestartQuiz: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ 
  onViewReview, 
  onRestartQuiz 
}) => {
  const { isDark } = useTheme();
  const { score, totalQuestions, userAnswers } = useQuiz();

  const percentage = Math.round((score / totalQuestions) * 100);
  const answeredQuestions = userAnswers.filter(a => a.selectedAnswer !== null).length;
  const unansweredQuestions = totalQuestions - answeredQuestions;
  
  // Calculate average time per question
  const totalTime = userAnswers.reduce((sum, answer) => sum + answer.timeSpent, 0);
  const averageTime = totalTime / userAnswers.length / 1000; // Convert to seconds

  const getPerformanceMessage = () => {
    if (percentage >= 90) return "Outstanding! You're a tech expert!";
    if (percentage >= 80) return "Excellent work! Great tech knowledge!";
    if (percentage >= 70) return "Good job! Solid understanding!";
    if (percentage >= 60) return "Not bad! Keep learning!";
    return "Keep studying! You'll improve!";
  };

  const getPerformanceColor = () => {
    if (percentage >= 80) return isDark ? 'text-green-400' : 'text-green-600';
    if (percentage >= 60) return isDark ? 'text-yellow-400' : 'text-yellow-600';
    return isDark ? 'text-red-400' : 'text-red-600';
  };

  const getScoreIcon = () => {
    if (percentage >= 80) return 'trophy';
    if (percentage >= 60) return 'medal';
    return 'ribbon';
  };

  return (
    <AvoidScreen>
      <ScrollView style={s`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <View style={s`flex-1 p-6`}>
        {/* Header */}
        <View style={s`items-center mb-8`}>
          <View style={s`w-24 h-24 rounded-full ${
            percentage >= 80 
              ? 'bg-green-500' 
              : percentage >= 60 
                ? 'bg-yellow-500' 
                : 'bg-red-500'
          } items-center justify-center mb-4`}>
            <Ionicons 
              name={getScoreIcon()} 
              size={40} 
              color="white" 
            />
          </View>
          
          <Text style={s`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
            Quiz Complete!
          </Text>
          
          <Text style={s`text-lg ${getPerformanceColor()} text-center font-medium`}>
            {getPerformanceMessage()}
          </Text>
        </View>

        {/* Score Card */}
        <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 mb-6 shadow-sm border ${
          isDark ? 'border-gray-700' : 'border-gray-100'
        }`}>
          <View style={s`items-center mb-6`}>
            <Text style={s`text-6xl font-bold ${getPerformanceColor()} mb-2`}>
              {percentage}%
            </Text>
            <Text style={s`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Your Score
            </Text>
          </View>

          <View style={s`flex-row justify-between`}>
            <View style={s`items-center flex-1`}>
              <Text style={s`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                {score}
              </Text>
              <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} text-center`}>
                Correct
              </Text>
            </View>
            
            <View style={s`items-center flex-1`}>
              <Text style={s`text-2xl font-bold ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                {totalQuestions - score}
              </Text>
              <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} text-center`}>
                Incorrect
              </Text>
            </View>
            
            <View style={s`items-center flex-1`}>
              <Text style={s`text-2xl font-bold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>
                {unansweredQuestions}
              </Text>
              <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} text-center`}>
                Unanswered
              </Text>
            </View>
          </View>
        </View>

        {/* Statistics */}
        <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 mb-6 shadow-sm border ${
          isDark ? 'border-gray-700' : 'border-gray-100'
        }`}>
          <Text style={s`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
            Statistics
          </Text>
          
          <View style={s`space-y-4`}>
            <View style={s`flex-row justify-between items-center`}>
              <View style={s`flex-row items-center`}>
                <Ionicons 
                  name="time" 
                  size={20} 
                  color={isDark ? '#9ca3af' : '#6b7280'} 
                />
                <Text style={s`ml-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Average Time
                </Text>
              </View>
              <Text style={s`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {averageTime.toFixed(1)}s
              </Text>
            </View>
            
            <View style={s`flex-row justify-between items-center`}>
              <View style={s`flex-row items-center`}>
                <Ionicons 
                  name="checkmark-circle" 
                  size={20} 
                  color={isDark ? '#9ca3af' : '#6b7280'} 
                />
                <Text style={s`ml-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Questions Answered
                </Text>
              </View>
              <Text style={s`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {answeredQuestions} / {totalQuestions}
              </Text>
            </View>
            
            <View style={s`flex-row justify-between items-center`}>
              <View style={s`flex-row items-center`}>
                <Ionicons 
                  name="analytics" 
                  size={20} 
                  color={isDark ? '#9ca3af' : '#6b7280'} 
                />
                <Text style={s`ml-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Accuracy Rate
                </Text>
              </View>
              <Text style={s`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {answeredQuestions > 0 ? Math.round((score / answeredQuestions) * 100) : 0}%
              </Text>
            </View>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={s`mb-8`}>
          <View style={s`flex-row justify-between mb-2`}>
            <Text style={s`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Performance
            </Text>
            <Text style={s`text-sm font-medium ${getPerformanceColor()}`}>
              {score} out of {totalQuestions}
            </Text>
          </View>
          <View style={s`h-3 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
            <View 
              style={[
                s`h-3 rounded-full ${
                  percentage >= 80 
                    ? 'bg-green-500' 
                    : percentage >= 60 
                      ? 'bg-yellow-500' 
                      : 'bg-red-500'
                }`,
                { width: `${percentage}%` }
              ]} 
            />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={s`space-y-4 pb-12`}>
          <Pressable
            onPress={onViewReview}
            style={s`${isDark ? 'bg-orange-600' : 'bg-orange-500'} rounded-xl p-4 mb-2 flex-row items-center justify-center`}
            android_ripple={{ 
              color: '#1e40af',
              borderless: false 
            }}
          >
            <Ionicons name="document-text" size={24} color="white" />
            <Text style={s`ml-3 text-white font-semibold text-lg`}>
              Review Answers
            </Text>
          </Pressable>

          <Pressable
            onPress={onRestartQuiz}
            style={s`${isDark ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-300'} rounded-xl p-4 flex-row items-center justify-center`}
            android_ripple={{ 
              color: isDark ? '#374151' : '#f3f4f6',
              borderless: false 
            }}
          >
            <Ionicons 
              name="refresh" 
              size={24} 
              color={isDark ? '#d1d5db' : '#374151'} 
            />
            <Text style={s`ml-3 ${isDark ? 'text-gray-200' : 'text-gray-700'} font-semibold text-lg`}>
              Try Again
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
    </AvoidScreen>
  );
};
