import React, { createContext, useContext } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface AvoidingViewContextType {
  keyboardBehavior: 'padding' | 'height' | 'position' | undefined;
}

const AvoidingViewContext = createContext<AvoidingViewContextType | undefined>(undefined);

export const useAvoidingView = () => {
  const context = useContext(AvoidingViewContext);
  if (!context) {
    throw new Error('useAvoidingView must be used within an AvoidingViewProvider');
  }
  return context;
};

interface AvoidingViewProviderProps {
  children: React.ReactNode;
}

export const AvoidingViewProvider: React.FC<AvoidingViewProviderProps> = ({ children }) => {
  const { isDark } = useTheme();
  const value: AvoidingViewContextType = {
    keyboardBehavior: Platform.OS === 'ios' ? 'padding' : 'height',
  };

  return (
    <AvoidingViewContext.Provider value={value}>
      <KeyboardAvoidingView 
        behavior={value.keyboardBehavior} 
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 15}
      >
        {children}
      </KeyboardAvoidingView>
    </AvoidingViewContext.Provider>
  );
};

interface AvoidScreenProps {
  children: React.ReactNode;
  style?: any;
}

export const AvoidScreen: React.FC<AvoidScreenProps> = ({ children, style }) => {
  const { isDark } = useTheme();
  
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={[{ flex: 1 }, style]}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 15}
    >
      {children}
    </KeyboardAvoidingView>
  );
};