import React, { useState } from 'react';
import { Language, Activity } from '../App';
import { ArrowLeft, BookOpen, CheckCircle, XCircle } from 'lucide-react';

interface ReadingComprehensionProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

const ReadingComprehension: React.FC<ReadingComprehensionProps> = ({ language, onActivityChange }) => {
  const [currentText, setCurrentText] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: number}>({});
  const [showResults, setShowResults] = useState(false);

  const texts = {
    en: [
      {
        title: 'The Digital Age',
        content: `The digital age has transformed how we communicate, work, and learn. Social media platforms connect people across continents, while online education makes learning accessible to millions. However, this digital revolution also brings challenges. Many people struggle with information overload and find it difficult to distinguish between reliable and unreliable sources. Digital literacy has become as important as traditional literacy in our modern world.`,
        questions: [
          {
            question: 'What has the digital age transformed?',
            options: ['Only communication', 'Communication, work, and learning', 'Only education', 'Only social media'],
            correct: 1
          },
          {
            question: 'What challenge is mentioned in the text?',
            options: ['Lack of internet access', 'Information overload', 'Expensive technology', 'Poor social media platforms'],
            correct: 1
          },
          {
            question: 'According to the text, digital literacy is:',
            options: ['Less important than traditional literacy', 'Only needed for students', 'As important as traditional literacy', 'Only for older adults'],
            correct: 2
          }
        ]
      }
    ],
    it: [
      {
        title: 'L\'Era Digitale',
        content: `L'era digitale ha trasformato il modo in cui comunichiamo, lavoriamo e impariamo. Le piattaforme social collegano le persone attraverso i continenti, mentre l'educazione online rende l'apprendimento accessibile a milioni di persone. Tuttavia, questa rivoluzione digitale porta anche delle sfide. Molte persone lottano con il sovraccarico di informazioni e trovano difficile distinguere tra fonti affidabili e inaffidabili. L'alfabetizzazione digitale è diventata importante quanto quella tradizionale nel nostro mondo moderno.`,
        questions: [
          {
            question: 'Cosa ha trasformato l\'era digitale?',
            options: ['Solo la comunicazione', 'Comunicazione, lavoro e apprendimento', 'Solo l\'educazione', 'Solo i social media'],
            correct: 1
          },
          {
            question: 'Quale sfida è menzionata nel testo?',
            options: ['Mancanza di accesso a internet', 'Sovraccarico di informazioni', 'Tecnologia costosa', 'Piattaforme social scadenti'],
            correct: 1
          },
          {
            question: 'Secondo il testo, l\'alfabetizzazione digitale è:',
            options: ['Meno importante di quella tradizionale', 'Necessaria solo per gli studenti', 'Importante quanto quella tradizionale', 'Solo per gli anziani'],
            correct: 2
          }
        ]
      }
    ],
    fr: [
      {
        title: 'L\'Ère Numérique',
        content: `L'ère numérique a transformé notre façon de communiquer, de travailler et d'apprendre. Les plateformes de médias sociaux connectent les gens à travers les continents, tandis que l'éducation en ligne rend l'apprentissage accessible à des millions de personnes. Cependant, cette révolution numérique apporte aussi des défis. Beaucoup de personnes luttent contre la surcharge d'informations et trouvent difficile de distinguer entre sources fiables et non fiables. La littératie numérique est devenue aussi importante que la littératie traditionnelle dans notre monde moderne.`,
        questions: [
          {
            question: 'Qu\'a transformé l\'ère numérique ?',
            options: ['Seulement la communication', 'Communication, travail et apprentissage', 'Seulement l\'éducation', 'Seulement les médias sociaux'],
            correct: 1
          },
          {
            question: 'Quel défi est mentionné dans le texte ?',
            options: ['Manque d\'accès internet', 'Surcharge d\'informations', 'Technologie chère', 'Plateformes sociales médiocres'],
            correct: 1
          },
          {
            question: 'Selon le texte, la littératie numérique est :',
            options: ['Moins importante que la traditionnelle', 'Nécessaire seulement pour les étudiants', 'Aussi importante que la traditionnelle', 'Seulement pour les personnes âgées'],
            correct: 2
          }
        ]
      }
    ],
    de: [
      {
        title: 'Das Digitale Zeitalter',
        content: `Das digitale Zeitalter hat verändert, wie wir kommunizieren, arbeiten und lernen. Social-Media-Plattformen verbinden Menschen über Kontinente hinweg, während Online-Bildung das Lernen für Millionen zugänglich macht. Diese digitale Revolution bringt jedoch auch Herausforderungen mit sich. Viele Menschen kämpfen mit Informationsüberfluss und finden es schwierig, zwischen zuverlässigen und unzuverlässigen Quellen zu unterscheiden. Digitale Kompetenz ist in unserer modernen Welt genauso wichtig geworden wie traditionelle Kompetenz.`,
        questions: [
          {
            question: 'Was hat das digitale Zeitalter verändert?',
            options: ['Nur Kommunikation', 'Kommunikation, Arbeit und Lernen', 'Nur Bildung', 'Nur soziale Medien'],
            correct: 1
          },
          {
            question: 'Welche Herausforderung wird im Text erwähnt?',
            options: ['Mangel an Internetzugang', 'Informationsüberfluss', 'Teure Technologie', 'Schlechte Social-Media-Plattformen'],
            correct: 1
          },
          {
            question: 'Laut dem Text ist digitale Kompetenz:',
            options: ['Weniger wichtig als traditionelle', 'Nur für Studenten nötig', 'Genauso wichtig wie traditionelle', 'Nur für ältere Erwachsene'],
            correct: 2
          }
        ]
      }
    ]
  };

  const currentTexts = texts[language];
  const current = currentTexts[currentText];

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const checkAnswers = () => {
    setShowResults(true);
  };

  const nextText = () => {
    setCurrentText((prev) => (prev + 1) % currentTexts.length);
    setSelectedAnswers({});
    setShowResults(false);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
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
          Text {currentText + 1} of {currentTexts.length}
        </div>
      </div>

      {/* Reading Text */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Reading Comprehension</h2>
          <p className="text-gray-600">Read carefully and answer the questions</p>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="h-6 w-6 text-purple-600" />
            <h3 className="text-2xl font-bold text-gray-900">{current.title}</h3>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">
            {current.content}
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-gray-900 mb-4">Comprehension Questions</h4>
          
          {current.questions.map((question, questionIndex) => (
            <div key={questionIndex} className="bg-gray-50 rounded-xl p-6">
              <h5 className="font-semibold text-gray-900 mb-4">
                {questionIndex + 1}. {question.question}
              </h5>
              
              <div className="space-y-2">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedAnswers[questionIndex] === optionIndex
                        ? showResults
                          ? optionIndex === question.correct
                            ? 'bg-green-100 border-2 border-green-300'
                            : 'bg-red-100 border-2 border-red-300'
                          : 'bg-blue-100 border-2 border-blue-300'
                        : showResults && optionIndex === question.correct
                          ? 'bg-green-100 border-2 border-green-300'
                          : 'hover:bg-gray-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      checked={selectedAnswers[questionIndex] === optionIndex}
                      onChange={() => handleAnswerSelect(questionIndex, optionIndex)}
                      disabled={showResults}
                      className="text-blue-600"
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
            </div>
          ))}
        </div>

        {/* Results */}
        {showResults && (
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
            <div className="text-center">
              <h4 className="text-2xl font-bold text-gray-900 mb-2">
                Your Score: {getScore()}/{current.questions.length}
              </h4>
              <p className="text-gray-700">
                {getScore() === current.questions.length
                  ? 'Perfect! You understood the text completely.'
                  : getScore() >= current.questions.length * 0.7
                    ? 'Great job! You understood most of the content.'
                    : 'Good effort! Try reading more carefully next time.'}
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
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              Check Answers
            </button>
          ) : (
            <div className="flex space-x-4">
              <button
                onClick={resetQuiz}
                className="px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={nextText}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Next Text
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Progress</span>
          <span className="text-sm text-gray-600">{Math.round(((currentText + 1) / currentTexts.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentText + 1) / currentTexts.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ReadingComprehension;