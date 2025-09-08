# TalkBridge - Multilingual Learning Application

A comprehensive web application for learning English, Italian, French, and German through interactive exercises, games, and voice practice.

## Features

- **Multi-language Support**: English, Italian, French, German
- **Voice Integration**: Speech recognition and text-to-speech
- **Interactive Activities**: 8 different learning modules
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Professional UI**: Clean, modern interface

## Learning Modules

1. **Pronunciation Practice** - Voice recognition for accent training
2. **Writing Practice** - Guided writing exercises with feedback
3. **Reading Comprehension** - Interactive texts with questions
4. **Conversation Practice** - AI chatbot conversations
5. **Listening Practice** - Audio exercises with comprehension questions
6. **Grammar Exercises** - Interactive grammar rules and practice
7. **Vocabulary Builder** - Flashcards and vocabulary games
8. **Interactive Games** - Word matching, scrambles, and quizzes

## Setup Instructions for Visual Studio Code

1. **Create a new folder** for your project
2. **Copy all files** from this project into your folder
3. **Open the folder** in Visual Studio Code
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Start development server**:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── App.tsx                 # Main application component
├── main.tsx               # Application entry point
├── index.css              # Global styles
└── components/            # All learning modules
    ├── LanguageSelector.tsx
    ├── Dashboard.tsx
    ├── PronunciationPractice.tsx
    ├── WritingPractice.tsx
    ├── ReadingComprehension.tsx
    ├── ConversationPractice.tsx
    ├── ListeningPractice.tsx
    ├── GrammarExercises.tsx
    ├── VocabularyBuilder.tsx
    └── InteractiveGames.tsx
```

## Technologies Used

- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Web Speech API for voice features
- Vite for development and building

## Browser Compatibility

- Chrome/Edge: Full voice support
- Firefox: Limited voice support
- Safari: Basic voice support
- Mobile browsers: Varies by device

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
