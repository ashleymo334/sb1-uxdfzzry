import React, { useState } from 'react';
import { Language, Activity } from '../App';
import { ArrowLeft, RotateCcw, Volume2, CheckCircle, XCircle, Star } from 'lucide-react';

interface VocabularyBuilderProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

interface Flashcard {
  word: string;
  translation: string;
  pronunciation: string;
  example: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
}

const VocabularyBuilder: React.FC<VocabularyBuilderProps> = ({ language, onActivityChange }) => {
  const [currentCard, setCurrentCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [studyMode, setStudyMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [masteredCards, setMasteredCards] = useState<Set<number>>(new Set());

  const vocabularySet = {
    en: [
      {
        word: 'Serendipity',
        translation: 'A pleasant surprise or fortunate accident',
        pronunciation: '/ˌserənˈdɪpəti/',
        example: 'Meeting my best friend at the coffee shop was pure serendipity.',
        difficulty: 'advanced' as const,
        category: 'Abstract concepts'
      },
      {
        word: 'Entrepreneur',
        translation: 'A person who starts and runs a business',
        pronunciation: '/ˌɒntrəprəˈnɜːr/',
        example: 'She became a successful entrepreneur after launching her tech startup.',
        difficulty: 'intermediate' as const,
        category: 'Business'
      },
      {
        word: 'Magnificent',
        translation: 'Extremely beautiful or impressive',
        pronunciation: '/mæɡˈnɪfɪsənt/',
        example: 'The view from the mountain was absolutely magnificent.',
        difficulty: 'beginner' as const,
        category: 'Adjectives'
      },
      {
        word: 'Perseverance',
        translation: 'Persistence in doing something despite difficulties',
        pronunciation: '/ˌpɜːrsəˈvɪrəns/',
        example: 'His perseverance helped him graduate despite the challenges.',
        difficulty: 'intermediate' as const,
        category: 'Character traits'
      }
    ],
    it: [
      {
        word: 'Meraviglioso',
        translation: 'Wonderful, marvelous',
        pronunciation: '/meraviʎˈʎoso/',
        example: 'È stato un viaggio meraviglioso in Toscana.',
        difficulty: 'beginner' as const,
        category: 'Aggettivi'
      },
      {
        word: 'Intraprendente',
        translation: 'Enterprising, resourceful',
        pronunciation: '/intraprenˈdente/',
        example: 'È una persona molto intraprendente negli affari.',
        difficulty: 'intermediate' as const,
        category: 'Carattere'
      },
      {
        word: 'Perseveranza',
        translation: 'Perseverance, persistence',
        pronunciation: '/perseveˈrantsa/',
        example: 'La perseveranza è la chiave del successo.',
        difficulty: 'intermediate' as const,
        category: 'Virtù'
      },
      {
        word: 'Spontaneità',
        translation: 'Spontaneity, naturalness',
        pronunciation: '/spontaneiˈta/',
        example: 'Mi piace la sua spontaneità nel parlare.',
        difficulty: 'advanced' as const,
        category: 'Concetti astratti'
      }
    ],
    fr: [
      {
        word: 'Magnifique',
        translation: 'Magnificent, wonderful',
        pronunciation: '/maɲiˈfik/',
        example: 'Le coucher de soleil était magnifique ce soir.',
        difficulty: 'beginner' as const,
        category: 'Adjectifs'
      },
      {
        word: 'Entrepreneur',
        translation: 'Entrepreneur, businessperson',
        pronunciation: '/ɑ̃trəprəˈnœr/',
        example: 'Elle est devenue entrepreneur dans le domaine technologique.',
        difficulty: 'intermediate' as const,
        category: 'Professions'
      },
      {
        word: 'Persévérance',
        translation: 'Perseverance, persistence',
        pronunciation: '/perseverɑ̃s/',
        example: 'Sa persévérance lui a permis de réussir ses études.',
        difficulty: 'intermediate' as const,
        category: 'Qualités'
      },
      {
        word: 'Épanouissement',
        translation: 'Fulfillment, blossoming',
        pronunciation: '/epanuisman/',
        example: 'Ce travail lui apporte un grand épanouissement personnel.',
        difficulty: 'advanced' as const,
        category: 'Concepts abstraits'
      }
    ],
    de: [
      {
        word: 'Wunderschön',
        translation: 'Beautiful, gorgeous',
        pronunciation: '/ˈvʊndɐʃøːn/',
        example: 'Die Landschaft in den Alpen ist wunderschön.',
        difficulty: 'beginner' as const,
        category: 'Adjektive'
      },
      {
        word: 'Unternehmer',
        translation: 'Entrepreneur, businessperson',
        pronunciation: '/ˈʊntɐneːmɐ/',
        example: 'Er ist ein erfolgreicher Unternehmer in der IT-Branche.',
        difficulty: 'intermediate' as const,
        category: 'Berufe'
      },
      {
        word: 'Ausdauer',
        translation: 'Endurance, perseverance',
        pronunciation: '/ˈaʊsˌdaʊɐ/',
        example: 'Mit viel Ausdauer hat sie ihr Ziel erreicht.',
        difficulty: 'intermediate' as const,
        category: 'Eigenschaften'
      },
      {
        word: 'Gelassenheit',
        translation: 'Serenity, composure',
        pronunciation: '/ɡəˈlasn̩haɪt/',
        example: 'Seine Gelassenheit in stressigen Situationen ist bewundernswert.',
        difficulty: 'advanced' as const,
        category: 'Abstrakte Begriffe'
      }
    ]
  };

  const currentVocab = vocabularySet[language];
  const current = currentVocab[currentCard];

  const playAudio = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(current.word);
      const langCodes = { en: 'en-US', it: 'it-IT', fr: 'fr-FR', de: 'de-DE' };
      utterance.lang = langCodes[language];
      utterance.rate = 0.7;
      speechSynthesis.speak(utterance);
    }
  };

  const flipCard = () => {
    setShowAnswer(!showAnswer);
  };

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % currentVocab.length);
    setShowAnswer(false);
    setQuizAnswer('');
    setQuizFeedback(null);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + currentVocab.length) % currentVocab.length);
    setShowAnswer(false);
    setQuizAnswer('');
    setQuizFeedback(null);
  };

  const checkQuizAnswer = () => {
    const isCorrect = quizAnswer.toLowerCase().trim() === current.word.toLowerCase();
    setQuizFeedback(isCorrect ? 'correct' : 'incorrect');
  };

  const markAsMastered = () => {
    setMasteredCards(prev => new Set(prev).add(currentCard));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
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
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setStudyMode('flashcards')}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                studyMode === 'flashcards' 
                  ? 'bg-white text-teal-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Flashcards
            </button>
            <button
              onClick={() => setStudyMode('quiz')}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                studyMode === 'quiz' 
                  ? 'bg-white text-teal-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Quiz
            </button>
          </div>
          <div className="text-sm text-gray-500">
            {currentCard + 1} of {currentVocab.length}
          </div>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Vocabulary Builder</h2>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(current.difficulty)}`}>
                {current.difficulty}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                {current.category}
              </span>
            </div>
          </div>
        </div>

        {studyMode === 'flashcards' ? (
          <div className="p-8">
            <div 
              className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 min-h-[300px] flex flex-col justify-center cursor-pointer transition-all duration-300 hover:shadow-lg"
              onClick={flipCard}
            >
              {!showAnswer ? (
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <h3 className="text-4xl font-bold text-gray-900">{current.word}</h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playAudio();
                      }}
                      className="p-2 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition-colors"
                    >
                      <Volume2 className="h-5 w-5" />
                    </button>
                  </div>
                  <p className="text-xl text-gray-600 mb-6">{current.pronunciation}</p>
                  <p className="text-gray-500">Click to see translation</p>
                </div>
              ) : (
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">Translation</h4>
                  <p className="text-xl text-gray-700 mb-6">{current.translation}</p>
                  <div className="bg-white rounded-xl p-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Example:</h5>
                    <p className="text-gray-700 italic">{current.example}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center mt-6">
              <div className="flex space-x-4">
                <button
                  onClick={prevCard}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ← Previous
                </button>
                <button
                  onClick={nextCard}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Next →
                </button>
              </div>

              <button
                onClick={markAsMastered}
                disabled={masteredCards.has(currentCard)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  masteredCards.has(currentCard)
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Star className={`h-5 w-5 ${masteredCards.has(currentCard) ? 'fill-current' : ''}`} />
                <span>{masteredCards.has(currentCard) ? 'Mastered' : 'Mark as Mastered'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-8">
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 min-h-[300px]">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">What does this word mean?</h3>
                <div className="flex items-center justify-center space-x-4">
                  <p className="text-3xl font-bold text-teal-600">{current.translation}</p>
                  <button
                    onClick={playAudio}
                    className="p-2 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition-colors"
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="max-w-md mx-auto">
                <input
                  type="text"
                  value={quizAnswer}
                  onChange={(e) => setQuizAnswer(e.target.value)}
                  placeholder="Type the word here..."
                  disabled={quizFeedback !== null}
                  className="w-full p-4 border border-gray-300 rounded-xl text-center text-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-100"
                />

                {quizFeedback === null ? (
                  <button
                    onClick={checkQuizAnswer}
                    disabled={!quizAnswer.trim()}
                    className={`w-full mt-4 py-3 rounded-xl font-medium transition-colors ${
                      !quizAnswer.trim()
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                    }`}
                  >
                    Check Answer
                  </button>
                ) : (
                  <div className="mt-4">
                    <div className={`p-4 rounded-xl mb-4 ${
                      quizFeedback === 'correct' 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-red-50 border border-red-200'
                    }`}>
                      <div className="flex items-center justify-center space-x-2">
                        {quizFeedback === 'correct' ? (
                          <CheckCircle className="h-6 w-6 text-green-600" />
                        ) : (
                          <XCircle className="h-6 w-6 text-red-600" />
                        )}
                        <span className={`font-medium ${
                          quizFeedback === 'correct' ? 'text-green-800' : 'text-red-800'
                        }`}>
                          {quizFeedback === 'correct' ? 'Correct!' : `Incorrect. The answer is: ${current.word}`}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 mb-4">
                      <p className="text-gray-700 italic">{current.example}</p>
                    </div>

                    <button
                      onClick={nextCard}
                      className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                      Next Word
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-600">Progress</span>
          <span className="text-sm text-gray-600">{masteredCards.size}/{currentVocab.length} mastered</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-teal-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(masteredCards.size / currentVocab.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Study Tips */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-3">🎯 Study Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>• Use flashcards to memorize new words</div>
          <div>• Take quizzes to test your knowledge</div>
          <div>• Practice pronunciation with audio</div>
          <div>• Mark words as mastered when you know them well</div>
        </div>
      </div>
    </div>
  );
};

export default VocabularyBuilder;