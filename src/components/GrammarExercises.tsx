import React, { useState } from 'react';
import { Language, Activity } from '../App';
import { ArrowLeft, CheckCircle, XCircle, HelpCircle } from 'lucide-react';

interface GrammarExercisesProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

const GrammarExercises: React.FC<GrammarExercisesProps> = ({ language, onActivityChange }) => {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: number}>({});
  const [showResults, setShowResults] = useState(false);
  const [showExplanation, setShowExplanation] = useState<{[key: number]: boolean}>({});

  const exercises = {
    en: [
      {
        title: 'Present Simple vs Present Continuous',
        description: 'Choose the correct form of the verb',
        questions: [
          {
            question: "I usually _______ coffee in the morning.",
            options: ["drink", "am drinking", "drinks", "drinking"],
            correct: 0,
            explanation: "We use Present Simple for habits and routines. 'Usually' is a signal word for Present Simple."
          },
          {
            question: "Look! It _______ outside.",
            options: ["rains", "is raining", "rain", "rained"],
            correct: 1,
            explanation: "'Look!' indicates something happening now. We use Present Continuous for actions happening at the moment of speaking."
          },
          {
            question: "She _______ to work by bus every day.",
            options: ["is going", "go", "goes", "going"],
            correct: 2,
            explanation: "Third person singular (she) takes -s in Present Simple. 'Every day' indicates a routine."
          }
        ]
      },
      {
        title: 'Past Tense Forms',
        description: 'Complete with the correct past tense form',
        questions: [
          {
            question: "Yesterday, I _______ to the store.",
            options: ["go", "went", "gone", "going"],
            correct: 1,
            explanation: "'Went' is the past simple form of 'go'. We use past simple for completed actions in the past."
          },
          {
            question: "They _______ their homework before dinner.",
            options: ["finished", "finish", "finishing", "finishes"],
            correct: 0,
            explanation: "Past simple form of 'finish' is 'finished'. The action was completed before another past action."
          }
        ]
      }
    ],
    it: [
      {
        title: 'Presente Indicativo vs Presente Continuo',
        description: 'Scegli la forma corretta del verbo',
        questions: [
          {
            question: "Di solito _______ il caffè la mattina.",
            options: ["bevo", "sto bevendo", "bere", "bevuto"],
            correct: 0,
            explanation: "Usiamo il presente indicativo per le abitudini. 'Di solito' indica un'azione abituale."
          },
          {
            question: "Guarda! _______ fuori.",
            options: ["piove", "sta piovendo", "piovere", "piovuto"],
            correct: 1,
            explanation: "'Guarda!' indica qualcosa che sta succedendo ora. Usiamo il presente continuo per azioni in corso."
          }
        ]
      }
    ],
    fr: [
      {
        title: 'Présent vs Présent Continu',
        description: 'Choisissez la forme correcte du verbe',
        questions: [
          {
            question: "D'habitude, je _______ du café le matin.",
            options: ["bois", "suis en train de boire", "boire", "bu"],
            correct: 0,
            explanation: "Nous utilisons le présent pour les habitudes. 'D'habitude' indique une action habituelle."
          },
          {
            question: "Regarde ! Il _______ dehors.",
            options: ["pleut", "est en train de pleuvoir", "pleuvoir", "plu"],
            correct: 1,
            explanation: "'Regarde!' indique quelque chose qui se passe maintenant. Nous utilisons le présent continu pour les actions en cours."
          }
        ]
      }
    ],
    de: [
      {
        title: 'Präsens vs Verlaufsform',
        description: 'Wählen Sie die richtige Verbform',
        questions: [
          {
            question: "Normalerweise _______ ich morgens Kaffee.",
            options: ["trinke", "bin am Trinken", "trinken", "getrunken"],
            correct: 0,
            explanation: "Wir verwenden Präsens für Gewohnheiten. 'Normalerweise' zeigt eine gewöhnliche Handlung an."
          },
          {
            question: "Schau! Es _______ draußen.",
            options: ["regnet", "ist am Regnen", "regnen", "geregnet"],
            correct: 0,
            explanation: "Im Deutschen verwenden wir meist das Präsens auch für laufende Handlungen."
          }
        ]
      }
    ]
  };

  const currentExercises = exercises[language];
  const current = currentExercises[currentExercise];

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    if (showResults) return;
    
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const checkAnswers = () => {
    setShowResults(true);
  };

  const toggleExplanation = (questionIndex: number) => {
    setShowExplanation(prev => ({
      ...prev,
      [questionIndex]: !prev[questionIndex]
    }));
  };

  const nextExercise = () => {
    setCurrentExercise((prev) => (prev + 1) % currentExercises.length);
    setSelectedAnswers({});
    setShowResults(false);
    setShowExplanation({});
  };

  const resetExercise = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setShowExplanation({});
  };

  const getScore = () => {
    let correct = 0;
    current.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct) {
        correct++;
      }
    });
    return correct;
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

      {/* Main Exercise Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Grammar Exercises</h2>
          <p className="text-gray-600">Master grammar rules with interactive exercises</p>
        </div>

        {/* Exercise Title */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-6 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{current.title}</h3>
          <p className="text-gray-700">{current.description}</p>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {current.questions.map((question, questionIndex) => (
            <div key={questionIndex} className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-lg font-semibold text-gray-900">
                  {questionIndex + 1}. {question.question}
                </h4>
                {showResults && (
                  <button
                    onClick={() => toggleExplanation(questionIndex)}
                    className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-700 text-sm"
                  >
                    <HelpCircle className="h-4 w-4" />
                    <span>Explanation</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedAnswers[questionIndex] === optionIndex
                        ? showResults
                          ? optionIndex === question.correct
                            ? 'bg-green-100 border-2 border-green-300'
                            : 'bg-red-100 border-2 border-red-300'
                          : 'bg-indigo-100 border-2 border-indigo-300'
                        : showResults && optionIndex === question.correct
                          ? 'bg-green-100 border-2 border-green-300'
                          : 'hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      checked={selectedAnswers[questionIndex] === optionIndex}
                      onChange={() => handleAnswerSelect(questionIndex, optionIndex)}
                      disabled={showResults}
                      className="text-indigo-600"
                    />
                    <span className="flex-1">{option}</span>
                    {showResults && (
                      <>
                        {optionIndex === question.correct && (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        )}
                        {selectedAnswers[questionIndex] === optionIndex && optionIndex !== question.correct && (
                          <XCircle className="h-5 w-5 text-red-600" />
                        )}
                      </>
                    )}
                  </label>
                ))}
              </div>

              {/* Explanation */}
              {showResults && showExplanation[questionIndex] && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-blue-800">{question.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Results */}
        {showResults && (
          <div className="mt-8 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6">
            <div className="text-center">
              <h4 className="text-2xl font-bold text-gray-900 mb-2">
                Your Score: {getScore()}/{current.questions.length}
              </h4>
              <p className="text-gray-700">
                {getScore() === current.questions.length
                  ? 'Perfect! You have mastered this grammar topic.'
                  : getScore() >= current.questions.length * 0.7
                    ? 'Great work! You understand most of the grammar rules.'
                    : 'Keep practicing! Review the explanations and try again.'}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          {!showResults ? (
            <button
              onClick={checkAnswers}
              disabled={Object.keys(selectedAnswers).length !== current.questions.length}
              className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                Object.keys(selectedAnswers).length !== current.questions.length
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              Check Answers
            </button>
          ) : (
            <div className="flex space-x-4">
              <button
                onClick={resetExercise}
                className="px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={nextExercise}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Next Exercise
              </button>
            </div>
          )}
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
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentExercise + 1) / currentExercises.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Grammar Tips */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-3">📚 Grammar Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>• Read each question carefully before choosing</div>
          <div>• Look for signal words that indicate tense</div>
          <div>• Use the explanations to understand the rules</div>
          <div>• Practice regularly to internalize grammar patterns</div>
        </div>
      </div>
    </div>
  );
};

export default GrammarExercises;