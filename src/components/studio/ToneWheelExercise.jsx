import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dices, Play, Square, Lightbulb } from "lucide-react";

export default function ToneWheelExercise({ exercise }) {
  const sentences = (exercise.script_sentences && exercise.script_sentences.length > 0)
    ? exercise.script_sentences
    : [exercise.script_text];

  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [toneChangeCount, setToneChangeCount] = useState(0);
  const [currentTone, setCurrentTone] = useState(exercise.tone_prompts[0] || 'Neutral');
  const [isCycling, setIsCycling] = useState(false);
  const intervalRef = useRef(null);

  const handleToneChange = () => {
    setToneChangeCount(prevCount => {
      const newCount = prevCount + 1;
      if (sentences.length > 1 && newCount >= 5) {
        setCurrentSentenceIndex(prevSentenceIndex => (prevSentenceIndex + 1) % sentences.length);
        return 0; // Reset count
      }
      return newCount;
    });
  };

  const getRandomTone = () => {
    const tones = exercise.tone_prompts;
    let newTone = tones[Math.floor(Math.random() * tones.length)];
    // Ensure the new tone is different from the current one
    while (newTone === currentTone) {
      newTone = tones[Math.floor(Math.random() * tones.length)];
    }
    return newTone;
  };

  const selectTone = (tone) => {
    setIsCycling(false);
    clearInterval(intervalRef.current);
    setCurrentTone(tone);
    handleToneChange();
  };
  
  const startRoulette = () => {
    setIsCycling(true);
    const newTone = getRandomTone();
    setCurrentTone(newTone);
    handleToneChange(); // Count the first change
    intervalRef.current = setInterval(() => {
      const nextTone = getRandomTone();
      setCurrentTone(nextTone);
      handleToneChange(); // Count subsequent changes
    }, 5000); // Change every 5 seconds
  };
  
  const stopRoulette = () => {
    setIsCycling(false);
    clearInterval(intervalRef.current);
  };
  
  // Cleanup on component unmount or when exercise changes
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    stopRoulette();
    setCurrentTone(exercise.tone_prompts[0] || 'Neutral');
    setCurrentSentenceIndex(0);
    setToneChangeCount(0);
  }, [exercise.id]);

  return (
    <Card className="bg-gradient-to-br from-purple-50 via-amber-50 to-blue-50">
      <CardHeader>
        <CardTitle>{exercise.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <div>
          <p className="text-slate-600 mb-2">Read this sentence aloud:</p>
          <p className="text-2xl font-semibold text-slate-900 bg-white/70 p-4 rounded-lg shadow-inner min-h-[6rem] flex items-center justify-center">
            "{sentences[currentSentenceIndex]}"
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-300 border-dashed"></span>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-gradient-to-br from-purple-50 via-amber-50 to-blue-50 px-3 text-sm text-slate-500">
              with this emotional tone
            </span>
          </div>
        </div>

        <div>
          <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 h-20 flex items-center justify-center transition-all duration-300">
            {currentTone}
          </p>
        </div>

        <div className="p-4 bg-white/60 rounded-xl">
          <h4 className="font-semibold text-slate-800 mb-3">Tone Wheel</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {exercise.tone_prompts.map((tone) => (
              <Button
                key={tone}
                variant={currentTone === tone ? "default" : "outline"}
                onClick={() => selectTone(tone)}
                className={currentTone === tone ? "bg-purple-600 text-white" : ""}
              >
                {tone}
              </Button>
            ))}
          </div>
        </div>

        <div className="p-4 bg-white/60 rounded-xl">
          <h4 className="font-semibold text-slate-800 mb-3">Tone Roulette</h4>
          <p className="text-sm text-slate-600 mb-3">Challenge your adaptability! A new tone will be chosen every 5 seconds.</p>
          {!isCycling ? (
            <Button onClick={startRoulette} className="bg-green-600 hover:bg-green-700 w-full">
              <Dices className="w-4 h-4 mr-2" />
              Start Tone Roulette
            </Button>
          ) : (
            <Button onClick={stopRoulette} variant="destructive" className="w-full">
              <Square className="w-4 h-4 mr-2" />
              Stop Roulette
            </Button>
          )}
        </div>
        
        {exercise.tips && exercise.tips.length > 0 && (
          <div className="text-left bg-amber-50 rounded-lg p-4 mt-4 border border-amber-200">
            <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Tips
            </h4>
            <ul className="space-y-1 list-disc list-inside text-sm text-amber-800">
                {exercise.tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}