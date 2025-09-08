import React, { useState } from 'react';
import { Languages, Home, BookOpen, Mic, PenTool, Headphones, MessageSquare, Brain, GamepadIcon } from 'lucide-react';
import LanguageSelector from './components/LanguageSelector';
import Dashboard from './components/Dashboard';
import PronunciationPractice from './components/PronunciationPractice';
import WritingPractice from './components/WritingPractice';
import ReadingComprehension from './components/ReadingComprehension';
import ConversationPractice from './components/ConversationPractice';
import ListeningPractice from './components/ListeningPractice';
import GrammarExercises from './components/GrammarExercises';
import VocabularyBuilder from './components/VocabularyBuilder';
import InteractiveGames from './components/InteractiveGames';

export type Language = 'en' | 'it' | 'fr' | 'de';
export type Activity = 'dashboard' | 'pronunciation' | 'writing' | 'reading' | 'conversation' | 'listening' | 'grammar' | 'vocabulary' | 'games';

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [currentActivity, setCurrentActivity] = useState<Activity>('dashboard');

  const languageNames = {
    en: 'English',
    it: 'Italiano',
    fr: 'Français',
    de: 'Deutsch'
  };

  const activityComponents = {
    dashboard: Dashboard,
    pronunciation: PronunciationPractice,
    writing: WritingPractice,
    reading: ReadingComprehension,
    conversation: ConversationPractice,
    listening: ListeningPractice,
    grammar: GrammarExercises,
    vocabulary: VocabularyBuilder,
    games: InteractiveGames
  };

  const ActivityComponent = activityComponents[currentActivity];

  if (!selectedLanguage) {
    return <LanguageSelector onLanguageSelect={setSelectedLanguage} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Languages className="h-8 w-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">TalkBridge</h1>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                {languageNames[selectedLanguage]}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentActivity('dashboard')}
                className="flex items-center space-x-2 px-3 py-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              >
                <Home className="h-5 w-5" />
                <span className="hidden sm:inline">Dashboard</span>
              </button>
              <button
                onClick={() => setSelectedLanguage(null)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
              >
                Change Language
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ActivityComponent 
          language={selectedLanguage}
          onActivityChange={setCurrentActivity}
        />
      </main>
    </div>
  );
}

export default App;