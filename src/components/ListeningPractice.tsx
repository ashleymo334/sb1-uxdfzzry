import React, { useState } from 'react';
import { Language, Activity } from '../App';
import { ArrowLeft, Play, Pause, RotateCcw, CheckCircle, XCircle, Volume2 } from 'lucide-react';

interface ListeningPracticeProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

const ListeningPractice: React.FC<ListeningPracticeProps> = ({ language, onActivityChange }) => {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const exercises = {
    en: [
      {
        title: 'Daily Routine',
        audio: 'I wake up every morning at seven o\'clock. First, I brush my teeth and take a shower. Then I have breakfast with my family.',
        question: 'What time does the speaker wake up?',
        answer: 'seven o\'clock',
        alternatives: ['7 o\'clock', '7:00', 'seven', '7 AM'],
        difficulty: 'Easy'
      },
      {
        title: 'Weather Report',
        audio: 'Tomorrow will be sunny with temperatures reaching twenty-five degrees Celsius. There\'s a slight chance of rain in the evening.',
        question: 'What will the temperature be tomorrow?',
        answer: 'twenty-five degrees Celsius',
        alternatives: ['25 degrees Celsius', '25°C', 'twenty five degrees'],
        difficulty: 'Medium'
      },
      {
        title: 'Restaurant Conversation',
        audio: 'Good evening! Welcome to our restaurant. Would you like a table by the window or would you prefer something more private?',
        question: 'What are the two seating options mentioned?',
        answer: 'by the window or something more private',
        alternatives: ['window or private', 'window and private seating'],
        difficulty: 'Hard'
      }
    ],
    it: [
      {
        title: 'Routine Quotidiana',
        audio: 'Mi sveglio ogni mattina alle sette. Prima mi lavo i denti e faccio la doccia. Poi faccio colazione con la mia famiglia.',
        question: 'A che ora si sveglia chi parla?',
        answer: 'alle sette',
        alternatives: ['7', 'sette', 'ore 7'],
        difficulty: 'Facile'
      },
      {
        title: 'Previsioni del Tempo',
        audio: 'Domani sarà soleggiato con temperature che raggiungeranno i venticinque gradi Celsius. C\'è una leggera possibilità di pioggia la sera.',
        question: 'Quale sarà la temperatura domani?',
        answer: 'venticinque gradi Celsius',
        alternatives: ['25 gradi Celsius', '25°C', 'venticinque gradi'],
        difficulty: 'Medio'
      },
      {
        title: 'Conversazione al Ristorante',
        audio: 'Buonasera! Benvenuti nel nostro ristorante. Volete un tavolo vicino alla finestra o preferite qualcosa di più privato?',
        question: 'Quali sono le due opzioni di posti a sedere menzionate?',
        answer: 'vicino alla finestra o qualcosa di più privato',
        alternatives: ['finestra o privato', 'finestra e posto privato'],
        difficulty: 'Difficile'
      }
    ],
    fr: [
      {
        title: 'Routine Quotidienne',
        audio: 'Je me réveille chaque matin à sept heures. D\'abord, je me brosse les dents et je prends une douche. Puis je prends le petit-déjeuner avec ma famille.',
        question: 'À quelle heure le locuteur se réveille-t-il ?',
        answer: 'sept heures',
        alternatives: ['7 heures', '7h', 'sept'],
        difficulty: 'Facile'
      },
      {
        title: 'Bulletin Météo',
        audio: 'Demain sera ensoleillé avec des températures atteignant vingt-cinq degrés Celsius. Il y a une légère chance de pluie le soir.',
        question: 'Quelle sera la température demain ?',
        answer: 'vingt-cinq degrés Celsius',
        alternatives: ['25 degrés Celsius', '25°C', 'vingt cinq degrés'],
        difficulty: 'Moyen'
      },
      {
        title: 'Conversation au Restaurant',
        audio: 'Bonsoir ! Bienvenue dans notre restaurant. Voulez-vous une table près de la fenêtre ou préférez-vous quelque chose de plus privé ?',
        question: 'Quelles sont les deux options de places mentionnées ?',
        answer: 'près de la fenêtre ou quelque chose de plus privé',
        alternatives: ['fenêtre ou privé', 'fenêtre et place privée'],
        difficulty: 'Difficile'
      }
    ],
    de: [
      {
        title: 'Tägliche Routine',
        audio: 'Ich wache jeden Morgen um sieben Uhr auf. Zuerst putze ich mir die Zähne und dusche. Dann frühstücke ich mit meiner Familie.',
        question: 'Um welche Zeit wacht der Sprecher auf?',
        answer: 'um sieben Uhr',
        alternatives: ['7 Uhr', 'sieben', 'um 7'],
        difficulty: 'Einfach'
      },
      {
        title: 'Wetterbericht',
        audio: 'Morgen wird es sonnig mit Temperaturen von fünfundzwanzig Grad Celsius. Es gibt eine geringe Regenwahrscheinlichkeit am Abend.',
        question: 'Wie hoch wird die Temperatur morgen sein?',
        answer: 'fünfundzwanzig Grad Celsius',
        alternatives: ['25 Grad Celsius', '25°C', 'fünfundzwanzig Grad'],
        difficulty: 'Mittel'
      },
      {
        title: 'Restaurant Gespräch',
        audio: 'Guten Abend! Willkommen in unserem Restaurant. Möchten Sie einen Tisch am Fenster oder bevorzugen Sie etwas Privateres?',
        question: 'Welche zwei Sitzoptionen werden erwähnt?',
        answer: 'am Fenster oder etwas Privateres',
        alternatives: ['Fenster oder privat', 'Fenster und privater Platz'],
        difficulty: 'Schwer'
      }
    ]
  };

  const currentExercises = exercises[language];
  const current = currentExercises[currentExercise];

  const playAudio = () => {
    setIsPlaying(true);
    
    // Use Web Speech API for text-to-speech
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(current.audio);
      const langCodes = { en: 'en-US', it: 'it-IT', fr: 'fr-FR', de: 'de-DE' };
      utterance.lang = langCodes[language];
      utterance.rate = 0.9;
      
      utterance.onend = () => setIsPlaying(false);
      speechSynthesis.speak(utterance);
    } else {
      // Fallback - just simulate playing
      setTimeout(() => setIsPlaying(false), 3000);
    }
  };

  const stopAudio = () => {
    setIsPlaying(false);
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  };

  const checkAnswer = () => {
    const userAnswer = userInput.toLowerCase().trim();
    const correctAnswer = current.answer.toLowerCase();
    
    // Check if answer matches exactly or is in alternatives
    const isCorrect = userAnswer === correctAnswer || 
                     current.alternatives.some(alt => alt.toLowerCase() === userAnswer);
    
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setShowAnswer(true);
  };

  const nextExercise = () => {
    setCurrentExercise((prev) => (prev + 1) % currentExercises.length);
    setUserInput('');
    setShowAnswer(false);
    setFeedback(null);
  };

  const resetExercise = () => {
    setUserInput('');
    setShowAnswer(false);
    setFeedback(null);
    stopAudio();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
      case 'facile':
      case 'einfach':
        return 'bg-green-100 text-green-800';
      case 'medium':
      case 'moyen':
      case 'medio':
      case 'mittel':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
      case 'difficile':
      case 'schwer':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
        <div className="flex items-center space-x-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(current.difficulty)}`}>
            {current.difficulty}
          </span>
          <div className="text-sm text-gray-500">
            Exercise {currentExercise + 1} of {currentExercises.length}
          </div>
        </div>
      </div>

      {/* Main Exercise Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Listening Practice</h2>
          <p className="text-gray-600">Listen carefully and answer the questions</p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Exercise Title */}
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{current.title}</h3>
              <div className="flex items-center justify-center space-x-2 text-gray-600">
                <Volume2 className="h-5 w-5" />
                <span>Listen to the audio and answer the question below</span>
              </div>
            </div>
          </div>

          {/* Audio Controls */}
          <div className="text-center mb-8">
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="mb-4">
                <button
                  onClick={isPlaying ? stopAudio : playAudio}
                  className={`p-6 rounded-full transition-all duration-300 ${
                    isPlaying 
                      ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-200' 
                      : 'bg-pink-500 hover:bg-pink-600 shadow-lg shadow-pink-200'
                  } text-white`}
                >
                  {isPlaying ? (
                    <Pause className="h-8 w-8" />
                  ) : (
                    <Play className="h-8 w-8" />
                  )}
                </button>
              </div>
              <p className="text-gray-600">
                {isPlaying ? 'Playing audio... Click to stop' : 'Click to play the audio'}
              </p>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-4 text-center">
              {current.question}
            </h4>
            
            <div className="space-y-4">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Type your answer here..."
                disabled={showAnswer}
                className="w-full p-4 border border-gray-300 rounded-xl text-center text-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent disabled:bg-gray-100"
              />
              
              {!showAnswer ? (
                <button
                  onClick={checkAnswer}
                  disabled={!userInput.trim()}
                  className={`w-full py-3 rounded-xl font-medium transition-colors ${
                    !userInput.trim()
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-pink-600 text-white hover:bg-pink-700'
                  }`}
                >
                  Check Answer
                </button>
              ) : (
                <div className="space-y-4">
                  {/* Feedback */}
                  <div className={`p-4 rounded-xl ${
                    feedback === 'correct' 
                      ? 'bg-green-50 border border-green-200' 
                      : 'bg-red-50 border border-red-200'
                  }`}>
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      {feedback === 'correct' ? (
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      ) : (
                        <XCircle className="h-6 w-6 text-red-600" />
                      )}
                      <span className={`font-medium ${
                        feedback === 'correct' ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {feedback === 'correct' ? 'Correct!' : 'Not quite right'}
                      </span>
                    </div>
                    
                    <div className="text-center">
                      <p className="font-medium text-gray-900 mb-2">Correct answer:</p>
                      <p className="text-gray-700">{current.answer}</p>
                      
                      {current.alternatives.length > 0 && (
                        <div className="mt-3 text-sm text-gray-600">
                          <p>Also accepted: {current.alternatives.join(', ')}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={resetExercise}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <RotateCcw className="h-5 w-5" />
                      <span>Try Again</span>
                    </button>
                    <button
                      onClick={nextExercise}
                      className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      Next Exercise
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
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
            className="bg-pink-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentExercise + 1) / currentExercises.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-3">🎧 Listening Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>• Listen for key words and phrases</div>
          <div>• Don't worry if you don't understand everything</div>
          <div>• You can replay the audio as many times as needed</div>
          <div>• Focus on the question to guide your listening</div>
        </div>
      </div>
    </div>
  );
};

export default ListeningPractice;