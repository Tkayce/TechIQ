import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { s } from 'react-native-wind';
import { useTheme } from '../contexts/ThemeContext';

interface TimerProps {
  timeLeft: number;
  totalTime: number;
}

export const Timer: React.FC<TimerProps> = ({ timeLeft, totalTime }) => {
  const { isDark } = useTheme();
  const [shouldPulse, setShouldPulse] = useState(false);

  // Calculate progress percentage
  const progress = (timeLeft / totalTime) * 100;
  
  // Determine color based on time remaining
  const getTimerColor = () => {
    if (timeLeft <= 5) return 'text-red-500';
    if (timeLeft <= 10) return 'text-orange-500';
    return isDark ? 'text-orange-400' : 'text-orange-600';
  };

  const getProgressColor = () => {
    if (timeLeft <= 5) return 'bg-red-500';
    if (timeLeft <= 10) return 'bg-orange-500';
    return isDark ? 'bg-orange-400' : 'bg-orange-600';
  };

  // Pulse effect for last 10 seconds
  useEffect(() => {
    if (timeLeft <= 10) {
      setShouldPulse(true);
      const pulseInterval = setInterval(() => {
        setShouldPulse(prev => !prev);
      }, 500);

      return () => clearInterval(pulseInterval);
    } else {
      setShouldPulse(false);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={s`items-center mb-6`}>
      {/* Main Timer Display */}
      <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg border ${
        isDark ? 'border-gray-700' : 'border-gray-200'
      } mb-4`}>
        <View style={s`items-center`}>
          {/* Large Timer Text */}
          <Text style={s`text-5xl font-bold ${getTimerColor()} ${
            shouldPulse ? 'opacity-60' : 'opacity-100'
          } mb-2`}>
            {timeLeft}
          </Text>
          <Text style={s`text-lg font-medium ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            seconds remaining
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={s`w-full max-w-xs`}>
        <View style={s`h-3 rounded-full ${
          isDark ? 'bg-gray-700' : 'bg-gray-200'
        }`}>
          <View 
            style={[
              s`h-3 rounded-full ${getProgressColor()}`,
              { width: `${progress}%` }
            ]} 
          />
        </View>
      </View>

      {/* Warning Message */}
      {timeLeft <= 10 && (
        <Text style={s`text-sm mt-2 text-center ${
          timeLeft <= 5 ? 'text-red-500' : 'text-orange-500'
        } ${shouldPulse ? 'opacity-60' : 'opacity-100'}`}>
          {timeLeft <= 5 ? 'Time almost up!' : 'Running low on time!'}
        </Text>
      )}
    </View>
  );
};