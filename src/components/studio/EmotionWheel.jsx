import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Square } from 'lucide-react';

export default function EmotionWheel({ baseSentence, prompts, onPromptChange }) {
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [remainingPrompts, setRemainingPrompts] = useState([]);
  const [isCycling, setIsCycling] = useState(false);
  const intervalRef = useRef(null);
  
  // This function now uses functional state updates to avoid stale state in intervals
  const getNextPrompt = () => {
    setRemainingPrompts(prevRemaining => {
        let newRemaining = [...prevRemaining];
        if (newRemaining.length === 0) {
          // All prompts used, reset the list
          newRemaining = [...prompts];
        }
        
        const randomIndex = Math.floor(Math.random() * newRemaining.length);
        const selectedPrompt = newRemaining.splice(randomIndex, 1)[0];
        
        setCurrentPrompt(selectedPrompt);
        onPromptChange(selectedPrompt);

        return newRemaining;
    });
  };

  useEffect(() => {
    // Reset and stop cycling when prompts change (new exercise selected)
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setIsCycling(false);
    const initialPrompts = [...prompts];
    setRemainingPrompts(initialPrompts);
    
    // Set initial prompt without removing it from the list for the first cycle
    const initialPrompt = initialPrompts[Math.floor(Math.random() * initialPrompts.length)];
    setCurrentPrompt(initialPrompt);
    onPromptChange(initialPrompt);
  }, [prompts]);

  // Effect to handle the auto-cycling timer
  useEffect(() => {
    if (isCycling) {
      // Set a new interval
      intervalRef.current = setInterval(() => {
        getNextPrompt();
      }, 10000); // 10 seconds
    } else {
      // Clear interval if cycling is stopped
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    // Cleanup on component unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isCycling]);

  const handleStartCycle = () => {
    getNextPrompt(); // Get a new prompt immediately on start
    setIsCycling(true);
  };

  const handleStopCycle = () => {
    setIsCycling(false);
  };
  
  return (
    <Card className="bg-gradient-to-br from-purple-50 via-amber-50 to-blue-50">
      <CardHeader>
        <CardTitle>Pitch & Inflection Rollercoaster</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <div>
          <p className="text-slate-600 mb-2">Read this sentence:</p>
          <p className="text-2xl font-semibold text-slate-900 bg-white/70 p-4 rounded-lg shadow-inner">
            "{baseSentence}"
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-300 border-dashed"></span>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-gradient-to-br from-purple-50 via-amber-50 to-blue-50 px-3 text-sm text-slate-500">
              with this subtext
            </span>
          </div>
        </div>

        <div>
          <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 h-16 flex items-center justify-center">
            {currentPrompt}
          </p>
        </div>

        <div className="flex justify-center gap-4">
          {!isCycling ? (
            <Button onClick={handleStartCycle} className="bg-green-600 hover:bg-green-700 w-48">
              <Play className="w-4 h-4 mr-2" />
              Start Auto-Cycle (10s)
            </Button>
          ) : (
            <Button onClick={handleStopCycle} variant="destructive" className="w-48">
              <Square className="w-4 h-4 mr-2" />
              Stop
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}