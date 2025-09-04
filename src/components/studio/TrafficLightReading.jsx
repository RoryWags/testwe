import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, RotateCcw, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TrafficLightReading({ exercise }) {
  const [gameState, setGameState] = useState('ready'); // ready, playing, paused, finished
  const [currentLight, setCurrentLight] = useState('green');
  const [score, setScore] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [lightChanges, setLightChanges] = useState(0);

  // Timer for the game duration
  useEffect(() => {
    let interval;
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  // Timer for light changes
  useEffect(() => {
    let timeout;
    if (gameState === 'playing') {
      // Random interval between 3-8 seconds
      const nextChangeIn = Math.random() * 5000 + 3000;
      timeout = setTimeout(() => {
        changeLight();
      }, nextChangeIn);
    }
    return () => clearTimeout(timeout);
  }, [gameState, currentLight]);

  const changeLight = () => {
    const lights = ['green', 'yellow', 'red'];
    const currentIndex = lights.indexOf(currentLight);
    
    // Ensure we don't get the same light twice in a row
    const availableLights = lights.filter(light => light !== currentLight);
    const nextLight = availableLights[Math.floor(Math.random() * availableLights.length)];
    
    setCurrentLight(nextLight);
    setLightChanges(prev => prev + 1);
    
    // Award points for each light change (they're staying focused!)
    if (gameState === 'playing') {
      setScore(prev => prev + 10);
    }
  };

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeElapsed(0);
    setLightChanges(0);
    setCurrentLight('green');
  };

  const pauseGame = () => {
    setGameState('paused');
  };

  const resumeGame = () => {
    setGameState('playing');
  };

  const resetGame = () => {
    setGameState('ready');
    setCurrentLight('green');
    setScore(0);
    setTimeElapsed(0);
    setLightChanges(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getLightInstructions = () => {
    switch (currentLight) {
      case 'green':
        return 'Read at normal pace';
      case 'yellow':
        return 'Slow down your reading';
      case 'red':
        return 'Pause and stop reading';
      default:
        return 'Ready to start?';
    }
  };

  const getLightColor = () => {
    switch (currentLight) {
      case 'green':
        return 'bg-green-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'red':
        return 'bg-red-500';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-2 border-blue-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-2xl mb-2">{exercise.title}</CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-blue-100 text-blue-800">
                Traffic Light Game
              </Badge>
              <Badge variant="outline">
                {exercise.difficulty}
              </Badge>
            </div>
          </div>
          <Target className="w-8 h-8 text-blue-600" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Game Stats */}
        <div className="grid grid-cols-3 gap-4 p-4 bg-white/80 rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{score}</div>
            <div className="text-sm text-slate-600">Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{formatTime(timeElapsed)}</div>
            <div className="text-sm text-slate-600">Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{lightChanges}</div>
            <div className="text-sm text-slate-600">Changes</div>
          </div>
        </div>

        {/* Traffic Light */}
        <div className="flex justify-center">
          <div className="bg-black rounded-xl p-4 shadow-2xl">
            <div className="space-y-3">
              <motion.div 
                className={`w-20 h-20 rounded-full ${currentLight === 'red' ? 'bg-red-500 shadow-red-500/50 shadow-2xl' : 'bg-red-900'} transition-all duration-300`}
                animate={currentLight === 'red' ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1, repeat: currentLight === 'red' ? Infinity : 0 }}
              />
              <motion.div 
                className={`w-20 h-20 rounded-full ${currentLight === 'yellow' ? 'bg-yellow-500 shadow-yellow-500/50 shadow-2xl' : 'bg-yellow-900'} transition-all duration-300`}
                animate={currentLight === 'yellow' ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1, repeat: currentLight === 'yellow' ? Infinity : 0 }}
              />
              <motion.div 
                className={`w-20 h-20 rounded-full ${currentLight === 'green' ? 'bg-green-500 shadow-green-500/50 shadow-2xl' : 'bg-green-900'} transition-all duration-300`}
                animate={currentLight === 'green' ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1, repeat: currentLight === 'green' ? Infinity : 0 }}
              />
            </div>
          </div>
        </div>

        {/* Light Instructions */}
        <div className="text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentLight}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-xl font-semibold text-slate-800"
            >
              {getLightInstructions()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-2">How to Play:</h4>
          <p className="text-blue-800 text-sm leading-relaxed mb-3">
            {exercise.instructions}
          </p>
          <ul className="text-blue-800 text-sm space-y-1">
            <li>🟢 <strong>Green:</strong> Read at your normal, comfortable pace</li>
            <li>🟡 <strong>Yellow:</strong> Slow down your reading significantly</li>
            <li>🔴 <strong>Red:</strong> Stop reading completely and pause</li>
          </ul>
        </div>

        {/* Script Text */}
        <div className="bg-white rounded-lg p-6 border-l-4 border-blue-500">
          <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            📖 Your Script
          </h4>
          <div className="text-slate-800 leading-relaxed text-lg whitespace-pre-wrap">
            {exercise.script_text}
          </div>
        </div>

        {/* Game Controls */}
        <div className="flex justify-center gap-3">
          {gameState === 'ready' && (
            <Button 
              onClick={startGame}
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Reading
            </Button>
          )}
          
          {gameState === 'playing' && (
            <Button 
              onClick={pauseGame}
              size="lg"
              variant="outline"
              className="border-orange-500 text-orange-600 hover:bg-orange-50"
            >
              <Pause className="w-5 h-5 mr-2" />
              Pause Game
            </Button>
          )}
          
          {gameState === 'paused' && (
            <>
              <Button 
                onClick={resumeGame}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Play className="w-5 h-5 mr-2" />
                Resume
              </Button>
              <Button 
                onClick={resetGame}
                size="lg"
                variant="outline"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
            </>
          )}
          
          {gameState !== 'ready' && (
            <Button 
              onClick={resetGame}
              size="lg"
              variant="outline"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reset Game
            </Button>
          )}
        </div>

        {/* Tips */}
        {exercise.tips && exercise.tips.length > 0 && (
          <div className="bg-amber-50 rounded-lg p-4">
            <h4 className="font-semibold text-amber-900 mb-2">💡 Pro Tips:</h4>
            <ul className="space-y-1">
              {exercise.tips.map((tip, index) => (
                <li key={index} className="text-amber-800 text-sm flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}