import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, MicOff, Volume2, CheckCircle2, RotateCcw } from "lucide-react";
import { motion } from 'framer-motion';

const VOLUME_LEVELS = [
  { name: 'Whisper', threshold: 0.15, fontSize: 24, color: 'text-blue-600', emoji: '🤫' },
  { name: 'Normal Voice', threshold: 0.45, fontSize: 48, color: 'text-green-600', emoji: '🗣️' },
  { name: 'Loud Voice', threshold: 0.75, fontSize: 72, color: 'text-red-600', emoji: '📢' }
];

export default function CrescendoTextExercise({ exercise }) {
  const [isListening, setIsListening] = useState(false);
  const [volume, setVolume] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [levelCompleted, setLevelCompleted] = useState([]);
  const [exerciseCompleted, setExerciseCompleted] = useState(false);
  
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const streamRef = useRef(null);
  const animationFrameRef = useRef(null);
  const levelHoldTimerRef = useRef(null);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 512;
      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      source.connect(analyserRef.current);
      setIsListening(true);

      const updateVolume = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((sum, value) => sum + value, 0) / bufferLength;
        const normalizedVolume = Math.min(average / 120, 1);
        setVolume(normalizedVolume);
        
        // Check if we're hitting the current level's threshold
        const targetLevel = VOLUME_LEVELS[currentLevel];
        if (targetLevel && normalizedVolume >= targetLevel.threshold && !levelCompleted.includes(currentLevel)) {
          if (!levelHoldTimerRef.current) {
            levelHoldTimerRef.current = setTimeout(() => {
              completeCurrentLevel();
            }, 1000); // Just 1 second hold
          }
        } else {
          // Clear timer if volume drops
          if (levelHoldTimerRef.current) {
            clearTimeout(levelHoldTimerRef.current);
            levelHoldTimerRef.current = null;
          }
        }
        
        animationFrameRef.current = requestAnimationFrame(updateVolume);
      };
      updateVolume();

    } catch (error) {
      console.error("Error accessing microphone:", error);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopListening = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (levelHoldTimerRef.current) {
      clearTimeout(levelHoldTimerRef.current);
      levelHoldTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
    }
    setIsListening(false);
    setVolume(0);
  };

  const completeCurrentLevel = () => {
    const newCompleted = [...levelCompleted, currentLevel];
    setLevelCompleted(newCompleted);
    levelHoldTimerRef.current = null;

    if (currentLevel < VOLUME_LEVELS.length - 1) {
      // Move to next level after a short delay
      setTimeout(() => {
        setCurrentLevel(currentLevel + 1);
      }, 1500);
    } else {
      // Exercise completed!
      setExerciseCompleted(true);
      setTimeout(() => {
        stopListening();
      }, 2000);
    }
  };

  const resetExercise = () => {
    setCurrentLevel(0);
    setLevelCompleted([]);
    setExerciseCompleted(false);
    if (isListening) {
      stopListening();
    }
  };

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  const currentLevelData = VOLUME_LEVELS[currentLevel];
  const isCurrentLevelCompleted = levelCompleted.includes(currentLevel);

  return (
    <Card className="bg-white/95 backdrop-blur-sm border border-slate-200 shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-2xl text-slate-800 mb-2">{exercise.title}</CardTitle>
            <div className="flex gap-2">
              <Badge>{exercise.category}</Badge>
              <Badge variant="secondary">{exercise.difficulty}</Badge>
            </div>
          </div>
          <Volume2 className="w-6 h-6 text-slate-400" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-slate-700 leading-relaxed">{exercise.instructions}</p>
        </div>

        {/* Simple Level Progress */}
        <div className="flex justify-center gap-4 mb-6">
          {VOLUME_LEVELS.map((level, index) => (
            <div key={index} className="text-center">
              <div className={`text-4xl mb-2 ${
                levelCompleted.includes(index) 
                  ? 'grayscale-0' 
                  : index === currentLevel 
                    ? 'grayscale-0 animate-pulse' 
                    : 'grayscale opacity-30'
              }`}>
                {levelCompleted.includes(index) ? '✅' : level.emoji}
              </div>
              <p className={`text-sm font-medium ${
                index === currentLevel ? level.color : 'text-slate-400'
              }`}>
                {level.name}
              </p>
            </div>
          ))}
        </div>

        {/* Main Text Display */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 min-h-[250px] flex flex-col justify-center items-center text-center">
          {exerciseCompleted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-green-700 mb-2">Great Job!</h2>
              <p className="text-slate-600">You've completed all voice levels!</p>
            </motion.div>
          ) : (
            <div className="text-center">
              <div className="mb-4">
                {!isCurrentLevelCompleted ? (
                  <p className={`text-xl font-semibold mb-4 ${currentLevelData?.color}`}>
                    Try: {currentLevelData?.name} {currentLevelData?.emoji}
                  </p>
                ) : (
                  <motion.p 
                    className="text-xl font-semibold mb-4 text-green-600"
                    animate={{ scale: [1, 1.1, 1] }}
                  >
                    Perfect! ✨ Moving to next level...
                  </motion.p>
                )}
              </div>
              
              <motion.p
                className={`font-bold transition-all duration-300 ${currentLevelData?.color || 'text-slate-800'}`}
                style={{ 
                  fontSize: `${currentLevelData?.fontSize || 32}px`, 
                  lineHeight: 1.2 
                }}
              >
                {exercise.script_text}
              </motion.p>
            </div>
          )}
        </div>

        {/* Simple Volume Meter */}
        {isListening && !exerciseCompleted && (
          <div className="text-center">
            <div className="w-full bg-slate-200 rounded-full h-6 overflow-hidden">
              <motion.div
                className={`h-full transition-all duration-100 ${
                  currentLevelData && volume >= currentLevelData.threshold 
                    ? 'bg-green-500' 
                    : 'bg-blue-400'
                }`}
                style={{ width: `${Math.min(volume * 100, 100)}%` }}
              />
            </div>
            <p className="text-sm text-slate-600 mt-2">
              {currentLevelData && volume >= currentLevelData.threshold 
                ? `Perfect! Hold for 1 second...` 
                : `Speak at ${currentLevelData?.name} level`}
            </p>
          </div>
        )}

        {/* Simple Controls */}
        <div className="flex justify-center gap-4">
          {!exerciseCompleted ? (
            <Button
              onClick={isListening ? stopListening : startListening}
              size="lg"
              className={`${isListening ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} px-8`}
            >
              {isListening ? <MicOff className="w-5 h-5 mr-2" /> : <Mic className="w-5 h-5 mr-2" />}
              {isListening ? 'Stop' : 'Start Practice'}
            </Button>
          ) : (
            <Button
              onClick={resetExercise}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 px-8"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Try Again
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}