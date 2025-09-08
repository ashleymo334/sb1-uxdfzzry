import React from 'react';
import { Language } from '../App';
import { Globe, ChevronRight } from 'lucide-react';

interface LanguageSelectorProps {
  onLanguageSelect: (language: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onLanguageSelect }) => {
  const languages = [
    {
      code: 'en' as Language,
      name: 'English',
      flag: '🇺🇸',
      description: 'Learn English with interactive exercises',
      color: 'from-blue-500 to-blue-600'
    },
    {
      code: 'it' as Language,
      name: 'Italiano',
      flag: '🇮🇹',
      description: 'Impara l\'italiano con attività coinvolgenti',
      color: 'from-green-500 to-green-600'
    },
    {
      code: 'fr' as Language,
      name: 'Français',
      flag: '🇫🇷',
      description: 'Apprenez le français avec des exercises interactifs',
      color: 'from-red-500 to-red-600'
    },
    {
      code: 'de' as Language,
      name: 'Deutsch',
      flag: '🇩🇪',
      description: 'Lernen Sie Deutsch mit interaktiven Übungen',
      color: 'from-yellow-500 to-yellow-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white rounded-full shadow-lg">
              <Globe className="h-12 w-12 text-indigo-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Bienvenido a TalkBridge
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tu puerta de entrada para dominar múltiples idiomas a través del aprendizaje interactivo, 
            práctica de voz y actividades atractivas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => onLanguageSelect(language.code)}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${language.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl">{language.flag}</span>
                    <div className="text-left">
                      <h3 className="text-2xl font-bold text-gray-900">
                        {language.name}
                      </h3>
                      <p className="text-gray-600">
                        {language.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-gray-600 transform group-hover:translate-x-1 transition-all duration-300" />
                </div>

                <div className="flex justify-between items-center text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <span>Interactive lessons</span>
                  <span>Voice practice</span>
                  <span>Games & quizzes</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500">
            Elige tu idioma para comenzar tu viaje de aprendizaje
          </p>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;