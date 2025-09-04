
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Heart, Timer, RotateCcw, Trophy, Smile, Frown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EmotionSwitchGame({ exercise }) {
  const [currentSentence, setCurrentSentence] = useState('');
  const [currentEmotionOrder, setCurrentEmotionOrder] = useState([]);
  const [currentEmotionIndex, setCurrentEmotionIndex] = useState(0);
  const [completedSentences, setCompletedSentences] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const [timeLeft, setTimeLeft] = useState(8); // Initial state set to 8
  const timerRef = useRef(null);

  const emotions = [
    { name: 'HAPPY', description: 'Bright, cheerful, uplifting', color: 'bg-yellow-400', textColor: 'text-yellow-600', borderColor: 'border-yellow-500', icon: '😊' },
    { name: 'SAD', description: 'Melancholy, sorrowful, heavy', color: 'bg-blue-400', textColor: 'text-blue-600', borderColor: 'border-blue-500', icon: '😢' },
    { name: 'ANGRY', description: 'Fierce, intense, powerful', color: 'bg-red-400', textColor: 'text-red-600', borderColor: 'border-red-500', icon: '😠' },
    { name: 'CALM', description: 'Peaceful, serene, steady', color: 'bg-green-400', textColor: 'text-green-600', borderColor: 'border-green-500', icon: '😌' },
    { name: 'EXCITED', description: 'Energetic, enthusiastic, vibrant', color: 'bg-orange-400', textColor: 'text-orange-600', borderColor: 'border-orange-500', icon: '🤩' },
    { name: 'MYSTERIOUS', description: 'Secretive, intriguing, enigmatic', color: 'bg-purple-400', textColor: 'text-purple-600', borderColor: 'border-purple-500', icon: '🤔' },
    { name: 'CONFIDENT', description: 'Strong, assured, powerful', color: 'bg-indigo-400', textColor: 'text-indigo-600', borderColor: 'border-indigo-500', icon: '😎' },
    { name: 'WORRIED', description: 'Anxious, concerned, nervous', color: 'bg-gray-400', textColor: 'text-gray-600', borderColor: 'border-gray-500', icon: '😰' }
  ];

  const gameSentences = exercise.script_sentences || [
    "I never expected to see you here after all these years.",
    "The package arrived exactly when we needed it most.",
    "She knew the decision would change everything forever.",
    "The phone call came in the middle of the night.",
    "After months of searching, we finally found the answer.",
    "The test results will be available tomorrow morning.",
    "Everyone was waiting for the announcement to begin.",
    "The old house held secrets that nobody knew about.",
    "This opportunity might never come again in our lifetime.",
    "The storm passed just as quickly as it had arrived."
  ];

  const generateNewRound = () => {
    const randomSentence = gameSentences[Math.floor(Math.random() * gameSentences.length)];
    const shuffledEmotions = [...emotions].sort(() => Math.random() - 0.5);
    const selectedEmotions = shuffledEmotions.slice(0, 2);
    
    setCurrentSentence(randomSentence);
    setCurrentEmotionOrder(selectedEmotions);
    setCurrentEmotionIndex(0);
    setTimeLeft(8); // Changed from 15 to 8 seconds
  };

  const startGame = () => {
    setIsGameActive(true);
    setCompletedSentences(0);
    generateNewRound();
  };

  const resetGame = () => {
    setIsGameActive(false);
    setCompletedSentences(0);
    setCurrentEmotionIndex(0);
    setShowTransition(false);
    setTimeLeft(8); // Reset time when game is reset
    if(timerRef.current) clearInterval(timerRef.current);
  };

  // Timer logic
  useEffect(() => {
    if (!isGameActive || showTransition) {
      if(timerRef.current) clearInterval(timerRef.current);
      return;
    }

    if(timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [isGameActive, showTransition, currentEmotionIndex]);

  // Handle timer reaching zero
  useEffect(() => {
    if (timeLeft === 0) {
      if (currentEmotionIndex === 0) {
        setCurrentEmotionIndex(1);
        setTimeLeft(8); // Changed from 15 to 8 seconds
      } else {
        setShowTransition(true);
        setCompletedSentences(prev => prev + 1);
        
        setTimeout(() => {
          setShowTransition(false);
          generateNewRound();
        }, 2000);
      }
    }
  }, [timeLeft, currentEmotionIndex]);

  const getCurrentEmotion = () => currentEmotionOrder[currentEmotionIndex];
  const getNextEmotion = () => currentEmotionOrder[currentEmotionIndex + 1];
  const progress = ((8 - timeLeft) / 8) * 100; // Updated denominator from 15 to 8

  if (!isGameActive) {
    return (
      <Card className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 border-2 border-pink-200">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center gap-2">
            <Heart className="w-6 h-6 text-pink-500" />
            Emotion Switch Challenge
          </CardTitle>
          <p className="text-slate-600 mt-2">
            Master emotional transitions with timed switches between different feelings
          </p>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="bg-white/70 rounded-lg p-4">
            <h3 className="font-semibold mb-2">How to Play:</h3>
            <ul className="text-sm space-y-1 text-left">
              <li>• Read each sentence with the given emotion</li>
              <li>• You have 8 seconds per emotion</li> {/* Updated instructional text */}
              <li>• The game automatically switches to the second emotion</li>
              <li>• Try to make the emotional transition clear</li>
            </ul>
          </div>
          <Button 
            onClick={startGame}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-3"
            size="lg"
          >
            <Heart className="w-5 h-5 mr-2" />
            Start Emotion Challenge
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (showTransition) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <Card className="bg-gradient-to-r from-green-100 to-emerald-100 border-green-200">
          <CardContent className="p-8">
            <Trophy className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-800 mb-2">Great Emotional Range!</h2>
            <p className="text-green-700 mb-4">You've completed {completedSentences} sentence{completedSentences !== 1 ? 's' : ''}</p>
            <p className="text-sm text-green-600">Next sentence coming up...</p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  const currentEmotion = getCurrentEmotion();
  const nextEmotion = getNextEmotion();

  return (
    <div className="space-y-6">
      {/* Game Header */}
      <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200">
        <CardContent className="p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-pink-500" />
              <span className="font-semibold">Emotion Switch Challenge</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <span className="text-slate-600">Completed: </span>
                <span className="font-bold text-purple-600">{completedSentences}</span>
              </div>
              <Button onClick={resetGame} variant="outline" size="sm">
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Game Area */}
      <Card className="bg-white border-2 border-pink-200">
        <CardHeader className="text-center">
          <CardTitle className="text-lg text-slate-700">Read this sentence:</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Sentence */}
          <div className="text-center">
            <div className="bg-slate-50 rounded-lg p-6 border-l-4 border-pink-400">
              <p className="text-xl font-medium text-slate-900 leading-relaxed">
                "{currentSentence}"
              </p>
            </div>
          </div>

          {/* Timer */}
          <div className="text-center">
            <div className="text-3xl font-mono font-bold text-slate-700 mb-2">
              {timeLeft}s
            </div>
            <Progress value={progress} className="h-3 mb-2" />
            <p className="text-sm text-slate-600">
              Reading {currentEmotionIndex + 1} of 2 emotions
            </p>
          </div>

          {/* Current Emotion Display */}
          <div className="text-center">
            <p className="text-slate-600 mb-3">
              {currentEmotionIndex === 0 ? 'First, read it:' : 'Now, read it:'}
            </p>
            
            <motion.div
              key={currentEmotion?.name}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`inline-block px-8 py-4 rounded-xl border-2 ${currentEmotion?.borderColor} ${currentEmotion?.color} text-white shadow-lg`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{currentEmotion?.icon}</span>
                <div className="text-left">
                  <div className="text-xl font-bold">{currentEmotion?.name}</div>
                  <div className="text-sm opacity-90">{currentEmotion?.description}</div>
                </div>
              </div>
            </motion.div>

            {/* Next Emotion Preview */}
            {nextEmotion && (
              <div className="mt-4">
                <p className="text-xs text-slate-500 mb-2">Coming next:</p>
                <div className={`inline-block px-4 py-2 rounded-lg border ${nextEmotion.borderColor} bg-white ${nextEmotion.textColor}`}>
                  <div className="flex items-center gap-2 text-sm">
                    <span>{nextEmotion.icon}</span>
                    <span className="font-medium">{nextEmotion.name}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
