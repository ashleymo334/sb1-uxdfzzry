import React from 'react';
import { Language, Activity } from '../App';
import { 
  Mic, PenTool, BookOpen, MessageSquare, Headphones, 
  Brain, Gamepad2, Target, TrendingUp, Award 
} from 'lucide-react';

interface DashboardProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ language, onActivityChange }) => {
  const activities = [
    {
      id: 'pronunciation' as Activity,
      title: 'Pronunciation Practice',
      description: 'Perfect your accent with AI-powered voice recognition',
      icon: Mic,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      image: '🎤'
    },
    {
      id: 'writing' as Activity,
      title: 'Writing Practice',
      description: 'Improve your writing skills with guided exercises',
      icon: PenTool,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      image: '✍️'
    },
    {
      id: 'reading' as Activity,
      title: 'Reading Comprehension',
      description: 'Enhance understanding through interactive texts',
      icon: BookOpen,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      image: '📖'
    },
    {
      id: 'conversation' as Activity,
      title: 'Conversation Practice',
      description: 'Practice real-world conversations with AI chatbot',
      icon: MessageSquare,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
      image: '💬'
    },
    {
      id: 'listening' as Activity,
      title: 'Listening Practice',
      description: 'Train your ear with audio exercises and dialogues',
      icon: Headphones,
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-50',
      textColor: 'text-pink-700',
      image: '🎧'
    },
    {
      id: 'grammar' as Activity,
      title: 'Grammar Exercises',
      description: 'Master grammar rules with interactive exercises',
      icon: Brain,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-700',
      image: '📝'
    },
    {
      id: 'vocabulary' as Activity,
      title: 'Vocabulary Builder',
      description: 'Expand your word bank with smart flashcards',
      icon: Target,
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
      textColor: 'text-teal-700',
      image: '🎯'
    },
    {
      id: 'games' as Activity,
      title: 'Interactive Games',
      description: 'Learn while having fun with language games',
      icon: Gamepad2,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-700',
      image: '🎮'
    }
  ];

  const languageNames = {
    en: 'English',
    it: 'Italian',
    fr: 'French',
    de: 'German'
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to {languageNames[language]} Learning
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Choose from our comprehensive learning activities designed to improve all aspects of your {languageNames[language]} skills.
          </p>
          <div className="flex justify-center space-x-8 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Track Progress</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Earn Achievements</span>
            </div>
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Set Goals</span>
            </div>
          </div>
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <button
              key={activity.id}
              onClick={() => onActivityChange(activity.id)}
              className={`group relative ${activity.bgColor} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100 h-48 flex flex-col justify-between`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${activity.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
              
              <div className="relative z-10 text-center flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-4xl mb-3">{activity.image}</div>
                  <h3 className={`text-lg font-bold ${activity.textColor} mb-2`}>
                    {activity.title}
                  </h3>
                </div>
                
                <p className="text-sm text-gray-600 leading-relaxed">
                  {activity.description}
                </p>
                
                <div className="mt-4 flex justify-center">
                  <Icon className={`h-6 w-6 ${activity.textColor} group-hover:scale-110 transition-transform duration-300`} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Your Learning Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">0</div>
            <div className="text-sm text-gray-600">Lessons Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">0</div>
            <div className="text-sm text-gray-600">Words Learned</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">0</div>
            <div className="text-sm text-gray-600">Speaking Practice</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">0</div>
            <div className="text-sm text-gray-600">Games Played</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;