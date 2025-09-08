import React, { useState } from 'react';
import { Language, Activity } from '../App';
import { ArrowLeft, Send, Bot, User, Volume2 } from 'lucide-react';

interface ConversationPracticeProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ConversationPractice: React.FC<ConversationPracticeProps> = ({ language, onActivityChange }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [currentScenario, setCurrentScenario] = useState(0);

  const scenarios = {
    en: [
      {
        title: 'At a Coffee Shop',
        description: 'Practice ordering coffee and casual conversation',
        initialMessage: "Hi! Welcome to our coffee shop. What can I get for you today?"
      },
      {
        title: 'Job Interview',
        description: 'Practice professional conversation skills',
        initialMessage: "Hello! Thank you for coming in today. Please tell me about yourself."
      },
      {
        title: 'Making Friends',
        description: 'Practice casual social conversations',
        initialMessage: "Hi there! I haven't seen you around here before. Are you new to the area?"
      }
    ],
    it: [
      {
        title: 'Al Bar',
        description: 'Pratica ordinare il caffè e conversazione informale',
        initialMessage: "Ciao! Benvenuto nel nostro bar. Cosa posso portarle oggi?"
      },
      {
        title: 'Colloquio di Lavoro',
        description: 'Pratica le competenze di conversazione professionale',
        initialMessage: "Salve! Grazie per essere venuto oggi. Mi parli di lei."
      },
      {
        title: 'Fare Amicizia',
        description: 'Pratica conversazioni sociali informali',
        initialMessage: "Ciao! Non ti ho mai visto da queste parti. Sei nuovo della zona?"
      }
    ],
    fr: [
      {
        title: 'Au Café',
        description: 'Pratiquez commander du café et la conversation décontractée',
        initialMessage: "Bonjour ! Bienvenue dans notre café. Que puis-je vous servir aujourd'hui ?"
      },
      {
        title: 'Entretien d\'Embauche',
        description: 'Pratiquez les compétences de conversation professionnelle',
        initialMessage: "Bonjour ! Merci d'être venu aujourd'hui. Parlez-moi de vous."
      },
      {
        title: 'Se Faire des Amis',
        description: 'Pratiquez les conversations sociales décontractées',
        initialMessage: "Salut ! Je ne vous ai jamais vu dans le coin. Êtes-vous nouveau dans la région ?"
      }
    ],
    de: [
      {
        title: 'Im Café',
        description: 'Üben Sie das Bestellen von Kaffee und lockere Unterhaltung',
        initialMessage: "Hallo! Willkommen in unserem Café. Was darf ich Ihnen heute bringen?"
      },
      {
        title: 'Vorstellungsgespräch',
        description: 'Üben Sie professionelle Gesprächsfertigkeiten',
        initialMessage: "Hallo! Danke, dass Sie heute gekommen sind. Erzählen Sie mir von sich."
      },
      {
        title: 'Freunde Finden',
        description: 'Üben Sie lockere soziale Gespräche',
        initialMessage: "Hallo! Ich habe Sie hier noch nie gesehen. Sind Sie neu in der Gegend?"
      }
    ]
  };

  const currentScenarios = scenarios[language];
  const current = currentScenarios[currentScenario];

  React.useEffect(() => {
    // Initialize with bot's first message
    if (messages.length === 0) {
      setMessages([
        {
          id: 1,
          text: current.initialMessage,
          isUser: false,
          timestamp: new Date()
        }
      ]);
    }
  }, [current.initialMessage, messages.length]);

  const generateResponse = (userMessage: string): string => {
    // Simple response generation based on keywords
    const responses = {
      en: {
        greeting: ["Hello! How are you today?", "Hi there! Nice to meet you!", "Hey! What brings you here?"],
        coffee: ["Great choice! Would you like that hot or iced?", "Excellent! What size would you prefer?", "Perfect! Anything else with that?"],
        job: ["That sounds interesting! Tell me more about your experience.", "Great! What are your strengths?", "Wonderful! Why do you want this position?"],
        default: ["That's interesting! Tell me more.", "I see! What do you think about that?", "Really? How do you feel about it?"]
      },
      it: {
        greeting: ["Ciao! Come stai oggi?", "Salve! Piacere di conoscerla!", "Ehi! Cosa la porta qui?"],
        coffee: ["Ottima scelta! Lo vuole caldo o freddo?", "Eccellente! Che dimensione preferisce?", "Perfetto! Qualcos'altro con quello?"],
        job: ["Sembra interessante! Mi dica di più della sua esperienza.", "Bene! Quali sono i suoi punti di forza?", "Meraviglioso! Perché vuole questa posizione?"],
        default: ["Interessante! Mi dica di più.", "Capisco! Cosa ne pensa?", "Davvero? Come si sente al riguardo?"]
      },
      fr: {
        greeting: ["Bonjour ! Comment allez-vous aujourd'hui ?", "Salut ! Ravi de vous rencontrer !", "Salut ! Qu'est-ce qui vous amène ici ?"],
        coffee: ["Excellent choix ! Le voulez-vous chaud ou glacé ?", "Parfait ! Quelle taille préférez-vous ?", "Parfait ! Autre chose avec ça ?"],
        job: ["C'est intéressant ! Parlez-moi davantage de votre expérience.", "Bien ! Quels sont vos points forts ?", "Merveilleux ! Pourquoi voulez-vous ce poste ?"],
        default: ["C'est intéressant ! Dites-moi en plus.", "Je vois ! Qu'en pensez-vous ?", "Vraiment ? Comment vous sentez-vous à ce sujet ?"]
      },
      de: {
        greeting: ["Hallo! Wie geht es Ihnen heute?", "Hi! Schön Sie kennenzulernen!", "Hallo! Was führt Sie hierher?"],
        coffee: ["Gute Wahl! Möchten Sie das heiß oder kalt?", "Ausgezeichnet! Welche Größe hätten Sie gern?", "Perfect! Noch etwas dazu?"],
        job: ["Das klingt interessant! Erzählen Sie mir mehr über Ihre Erfahrung.", "Gut! Was sind Ihre Stärken?", "Wunderbar! Warum möchten Sie diese Position?"],
        default: ["Das ist interessant! Erzählen Sie mir mehr.", "Ich verstehe! Was denken Sie darüber?", "Wirklich? Wie fühlen Sie sich dabei?"]
      }
    };

    const langResponses = responses[language];
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('ciao') || lowerMessage.includes('bonjour') || lowerMessage.includes('hallo')) {
      return langResponses.greeting[Math.floor(Math.random() * langResponses.greeting.length)];
    } else if (lowerMessage.includes('coffee') || lowerMessage.includes('caffè') || lowerMessage.includes('café') || lowerMessage.includes('kaffee')) {
      return langResponses.coffee[Math.floor(Math.random() * langResponses.coffee.length)];
    } else if (lowerMessage.includes('job') || lowerMessage.includes('work') || lowerMessage.includes('lavoro') || lowerMessage.includes('travail') || lowerMessage.includes('arbeit')) {
      return langResponses.job[Math.floor(Math.random() * langResponses.job.length)];
    } else {
      return langResponses.default[Math.floor(Math.random() * langResponses.default.length)];
    }
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Generate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: generateResponse(inputText),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setInputText('');
  };

  const playMessage = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      const langCodes = { en: 'en-US', it: 'it-IT', fr: 'fr-FR', de: 'de-DE' };
      utterance.lang = langCodes[language];
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const changeScenario = (index: number) => {
    setCurrentScenario(index);
    setMessages([
      {
        id: 1,
        text: currentScenarios[index].initialMessage,
        isUser: false,
        timestamp: new Date()
      }
    ]);
  };

  const resetConversation = () => {
    setMessages([
      {
        id: 1,
        text: current.initialMessage,
        isUser: false,
        timestamp: new Date()
      }
    ]);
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
        <button
          onClick={resetConversation}
          className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          Reset Chat
        </button>
      </div>

      {/* Scenario Selection */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Choose a Scenario</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {currentScenarios.map((scenario, index) => (
            <button
              key={index}
              onClick={() => changeScenario(index)}
              className={`p-4 rounded-lg text-left transition-colors ${
                currentScenario === index
                  ? 'bg-orange-100 border-2 border-orange-300'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <h4 className="font-semibold text-gray-900">{scenario.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{scenario.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6">
          <h2 className="text-2xl font-bold mb-2">Conversation Practice</h2>
          <p className="opacity-90">{current.title} - {current.description}</p>
        </div>

        {/* Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.isUser ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.isUser ? 'bg-blue-500' : 'bg-orange-500'
              }`}>
                {message.isUser ? (
                  <User className="h-5 w-5 text-white" />
                ) : (
                  <Bot className="h-5 w-5 text-white" />
                )}
              </div>
              
              <div className={`flex-1 max-w-xs ${message.isUser ? 'text-right' : ''}`}>
                <div className={`inline-block p-3 rounded-lg ${
                  message.isUser
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  {message.text}
                </div>
                
                {!message.isUser && (
                  <button
                    onClick={() => playMessage(message.text)}
                    className="ml-2 p-1 text-gray-400 hover:text-gray-600"
                    title="Play audio"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message..."
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <button
              onClick={sendMessage}
              disabled={!inputText.trim()}
              className={`px-6 py-3 rounded-lg transition-colors ${
                inputText.trim()
                  ? 'bg-orange-600 text-white hover:bg-orange-700'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-3">💡 Conversation Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>• Ask follow-up questions to keep the conversation going</div>
          <div>• Use the voice feature to practice pronunciation</div>
          <div>• Don't worry about making mistakes - practice makes perfect!</div>
          <div>• Try to use new vocabulary words you've learned</div>
        </div>
      </div>
    </div>
  );
};

export default ConversationPractice;