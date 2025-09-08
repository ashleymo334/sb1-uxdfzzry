import React, { useState, useRef } from 'react';
import { Language, Activity } from '../App';
import { Mic, MicOff, Volume2, RotateCcw, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';

interface PronunciationPracticeProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

const PronunciationPractice: React.FC<PronunciationPracticeProps> = ({ language, onActivityChange }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  const words = {
    en: [
      { word: 'Hello', pronunciation: '/həˈloʊ/', meaning: 'A greeting' },
      { word: 'Beautiful', pronunciation: '/ˈbjuːtɪfʊl/', meaning: 'Pleasing to look at' },
      { word: 'Responsibility', pronunciation: '/rɪˌspɒnsəˈbɪlɪti/', meaning: 'A duty or obligation' },
      { word: 'Pronunciation', pronunciation: '/prəˌnʌnsiˈeɪʃən/', meaning: 'How words are spoken' },
    ],
    it: [
      { word: 'Ciao', pronunciation: '/ˈtʃaʊ/', meaning: 'Hello/Goodbye' },
      { word: 'Bellissimo', pronunciation: '/belˈlissimo/', meaning: 'Very beautiful' },
      { word: 'Responsabilità', pronunciation: '/responsabiliˈta/', meaning: 'Responsibility' },
      { word: 'Pronuncia', pronunciation: '/proˈnuntʃa/', meaning: 'Pronunciation' },
    ],
    fr: [
      { word: 'Bonjour', pronunciation: '/bonˈʒuʁ/', meaning: 'Good morning' },
      { word: 'Magnifique', pronunciation: '/maɲiˈfik/', meaning: 'Magnificent' },
      { word: 'Responsabilité', pronunciation: '/ʁɛspɔ̃sabilite/', meaning: 'Responsibility' },
      { word: 'Prononciation', pronunciation: '/pʁɔnɔ̃sjasjɔ̃/', meaning: 'Pronunciation' },
    ],
    de: [
      { word: 'Hallo', pronunciation: '/ˈhalo/', meaning: 'Hello' },
      { word: 'Wunderschön', pronunciation: '/ˈvʊndɐʃøːn/', meaning: 'Beautiful' },
      { word: 'Verantwortung', pronunciation: '/fɛɐ̯ˈʔantvɔʁtʊŋ/', meaning: 'Responsibility' },
      { word: 'Aussprache', pronunciation: '/ˈaʊsʃpʁaxə/', meaning: 'Pronunciation' },
    ],
  };

  const currentWords = words[language];
  const current = currentWords[currentWord];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      mediaRecorder.current.onstop = () => {
        // Simulate pronunciation analysis
        setTimeout(() => {
          setFeedback(Math.random() > 0.3 ? 'correct' : 'incorrect');
        }, 1000);
      };

      mediaRecorder.current.start();
      setIsRecording(true);
      setFeedback(null);
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      setIsRecording(false);
      
      // Stop all tracks
      mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const playAudio = () => {
    setIsPlaying(true);
    // Simulate audio playback
    setTimeout(() => setIsPlaying(false), 1500);
    
    // Use Web Speech API for text-to-speech
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(current.word);
      
      // Set language based on current language
      const langCodes = { en: 'en-US', it: 'it-IT', fr: 'fr-FR', de: 'de-DE' };
      utterance.lang = langCodes[language];
      utterance.rate = 0.8;
      
      speechSynthesis.speak(utterance);
    }
  };

  const nextWord = () => {
    setCurrentWord((prev) => (prev + 1) % currentWords.length);
    setFeedback(null);
  };

  const resetPractice = () => {
    setCurrentWord(0);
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
          Word {currentWord + 1} of {currentWords.length}
        </div>
      </div>

      {/* Main Practice Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Pronunciation Practice</h2>
          <p className="text-gray-600">Listen, practice, and perfect your pronunciation</p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Word Display */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8 text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">{current.word}</div>
            <div className="text-xl text-gray-600 mb-2">{current.pronunciation}</div>
            <div className="text-gray-500 italic">{current.meaning}</div>
          </div>

          {/* Audio Controls */}
          <div className="flex justify-center space-x-4 mb-8">
            <button
              onClick={playAudio}
              disabled={isPlaying}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                isPlaying 
                  ? 'bg-gray-100 text-gray-400' 
                  : 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg hover:shadow-xl'
              }`}
            >
              <Volume2 className="h-5 w-5" />
              <span>{isPlaying ? 'Playing...' : 'Listen'}</span>
            </button>
          </div>

          {/* Recording Controls */}
          <div className="text-center mb-8">
            <div className="mb-4">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`relative p-6 rounded-full transition-all duration-300 ${
                  isRecording 
                    ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-200 animate-pulse' 
                    : 'bg-green-500 hover:bg-green-600 shadow-lg shadow-green-200'
                } text-white`}
              >
                {isRecording ? (
                  <MicOff className="h-8 w-8" />
                ) : (
                  <Mic className="h-8 w-8" />
                )}
              </button>
            </div>
            <p className="text-gray-600">
              {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
            </p>
          </div>

          {/* Feedback */}
          {feedback && (
            <div className={`text-center p-4 rounded-xl mb-6 ${
              feedback === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            }`}>
              <div className="flex items-center justify-center space-x-2">
                {feedback === 'correct' ? (
                  <CheckCircle className="h-6 w-6 text-green-600" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-600" />
                )}
                <span className={`font-medium ${
                  feedback === 'correct' ? 'text-green-800' : 'text-red-800'
                }`}>
                  {feedback === 'correct' ? 'Great pronunciation!' : 'Try again - focus on the sounds'}
                </span>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={resetPractice}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <RotateCcw className="h-5 w-5" />
              <span>Restart</span>
            </button>
            <button
              onClick={nextWord}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Next Word
            </button>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Progress</span>
          <span className="text-sm text-gray-600">{Math.round(((currentWord + 1) / currentWords.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentWord + 1) / currentWords.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default PronunciationPractice;