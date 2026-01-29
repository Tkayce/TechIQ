// Configuration file for TechIQ Interview Prep
// This file contains app-wide configuration settings

export const APP_CONFIG = {
  // OpenAI Configuration
  OPENAI: {
    // Replace this with your actual OpenAI API key
    API_KEY: '',
    MODEL: 'gpt-4',
    MAX_TOKENS: 1000,
    TEMPERATURE: 0.1,
  },
  
  // App Settings
  APP: {
    NAME: 'TechIQ Interview Prep',
    VERSION: '1.0.0',
    DESCRIPTION: 'Professional tech interview preparation app',
    PRIVACY_POLICY_URL: 'https://sites.google.com/view/techiqq/home',
    TERMS_OF_SERVICE_URL: 'https://your-website.com/terms',
    SUPPORT_EMAIL: 'deprismstudiostechiq@gmail.com',
  },
  
  // Default Quiz Settings
  QUIZ: {
    DEFAULT_QUESTION_COUNT: 5, // Changed from 10 to 5
    DEFAULT_TIME_PER_QUESTION: 30,
    DEFAULT_DIFFICULTY: 'Mixed',
    MIN_QUESTION_COUNT: 5,
    MAX_QUESTION_COUNT: 25,
    TIME_OPTIONS: [15, 30, 45, 60],
  },

  // Question Caching Settings
  CACHE: {
    MAX_USAGE_COUNT: 3, // Questions regenerate after 3 uses
    EXPIRY_DAYS: 7, // Cache expires after 7 days
    ENABLE_CACHE: true, // Enable/disable question caching
  },
  
  // Feature Flags
  FEATURES: {
    ENABLE_AI_QUESTIONS: true,
    ENABLE_PERFORMANCE_TRACKING: true,
    ENABLE_DARK_MODE: true,
    ENABLE_HAPTIC_FEEDBACK: true,
    ENABLE_SOUND_EFFECTS: false,
  }
};

// Environment-specific overrides
if (__DEV__) {
  // Development environment settings
  console.log('Running in development mode');
}

export default APP_CONFIG;