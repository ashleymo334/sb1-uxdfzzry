import React, { useState } from 'react';
import { Language, Activity } from '../App';
import { ArrowLeft, Send, CheckCircle, XCircle, Lightbulb } from 'lucide-react';

interface WritingPracticeProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

const WritingPractice: React.FC<WritingPracticeProps> = ({ language, onActivityChange }) => {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [userText, setUserText] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const exercises = {
    en: [
      {
        prompt: 'Describe your daily routine',
        hint: 'Include what time you wake up, what you eat for breakfast, and your activities.',
        sample: 'I wake up at 7 AM every morning. First, I brush my teeth and wash my face...'
      },
      {
        prompt: 'Write about your favorite hobby',
        hint: 'Explain what you enjoy doing in your free time and why you like it.',
        sample: 'My favorite hobby is reading because it allows me to explore different worlds...'
      },
      {
        prompt: 'Describe your hometown',
        hint: 'Write about the place where you grew up, its features, and what makes it special.',
        sample: 'My hometown is a small city with beautiful parks and friendly people...'
      }
    ],
    it: [
      {
        prompt: 'Descrivi la tua routine quotidiana',
        hint: 'Includi a che ora ti svegli, cosa mangi per colazione e le tue attività.',
        sample: 'Mi sveglio alle 7 ogni mattina. Prima mi lavo i denti e mi lavo la faccia...'
      },
      {
        prompt: 'Scrivi del tuo hobby preferito',
        hint: 'Spiega cosa ti piace fare nel tempo libero e perché ti piace.',
        sample: 'Il mio hobby preferito è leggere perché mi permette di esplorare mondi diversi...'
      },
      {
        prompt: 'Descrivi la tua città natale',
        hint: 'Scrivi del posto dove sei cresciuto, le sue caratteristiche e cosa lo rende speciale.',
        sample: 'La mia città natale è una piccola città con bei parchi e persone amichevoli...'
      }
    ],
    fr: [
      {
        prompt: 'Décrivez votre routine quotidienne',
        hint: 'Incluez l\'heure à laquelle vous vous réveillez, ce que vous mangez au petit-déjeuner et vos activités.',
        sample: 'Je me réveille à 7h tous les matins. D\'abord, je me brosse les dents et me lave le visage...'
      },
      {
        prompt: 'Écrivez sur votre passe-temps préféré',
        hint: 'Expliquez ce que vous aimez faire pendant votre temps libre et pourquoi vous l\'aimez.',
        sample: 'Mon passe-temps préféré est la lecture car elle me permet d\'explorer différents mondes...'
      },
      {
        prompt: 'Décrivez votre ville natale',
        hint: 'Écrivez sur l\'endroit où vous avez grandi, ses caractéristiques et ce qui le rend spécial.',
        sample: 'Ma ville natale est une petite ville avec de beaux parcs et des gens sympathiques...'
      }
    ],
    de: [
      {
        prompt: 'Beschreiben Sie Ihre tägliche Routine',
        hint: 'Geben Sie an, wann Sie aufwachen, was Sie zum Frühstück essen und Ihre Aktivitäten.',
        sample: 'Ich wache jeden Morgen um 7 Uhr auf. Zuerst putze ich mir die Zähne und wasche mein Gesicht...'
      },
      {
        prompt: 'Schreiben Sie über Ihr Lieblingshobby',
        hint: 'Erklären Sie, was Sie gerne in Ihrer Freizeit tun und warum Sie es mögen.',
        sample: 'Mein Lieblingshobby ist das Lesen, weil es mir erlaubt, verschiedene Welten zu erkunden...'
      },
      {
        prompt: 'Beschreiben Sie Ihre Heimatstadt',
        hint: 'Schreiben Sie über den Ort, wo Sie aufgewachsen sind, seine Merkmale und was ihn besonders macht.',
        sample: 'Meine Heimatstadt ist eine kleine Stadt mit schönen Parks und freundlichen Menschen...'
      }
    ]
  };

  const currentExercises = exercises[language];
  const current = currentExercises[currentExercise];

  const checkWriting = () => {
    setIsChecking(true);
    
    // Simulate checking process
    setTimeout(() => {
      const wordCount = userText.trim().split(/\s+/).length;
      let feedback = '';
      
      if (wordCount < 20) {
        feedback = 'Good start! Try to write more details to expand your ideas. Aim for at least 50 words.';
      } else if (wordCount < 50) {
        feedback = 'Great effort! Your writing shows good structure. Consider adding more examples or descriptions.';
      } else {
        feedback = 'Excellent work! Your writing is detailed and well-structured. Keep practicing to improve even more!';
      }
      
      setFeedback(feedback);
      setIsChecking(false);
    }, 2000);
  };

  const nextExercise = () => {
    setCurrentExercise((prev) => (prev + 1) % currentExercises.length);
    setUserText('');
    setFeedback(null);
  };

  const resetExercise = () => {
    setUserText('');
    setFeedback(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onActivityChange('dashboard')}
          className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Dashboard</span>
        </button>
        <div className="text-sm text-gray-500">
          Exercise {currentExercise + 1} of {currentExercises.length}
        </div>
      </div>

      {/* Main Writing Area */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Writing Practice</h2>
          <p className="text-gray-600">Express your thoughts and improve your writing skills</p>
        </div>

        {/* Exercise Prompt */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">{current.prompt}</h3>
          
          <div className="flex items-start space-x-3 mb-4">
            <Lightbulb className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <p className="text-gray-700">{current.hint}</p>
          </div>
          
          <div className="border-l-4 border-green-400 pl-4">
            <p className="text-sm text-gray-600 italic">
              <strong>Example start:</strong> {current.sample}
            </p>
          </div>
        </div>

        {/* Writing Area */}
        <div className="space-y-4">
          <textarea
            value={userText}
            onChange={(e) => setUserText(e.target.value)}
            placeholder="Start writing here..."
            className="w-full h-64 p-4 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Words: {userText.trim() ? userText.trim().split(/\s+/).length : 0}
            </div>
            
            <button
              onClick={checkWriting}
              disabled={!userText.trim() || isChecking}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg transition-colors ${
                !userText.trim() || isChecking
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              <Send className="h-5 w-5" />
              <span>{isChecking ? 'Checking...' : 'Check Writing'}</span>
            </button>
          </div>
        </div>

        {/* Feedback */}
        {feedback && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-6 w-6 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-blue-900 mb-2">Feedback</h4>
                <p className="text-blue-800">{feedback}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <button
          onClick={resetExercise}
          className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          Reset
        </button>
        
        <div className="flex space-x-4">
          <button
            onClick={nextExercise}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Next Exercise
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Progress</span>
          <span className="text-sm text-gray-600">{Math.round(((currentExercise + 1) / currentExercises.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentExercise + 1) / currentExercises.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default WritingPractice;