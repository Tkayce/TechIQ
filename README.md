# TechIQ Interview Prep

A professional tech interview preparation app built with React Native and Expo. Help users prepare for technical interviews with category-specific questions, multiple difficulty levels, and AI-powered dynamic question generation.

## Features

### 🎯 **Multiple Tech Categories**
- DevOps Engineer
- Mobile Developer
- Frontend Developer
- Data Analyst
- Prompt Engineer
- UI/UX Designer
- Software Engineer
- Backend Developer
- Cybersecurity
- Product Manager

### 🧠 **AI-Powered Questions**
- Dynamic question generation using OpenAI GPT-4
- Fresh content tailored to selected category and difficulty
- Completely free for users

### 📊 **Comprehensive Assessment**
- Multiple difficulty levels (Junior, Mid, Senior, Mixed)
- Customizable quiz length (5-20 questions)
- Adjustable time limits (15-60 seconds per question)
- Detailed explanations for every answer

### 🎨 **Professional UI/UX**
- Dark/Light theme support
- Smooth animations and transitions
- Intuitive navigation
- Professional design ready for production

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure OpenAI API Key**
   - Open `config/app.config.ts`
   - Replace `'your-openai-api-key-here'` with your actual OpenAI API key:
   ```typescript
   OPENAI: {
     API_KEY: 'sk-your-actual-openai-api-key-here',
     // ... other config
   }
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on devices**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   ```

## Building for Production

### Android (Google Play Store)

1. **Build APK/AAB**
   ```bash
   npm run build:android
   ```

2. **Submit to Google Play**
   ```bash
   npm run submit:android
   ```

### iOS (App Store)

1. **Build for iOS**
   ```bash
   npm run build:ios
   ```

2. **Submit to App Store**
   ```bash
   npm run submit:ios
   ```

## Configuration

### OpenAI Integration
The app uses OpenAI GPT-4 to generate dynamic interview questions. To enable this feature:

1. Get an OpenAI API key from [OpenAI Platform](https://platform.openai.com/)
2. Update the API key in `config/app.config.ts`
3. The app will automatically use AI-generated questions when users enable the feature

## Google Play Store Preparation

### Store Listing
- **Title**: TechIQ Interview Prep
- **Short Description**: Professional tech interview preparation with AI-powered questions
- **Category**: Education > Study aids
- **Target Audience**: Professionals and students preparing for tech interviews

## License

This project is proprietary. All rights reserved.
