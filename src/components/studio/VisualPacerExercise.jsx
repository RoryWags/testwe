import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Square, RotateCcw, Clock, Target, Lightbulb } from "lucide-react";

export default function VisualPacerExercise({ exercise }) {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [hasFinished, setHasFinished] = useState(false);
  const intervalRef = useRef(null);
  
  const targetDuration = exercise.target_duration || 10; // Default to 10 seconds

  const startTimer = () => {
    setIsRunning(true);
    setProgress(0);
    setTimeElapsed(0);
    setHasFinished(false);
    
    intervalRef.current = setInterval(() => {
      setTimeElapsed(prevTime => {
        const newTime = prevTime + 0.1;
        const newProgress = (newTime / targetDuration) * 100;
        setProgress(Math.min(newProgress, 100));
        
        if (newTime >= targetDuration) {
          setIsRunning(false);
          setHasFinished(true);
          clearInterval(intervalRef.current);
        }
        
        return newTime;
      });
    }, 100); // Update every 100ms for smooth animation
  };

  const stopTimer = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setProgress(0);
    setTimeElapsed(0);
    setHasFinished(false);
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const formatTime = (seconds) => {
    return seconds.toFixed(1) + 's';
  };

  const getProgressColor = () => {
    if (progress < 100) return 'bg-blue-600';
    return 'bg-green-600';
  };

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-blue-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          {exercise.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Instructions */}
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-blue-900 font-medium mb-2">📖 Instructions:</p>
          <p className="text-blue-800 text-sm">{exercise.instructions}</p>
        </div>

        {/* Main Text */}
        <div className="text-center">
          <p className="text-2xl leading-relaxed font-medium text-slate-900 bg-white/70 p-6 rounded-lg shadow-inner">
            "{exercise.script_text}"
          </p>
        </div>

        {/* Progress Bar and Timer */}
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm text-slate-600">
            <span>Progress: {formatTime(timeElapsed)}</span>
            <span>Target: {formatTime(targetDuration)}</span>
          </div>
          
          <div className="relative">
            <Progress value={progress} className="h-4" />
            <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
              {progress.toFixed(0)}%
            </div>
          </div>
          
          {hasFinished && (
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-green-800 font-medium">🎯 Timer Complete!</p>
              <p className="text-green-700 text-sm">Did you finish reading at the same time?</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-3">
          {!isRunning ? (
            <Button 
              onClick={startTimer}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Play className="w-4 h-4 mr-2" />
              Start Timer
            </Button>
          ) : (
            <Button 
              onClick={stopTimer}
              variant="outline"
              className="border-red-600 text-red-600 hover:bg-red-50"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop
            </Button>
          )}
          
          <Button onClick={resetTimer} variant="outline">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>

        {/* Tips */}
        {exercise.tips && exercise.tips.length > 0 && (
          <div className="bg-amber-50 rounded-lg p-4">
            <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Tips for Success
            </h4>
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