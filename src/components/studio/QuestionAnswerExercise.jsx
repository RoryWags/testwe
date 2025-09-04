
import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { HelpCircle, TrendingUp, TrendingDown, SkipForward, Info, Pause, Play } from "lucide-react";

const DURATION_S = 12; // 12 seconds for auto-advance
const INTERVAL_MS = 100; // How often to update the progress bar

export default function QuestionAnswerExercise({ exercise }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(true);
  const [progress, setProgress] = useState(100);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % exercise.script_sentences.length);
  }, [exercise.script_sentences.length]);

  // Effect to drive the progress bar and auto-advance
  useEffect(() => {
    if (!isAutoAdvancing) return;

    const DECREMENT = (100 / (DURATION_S * 1000 / INTERVAL_MS));
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev <= DECREMENT) {
          handleNext();
          return 100; // Reset for the next slide
        }
        return prev - DECREMENT;
      });
    }, INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isAutoAdvancing, handleNext]);

  // Effect to reset progress when slide is changed manually or pause is toggled
  useEffect(() => {
    setProgress(100);
  }, [currentIndex, isAutoAdvancing]);

  const toggleAutoAdvance = () => {
    setIsAutoAdvancing(prev => !prev);
  };
  
  const currentPair = exercise.script_sentences[currentIndex];
  const [question, answer] = currentPair.split(' - ').map(s => s.trim());

  return (
    <Card className="bg-gradient-to-br from-slate-50 via-purple-50 to-orange-50 border-slate-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-slate-600" />
              {exercise.title}
            </CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-slate-100 text-slate-800 border-slate-200">
                Inflection
              </Badge>
              <Badge variant="outline" className="bg-slate-100 text-slate-800">
                {exercise.difficulty}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-white/70 rounded-lg p-4 border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Instructions
          </h4>
          <p className="text-slate-700 leading-relaxed">
            Practice the natural rise in pitch for a question and the definitive fall for an answer. The <span className="p-1 rounded-md bg-purple-100 font-semibold text-purple-700">purple text</span> should go up, and the <span className="p-1 rounded-md bg-orange-100 font-semibold text-orange-700">orange text</span> should come down.
          </p>
        </div>

        <div className="text-center space-y-4 py-8">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-2xl md:text-3xl font-medium mb-4">
                <span className="p-3 bg-purple-100 text-purple-800 rounded-lg shadow">
                    {question}
                </span>
                <span className="text-slate-400 font-bold">-</span>
                <span className="p-3 bg-orange-100 text-orange-800 rounded-lg shadow">
                    {answer}
                </span>
            </div>
            
             <div className="max-w-md mx-auto px-4">
              {isAutoAdvancing && <Progress value={progress} className="h-2 transition-all duration-100 ease-linear" />}
              <div className="flex justify-between items-center mt-1">
                <p className="text-sm text-slate-500">
                    Example {currentIndex + 1} of {exercise.script_sentences.length}
                </p>
                {isAutoAdvancing && (
                  <p className="text-xs text-slate-500">
                    Next in {Math.ceil(progress / 100 * DURATION_S)}s
                  </p>
                )}
              </div>
            </div>
        </div>
        
        <div className="flex justify-center gap-3">
            <Button onClick={toggleAutoAdvance} variant="outline">
                {isAutoAdvancing ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                {isAutoAdvancing ? 'Pause Auto' : 'Resume Auto'}
            </Button>
            <Button onClick={handleNext} className="bg-slate-700 hover:bg-slate-800">
                <SkipForward className="w-4 h-4 mr-2" />
                Next Q & A
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
