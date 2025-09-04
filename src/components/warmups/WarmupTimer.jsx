
import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, SkipForward, ListChecks, Lightbulb } from "lucide-react";
import { motion } from 'framer-motion';
import TriangleBreathingGuide from './TriangleBreathingGuide';

export default function WarmupTimer({ 
  warmup, 
  onComplete, 
  onCancel,
  isInsideRoutine = false,
  routineTitle = '',
  currentStep = 0,
  totalSteps = 0
}) {
  const effectiveReps = isInsideRoutine ? 1 : (warmup.repetitions || 1);
  const effectiveDuration = warmup.duration_minutes || 0.5;
  
  const totalTime = effectiveDuration * 60;
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const [isRunning, setIsRunning] = useState(false);
  const [currentRep, setCurrentRep] = useState(1);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  
  const handleReset = useCallback(() => {
    setTimeLeft(totalTime);
    setIsRunning(false);
    setCurrentRep(1);
  }, [totalTime]);
  
  const handleNextRep = () => {
    if (currentRep < effectiveReps) {
      setCurrentRep(prev => prev + 1);
      setTimeLeft(totalTime);
    } else {
      setIsRunning(false);
      onComplete();
    }
  };

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      onComplete();
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, onComplete]);

  useEffect(() => {
    handleReset();
  }, [warmup.id, handleReset]);

  const isBoxBreathing = warmup.title === 'Basic Breath Control';
  const isPhoneticPatterns = warmup.title === 'Phonetic Vocal Patterns';

  return (
    <div className="min-h-screen w-full bg-white flex flex-col md:flex-row">
      {/* Left Panel - The "Why" */}
      <div className="w-full md:w-7/12 bg-slate-50 p-8 flex flex-col justify-between border-r border-slate-200">
        <div>
          <CardHeader className="p-0 mb-8">
            {isInsideRoutine && (
              <p className="text-md font-medium text-teal-600 mb-2">
                Step {currentStep}/{totalSteps} in "{routineTitle}"
              </p>
            )}
            <CardTitle className="text-4xl font-medium text-slate-800">{warmup.title}</CardTitle>
          </CardHeader>
          
          <div className="space-y-6">
            <div>
              <h4 className="flex items-center gap-3 font-medium text-slate-700 text-lg mb-3">
                <ListChecks className="w-6 h-6 text-blue-600" />
                Instructions
              </h4>
              <div className="text-slate-600 text-lg leading-relaxed ml-9 space-y-4">
                {warmup.instructions && warmup.instructions.split(/<br[^>]*>/i).map((line, index) => (
                  <p key={index}>{line.trim()}</p>
                ))}
              </div>
            </div>
            
            {warmup.tips && warmup.tips.length > 0 && (
              <div>
                 <h4 className="flex items-center gap-3 font-medium text-slate-700 text-lg mb-3">
                  <Lightbulb className="w-6 h-6 text-amber-500" />
                  Helpful Tips
                </h4>
                <ul className="space-y-3 ml-9">
                  {warmup.tips.map((tip, index) => (
                    <li key={index} className="text-slate-600 text-lg flex items-start gap-3">
                      <div className="w-2 h-2 bg-amber-400 rounded-full mt-2.5 flex-shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        <Button variant="ghost" onClick={onCancel} className="mt-8 self-start">
            Cancel
        </Button>
      </div>
      
      {/* Right Panel - The "Do" */}
      <div className="w-full md:w-5/12 bg-gradient-to-br from-teal-700 via-emerald-800 to-teal-900 flex flex-col items-center justify-center p-8 space-y-8 text-white relative">
        {isBoxBreathing ? (
          <TriangleBreathingGuide isRunning={isRunning} timeLeft={timeLeft} totalTime={totalTime} />
        ) : isPhoneticPatterns ? (
          <div className="text-center space-y-8">
            <Card className="bg-white/10 backdrop-blur-md p-8 rounded-xl">
              <pre className="font-sans font-medium text-white whitespace-pre-wrap text-2xl leading-relaxed text-center">
                {warmup.text_content}
              </pre>
            </Card>
            <div className="text-center">
              <Button 
                onClick={onComplete}
                size="lg"
                className="py-6 text-lg bg-white hover:bg-slate-200 text-teal-700 rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
              >
                Complete Exercise
              </Button>
            </div>
          </div>
        ) : warmup.text_content ? (
          <div className="text-center space-y-8">
             <Card className="bg-white/10 backdrop-blur-md p-8 rounded-xl">
                <pre className="font-sans font-medium text-white whitespace-pre-wrap text-2xl leading-relaxed text-center">
                  {warmup.text_content}
                </pre>
            </Card>
            <div className="text-6xl font-medium font-mono tracking-tighter">
              {formatTime(timeLeft)}
            </div>
          </div>
        ) : (
          <div className="text-9xl font-medium font-mono tracking-tighter">
            {formatTime(timeLeft)}
          </div>
        )}

        {!isPhoneticPatterns && (
          <div className="w-full max-w-xs">
            {!isRunning ? (
              <Button 
                onClick={handleStart}
                size="lg"
                className="w-full py-6 text-lg bg-white hover:bg-slate-200 text-teal-700 rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
              >
                <Play className="w-5 h-5 mr-3" />
                Start Exercise
              </Button>
            ) : (
              <Button 
                onClick={handlePause}
                size="lg"
                variant="outline"
                className="w-full py-6 text-lg bg-white/10 border-white/50 text-white hover:bg-white/20 rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
              >
                <Pause className="w-5 h-5 mr-3" />
                Pause Exercise
              </Button>
            )}
          </div>
        )}
        
        {!isPhoneticPatterns && (
          <div className="flex justify-center gap-4 mt-6">
            <Button 
              onClick={handleReset} 
              variant="outline" 
              size="sm"
              className="text-white border-white/50 hover:bg-white/20 hover:border-white/70 backdrop-blur-sm bg-white/10 px-4 py-2"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
            <Button 
              onClick={onComplete} 
              variant="outline" 
              size="sm"
              className="text-white border-white/50 hover:bg-white/20 hover:border-white/70 backdrop-blur-sm bg-white/10 px-4 py-2"
            >
              Skip Exercise
              <SkipForward className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
