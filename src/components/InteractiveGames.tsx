import React, { useState } from 'react';
import { Language, Activity } from '../App';
import { ArrowLeft, Shuffle, CheckCircle, XCircle, Trophy, RotateCcw } from 'lucide-react';

interface InteractiveGamesProps {
  language: Language;
  onActivityChange: (activity: Activity) => void;
}

const InteractiveGames: React.FC<InteractiveGamesProps> = ({ language, onActivityChange }) => {
  const [currentGame, setCurrentGame] = useState<'matching' | 'fillblank' | 'wordscramble'>('matching');
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);

  // Matching Game State
  const [selectedWords, setSelectedWords] = useState<{word?: number, translation?: number}>({});
  const [matchedPairs, setMatchedPairs] = useState<Set<number>>(new Set());

  // Fill in the Blanks State
  const [fillBlankAnswers, setFillBlankAnswers] = useState<{[key: number]: string}>({});
  const [fillBlankResults, setFillBlankResults] = useState<{[key: number]: boolean}>({});

  // Word Scramble State
  const [scrambledWord, setScrambledWord] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [scrambleAnswer, setScrambleAnswer] = useState('');
  const [scrambleResult, setScrambleResult] = useState<'correct' | 'incorrect' | null>(null);

  const gameData = {
    en: {
      matching: [
        { id: 1, word: 'Beautiful', translation: 'Attractive, pleasing' },
        { id: 2, word: 'Courage', translation: 'Bravery, valor' },
        { id: 3, word: 'Wisdom', translation: 'Knowledge, insight' },
        { id: 4, word: 'Adventure', translation: 'Exciting experience' },
        { id: 5, word: 'Harmony', translation: 'Peace, balance' },
        { id: 6, word: 'Innovation', translation: 'New idea, invention' }
      ],
      fillBlank: [
        {
          sentence: "I _____ to the store yesterday.",
          options: ["go", "went", "going", "gone"],
          correct: 1
        },
        {
          sentence: "She _____ reading books in her free time.",
          options: ["enjoy", "enjoys", "enjoying", "enjoyed"],
          correct: 1
        },
        {
          sentence: "They _____ playing soccer right now.",
          options: ["is", "am", "are", "be"],
          correct: 2
        }
      ],
      wordScramble: [
        { word: 'BEAUTIFUL', scrambled: 'LUFIAUTEB' },
        { word: 'COMPUTER', scrambled: 'TUPMOCRE' },
        { word: 'ELEPHANT', scrambled: 'PEHLETNA' },
        { word: 'MOUNTAIN', scrambled: 'TAINMOUN' }
      ]
    },
    it: {
      matching: [
        { id: 1, word: 'Bellezza', translation: 'Beauty, attractiveness' },
        { id: 2, word: 'Coraggio', translation: 'Courage, bravery' },
        { id: 3, word: 'Saggezza', translation: 'Wisdom, knowledge' },
        { id: 4, word: 'Avventura', translation: 'Adventure, journey' },
        { id: 5, word: 'Armonia', translation: 'Harmony, balance' },
        { id: 6, word: 'Creatività', translation: 'Creativity, innovation' }
      ],
      fillBlank: [
        {
          sentence: "Ieri _____ al negozio.",
          options: ["vado", "sono andato", "andrò", "andando"],
          correct: 1
        },
        {
          sentence: "Lei _____ leggere libri nel tempo libero.",
          options: ["ama", "amare", "amando", "amato"],
          correct: 0
        }
      ],
      wordScramble: [
        { word: 'BELLEZZA', scrambled: 'ZALEBLEZ' },
        { word: 'FAMIGLIA', scrambled: 'GLIAFAMI' },
        { word: 'ITALIANO', scrambled: 'NOITALAI' }
      ]
    },
    fr: {
      matching: [
        { id: 1, word: 'Beauté', translation: 'Beauty, attractiveness' },
        { id: 2, word: 'Courage', translation: 'Courage, bravery' },
        { id: 3, word: 'Sagesse', translation: 'Wisdom, knowledge' },
        { id: 4, word: 'Aventure', translation: 'Adventure, journey' },
        { id: 5, word: 'Harmonie', translation: 'Harmony, balance' },
        { id: 6, word: 'Créativité', translation: 'Creativity, innovation' }
      ],
      fillBlank: [
        {
          sentence: "Hier, je _____ au magasin.",
          options: ["vais", "suis allé", "irai", "allant"],
          correct: 1
        },
        {
          sentence: "Elle _____ lire des livres dans son temps libre.",
          options: ["aime", "aimer", "aimant", "aimé"],
          correct: 0
        }
      ],
      wordScramble: [
        { word: 'BEAUTÉ', scrambled: 'TÉBAEU' },
        { word: 'FRANÇAIS', scrambled: 'SIAÇNARF' },
        { word: 'FAMILLE', scrambled: 'MILLEFA' }
      ]
    },
    de: {
      matching: [
        { id: 1, word: 'Schönheit', translation: 'Beauty, attractiveness' },
        { id: 2, word: 'Mut', translation: 'Courage, bravery' },
        { id: 3, word: 'Weisheit', translation: 'Wisdom, knowledge' },
        { id: 4, word: 'Abenteuer', translation: 'Adventure, journey' },
        { id: 5, word: 'Harmonie', translation: 'Harmony, balance' },
        { id: 6, word: 'Kreativität', translation: 'Creativity, innovation' }
      ],
      fillBlank: [
        {
          sentence: "Gestern _____ ich zum Geschäft.",
          options: ["gehe", "bin gegangen", "werde gehen", "gehend"],
          correct: 1
        },
        {
          sentence: "Sie _____ Bücher in ihrer Freizeit lesen.",
          options: ["liebe", "liebt", "liebend", "geliebt"],
          correct: 1
        }
      ],
      wordScramble: [
        { word: 'SCHÖNHEIT', scrambled: 'TIENHÖSCH' },
        { word: 'DEUTSCH', scrambled: 'HCSTUED' },
        { word: 'FAMILIE', scrambled: 'EILIMAF' }
      ]
    }
  };

  const currentData = gameData[language];

  // Initialize word scramble
  React.useEffect(() => {
    if (currentGame === 'wordscramble' && currentData.wordScramble) {
      setScrambledWord(currentData.wordScramble[currentWordIndex].scrambled);
    }
  }, [currentGame, currentWordIndex, currentData.wordScramble]);

  // Matching Game Functions
  const selectMatchingItem = (type: 'word' | 'translation', id: number) => {
    const newSelected = { ...selectedWords };
    newSelected[type] = id;
    
    if (newSelected.word && newSelected.translation) {
      const wordItem = currentData.matching.find(item => item.id === newSelected.word);
      const translationItem = currentData.matching.find(item => item.id === newSelected.translation);
      
      if (wordItem && translationItem && wordItem.id === translationItem.id) {
        setMatchedPairs(prev => new Set(prev).add(wordItem.id));
        setScore(prev => prev + 10);
        
        if (matchedPairs.size + 1 === currentData.matching.length) {
          setGameCompleted(true);
        }
      }
      
      setSelectedWords({});
    } else {
      setSelectedWords(newSelected);
    }
  };

  // Fill in the Blanks Functions
  const handleFillBlankAnswer = (questionIndex: number, optionIndex: number) => {
    setFillBlankAnswers(prev => ({
      ...prev,
      [questionIndex]: optionIndex.toString()
    }));
  };

  const checkFillBlankAnswers = () => {
    const results: {[key: number]: boolean} = {};
    let correctCount = 0;
    
    currentData.fillBlank.forEach((question, index) => {
      const isCorrect = parseInt(fillBlankAnswers[index]) === question.correct;
      results[index] = isCorrect;
      if (isCorrect) correctCount++;
    });
    
    setFillBlankResults(results);
    setScore(correctCount * 10);
    setGameCompleted(true);
  };

  // Word Scramble Functions
  const checkScrambleAnswer = () => {
    const correctWord = currentData.wordScramble[currentWordIndex].word;
    const isCorrect = scrambleAnswer.toUpperCase() === correctWord;
    
    setScrambleResult(isCorrect ? 'correct' : 'incorrect');
    
    if (isCorrect) {
      setScore(prev => prev + 15);
    }
  };

  const nextScrambleWord = () => {
    if (currentWordIndex < currentData.wordScramble.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
      setScrambleAnswer('');
      setScrambleResult(null);
    } else {
      setGameCompleted(true);
    }
  };

  const resetGame = () => {
    setScore(0);
    setGameCompleted(false);
    setSelectedWords({});
    setMatchedPairs(new Set());
    setFillBlankAnswers({});
    setFillBlankResults({});
    setCurrentWordIndex(0);
    setScrambleAnswer('');
    setScrambleResult(null);
  };

  const shuffleArray = (array: any[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const gameComponents = {
    matching: (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Word Matching</h3>
          <p className="text-gray-600">Match words with their meanings</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Words</h4>
            <div className="space-y-3">
              {shuffleArray(currentData.matching).map((item) => (
                <button
                  key={`word-${item.id}`}
                  onClick={() => selectMatchingItem('word', item.id)}
                  disabled={matchedPairs.has(item.id)}
                  className={`w-full p-4 rounded-lg text-left transition-colors ${
                    matchedPairs.has(item.id)
                      ? 'bg-green-100 text-green-800 cursor-not-allowed'
                      : selectedWords.word === item.id
                        ? 'bg-blue-100 border-2 border-blue-300'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  {item.word}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Translations</h4>
            <div className="space-y-3">
              {shuffleArray(currentData.matching).map((item) => (
                <button
                  key={`translation-${item.id}`}
                  onClick={() => selectMatchingItem('translation', item.id)}
                  disabled={matchedPairs.has(item.id)}
                  className={`w-full p-4 rounded-lg text-left transition-colors ${
                    matchedPairs.has(item.id)
                      ? 'bg-green-100 text-green-800 cursor-not-allowed'
                      : selectedWords.translation === item.id
                        ? 'bg-blue-100 border-2 border-blue-300'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  {item.translation}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),

    fillblank: (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Fill in the Blanks</h3>
          <p className="text-gray-600">Complete the sentences with the correct words</p>
        </div>

        <div className="space-y-6">
          {currentData.fillBlank.map((question, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                {index + 1}. {question.sentence}
              </h4>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center space-x-2 p-3 rounded-lg cursor-pointer transition-colors ${
                      fillBlankAnswers[index] === optionIndex.toString()
                        ? Object.keys(fillBlankResults).length > 0
                          ? fillBlankResults[index]
                            ? 'bg-green-100 border-2 border-green-300'
                            : 'bg-red-100 border-2 border-red-300'
                          : 'bg-blue-100 border-2 border-blue-300'
                        : Object.keys(fillBlankResults).length > 0 && optionIndex === question.correct
                          ? 'bg-green-100 border-2 border-green-300'
                          : 'hover:bg-gray-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      checked={fillBlankAnswers[index] === optionIndex.toString()}
                      onChange={() => handleFillBlankAnswer(index, optionIndex)}
                      disabled={Object.keys(fillBlankResults).length > 0}
                      className="text-blue-600"
                    />
                    <span>{option}</span>
                    {Object.keys(fillBlankResults).length > 0 && (
                      <>
                        {optionIndex === question.correct && (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        )}
                        {fillBlankAnswers[index] === optionIndex.toString() && optionIndex !== question.correct && (
                          <XCircle className="h-5 w-5 text-red-600" />
                        )}
                      </>
                    )}
                  </label>
                ))}
              </div>
            </div>
          ))}

          {Object.keys(fillBlankResults).length === 0 ? (
            <div className="text-center">
              <button
                onClick={checkFillBlankAnswers}
                disabled={Object.keys(fillBlankAnswers).length !== currentData.fillBlank.length}
                className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                  Object.keys(fillBlankAnswers).length !== currentData.fillBlank.length
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                Check Answers
              </button>
            </div>
          ) : (
            <div className="text-center bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6">
              <h4 className="text-2xl font-bold text-gray-900 mb-2">
                Score: {score}/{currentData.fillBlank.length * 10}
              </h4>
              <p className="text-gray-700">
                {score === currentData.fillBlank.length * 10
                  ? 'Perfect! You got all answers correct!'
                  : `Good effort! You got ${score/10} out of ${currentData.fillBlank.length} correct.`}
              </p>
            </div>
          )}
        </div>
      </div>
    ),

    wordscramble: (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Word Scramble</h3>
          <p className="text-gray-600">Unscramble the letters to form the correct word</p>
        </div>

        {!gameCompleted ? (
          <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className="text-sm text-gray-600 mb-2">
                Word {currentWordIndex + 1} of {currentData.wordScramble.length}
              </div>
              <div className="text-4xl font-bold text-red-600 mb-6 tracking-wide">
                {scrambledWord}
              </div>
              <input
                type="text"
                value={scrambleAnswer}
                onChange={(e) => setScrambleAnswer(e.target.value)}
                placeholder="Type the unscrambled word..."
                disabled={scrambleResult !== null}
                className="w-full max-w-md p-4 border border-gray-300 rounded-xl text-center text-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
              />
            </div>

            {scrambleResult === null ? (
              <div className="text-center">
                <button
                  onClick={checkScrambleAnswer}
                  disabled={!scrambleAnswer.trim()}
                  className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                    !scrambleAnswer.trim()
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  }`}
                >
                  Check Answer
                </button>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className={`p-4 rounded-xl ${
                  scrambleResult === 'correct' 
                    ? 'bg-green-50 border border-green-200' 
                    : 'bg-red-50 border border-red-200'
                }`}>
                  <div className="flex items-center justify-center space-x-2">
                    {scrambleResult === 'correct' ? (
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    ) : (
                      <XCircle className="h-6 w-6 text-red-600" />
                    )}
                    <span className={`font-medium ${
                      scrambleResult === 'correct' ? 'text-green-800' : 'text-red-800'
                    }`}>
                      {scrambleResult === 'correct' 
                        ? 'Correct!' 
                        : `Incorrect. The answer is: ${currentData.wordScramble[currentWordIndex].word}`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={nextScrambleWord}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  {currentWordIndex < currentData.wordScramble.length - 1 ? 'Next Word' : 'Finish Game'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-8">
            <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h4 className="text-3xl font-bold text-gray-900 mb-2">Game Complete!</h4>
            <p className="text-xl text-gray-700 mb-4">Final Score: {score}</p>
            <p className="text-gray-600">Great job unscrambling all the words!</p>
          </div>
        )}
      </div>
    )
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
          <div className="flex items-center space-x-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
            <Trophy className="h-4 w-4" />
            <span className="font-medium">Score: {score}</span>
          </div>
        </div>
      </div>

      {/* Game Selection */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Choose a Game</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: 'matching', title: 'Word Matching', description: 'Match words with meanings', emoji: '🔄' },
            { id: 'fillblank', title: 'Fill in the Blanks', description: 'Complete sentences', emoji: '📝' },
            { id: 'wordscramble', title: 'Word Scramble', description: 'Unscramble letters', emoji: '🔀' }
          ].map((game) => (
            <button
              key={game.id}
              onClick={() => {
                setCurrentGame(game.id as any);
                resetGame();
              }}
              className={`p-4 rounded-lg text-left transition-colors ${
                currentGame === game.id
                  ? 'bg-red-100 border-2 border-red-300'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="text-2xl mb-2">{game.emoji}</div>
              <h4 className="font-semibold text-gray-900">{game.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{game.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Game Content */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        {gameComponents[currentGame]}

        {/* Game Completed */}
        {gameCompleted && currentGame !== 'wordscramble' && (
          <div className="mt-8 text-center bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-8">
            <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h4 className="text-3xl font-bold text-gray-900 mb-2">Congratulations!</h4>
            <p className="text-xl text-gray-700 mb-4">Final Score: {score}</p>
            <p className="text-gray-600">You've completed the {currentGame.replace(/([A-Z])/g, ' $1').toLowerCase()} game!</p>
          </div>
        )}

        {/* Reset Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={resetGame}
            className="flex items-center space-x-2 px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RotateCcw className="h-5 w-5" />
            <span>Reset Game</span>
          </button>
        </div>
      </div>

      {/* Game Tips */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-3">🎮 Game Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>• Try different games to practice various skills</div>
          <div>• Take your time to think before answering</div>
          <div>• Use games as a fun break from regular studying</div>
          <div>• Challenge yourself to beat your previous scores</div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveGames;