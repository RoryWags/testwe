
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Palette, Info, Rabbit, Turtle, SkipForward, Play, Pause } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function PaceGameV2Exercise({ exercise }) {
  const hasMultipleExamples = exercise.script_sentences && exercise.script_sentences.length > 0;
  const isRapidFireGame = exercise.title === 'Pace Training: Rapid Fire';
  const CYCLE_TIME = 20; // Changed from 12 to 20

  const [currentExampleIndex, setCurrentExampleIndex] = useState(0);
  const [isCycling, setIsCycling] = useState(false); // Changed from true to false
  const [countdown, setCountdown] = useState(CYCLE_TIME);

  useEffect(() => {
    if (!isRapidFireGame || !hasMultipleExamples || !isCycling) {
      // If not a rapid fire game, or no multiple examples, or not cycling, clear any existing interval
      return;
    }

    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          setCurrentExampleIndex(i => (i + 1) % exercise.script_sentences.length);
          return CYCLE_TIME; // Reset countdown
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval); // Cleanup function
  }, [isCycling, hasMultipleExamples, isRapidFireGame, exercise.script_sentences]);
  
  const parseColorCodedText = (text) => {
    if (!text) return [];
    const colorRegex = /\[(fast|slow)\](.*?)\[\/\1\]/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = colorRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: 'normal', text: text.slice(lastIndex, match.index) });
      }
      parts.push({ type: 'colored', pace: match[1], text: match[2] });
      lastIndex = match.index + match[0].length;
    }
    
    if (lastIndex < text.length) {
      parts.push({ type: 'normal', text: text.slice(lastIndex) });
    }
    
    return parts;
  };

  const getPaceStyles = (pace) => {
    const styles = {
      fast: "bg-green-100 text-green-900 border-b-2 border-green-500 font-semibold",
      slow: "bg-blue-100 text-blue-900 border-b-2 border-blue-500",
    };
    return styles[pace] || "";
  };
  
  const nextExample = () => {
    if (hasMultipleExamples) {
      setCurrentExampleIndex(i => (i + 1) % exercise.script_sentences.length);
    }
  };
  
  const currentText = hasMultipleExamples 
    ? exercise.script_sentences[currentExampleIndex] 
    : exercise.script_text;

  const coloredParts = parseColorCodedText(currentText);

  const legend = [
    { pace: 'fast', label: 'Speed Up', description: 'Increase your reading pace.', icon: Rabbit, color: 'green' },
    { pace: 'slow', label: 'Slow Down', description: 'Decrease your reading pace.', icon: Turtle, color: 'blue' },
  ];

  const instructions = exercise.title === 'Pace Training: Rapid Fire'
    ? "Read each sentence, adjusting your pace according to the color codes. A new sentence will appear every 20 seconds. Press the pause button if you need more time."
    : exercise.instructions;

  return (
    <Card className="bg-gradient-to-br from-slate-50 via-green-50 to-blue-50 border-slate-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2 flex items-center gap-2">
              <Palette className="w-5 h-5 text-slate-600" />
              {exercise.title}
            </CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-slate-100 text-slate-800 border-slate-200">
                {exercise.category}
              </Badge>
              <Badge variant="outline" className="bg-slate-100 text-slate-800">
                {exercise.difficulty}
              </Badge>
            </div>
          </div>
          <BookOpen className="w-6 h-6 text-slate-400" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Instructions
          </h4>
          <p className="text-slate-700 leading-relaxed">
            {instructions}
          </p>
        </div>

        <div className="bg-white/70 rounded-lg p-4 border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-3">Pace Guide</h4>
          <div className="flex flex-col sm:flex-row gap-4">
            {legend.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.pace} className="flex items-center gap-3">
                  <div className={`p-2 rounded-full bg-${item.color}-100`}>
                     <Icon className={`w-5 h-5 text-${item.color}-600`} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{item.label}</div>
                    <div className="text-xs text-slate-600">{item.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Performance Script
            </h4>
            {hasMultipleExamples && !isRapidFireGame && (
              <Button 
                onClick={nextExample}
                variant="outline" 
                size="sm"
                className="bg-white hover:bg-slate-50"
              >
                <SkipForward className="w-4 h-4 mr-2" />
                Try Another Example
              </Button>
            )}
          </div>
          <div className="bg-white rounded-lg p-6 border-l-4 border-slate-500 shadow-inner min-h-[10rem] flex items-center justify-center">
            <p className="text-2xl text-center leading-relaxed font-medium whitespace-pre-wrap">
              {coloredParts.map((part, index) => 
                part.type === 'normal' ? (
                  <span key={index} className="text-slate-800">{part.text}</span>
                ) : (
                  <span
                    key={index}
                    className={`px-1 py-0.5 rounded-md transition-all duration-300 ${getPaceStyles(part.pace)}`}
                  >
                    {part.text}
                  </span>
                )
              )}
            </p>
          </div>
        </div>
        
        {hasMultipleExamples && isRapidFireGame && (
          <div className="mt-6 flex items-center gap-4 bg-slate-100 p-3 rounded-lg">
            <Button onClick={() => setIsCycling(!isCycling)} variant="outline" size="icon" className="flex-shrink-0">
              {isCycling ? <Pause className="w-5 h-5"/> : <Play className="w-5 h-5"/>}
            </Button>
            <div className="flex-1">
               {isCycling ? (
                 <>
                   <Progress value={((CYCLE_TIME - countdown) / CYCLE_TIME) * 100} className="h-2"/>
                   <p className="text-xs text-slate-600 mt-1">Next sentence in {countdown}s...</p>
                 </>
               ) : (
                 <p className="text-sm text-slate-600">Click play to start auto-cycling through sentences</p>
               )}
            </div>
            <div className="text-sm font-medium text-slate-700 whitespace-nowrap">
              {currentExampleIndex + 1} / {exercise.script_sentences.length}
            </div>
          </div>
        )}
        
        {hasMultipleExamples && !isRapidFireGame && (
          <div className="text-center text-sm text-slate-600">
            Example {currentExampleIndex + 1} of {exercise.script_sentences.length}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
