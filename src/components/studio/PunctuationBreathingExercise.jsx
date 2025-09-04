import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Wind, Info } from "lucide-react";

export default function PunctuationBreathingExercise({ exercise }) {
  // Remove the old [BREATHE] tags and render based on natural punctuation.
  const cleanText = exercise.script_text.replace(/\[BREATHE\]/g, '');

  const renderTextWithStyledPunctuation = (text) => {
    // This regex splits the text by commas and periods, but keeps them in the result array.
    const parts = text.split(/([,.])/);
    
    return parts.map((part, index) => {
      if (part === ',') {
        return (
          <span 
            key={index} 
            className="inline-flex items-center justify-center w-8 h-8 mx-1 bg-blue-500 text-white font-bold text-3xl rounded-full shadow-lg"
          >
            {part}
          </span>
        );
      }
      if (part === '.') {
        return (
          <span 
            key={index} 
            className="inline-flex items-center justify-center w-8 h-8 mx-1 bg-emerald-500 text-white font-bold text-3xl rounded-full shadow-lg"
          >
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <Card className="bg-gradient-to-br from-slate-50 via-teal-50 to-blue-50 border-slate-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2 flex items-center gap-2">
              <Wind className="w-5 h-5 text-slate-600" />
              {exercise.title}
            </CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-slate-100 text-slate-800 border-slate-200">
                Pace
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
            Read the text below, using the natural punctuation as your guide for breathing. This trains you to create a natural, engaging rhythm for the listener.
          </p>
        </div>

        <div className="bg-white/70 rounded-lg p-4 border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-12 h-12 bg-blue-500 text-white font-bold text-4xl rounded-full shadow-lg">,</span>
            <div>
              <p className="font-semibold text-blue-800">Comma</p>
              <p className="text-sm text-slate-600">Take a short, quick breath. A brief pause for thought.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500 text-white font-bold text-4xl rounded-full shadow-lg">.</span>
            <div>
              <p className="font-semibold text-emerald-800">Period / Full Stop</p>
              <p className="text-sm text-slate-600">Take a full, relaxed breath. This signals the end of a complete thought.</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Practice Script
          </h4>
          <div className="bg-white rounded-lg p-6 border-l-4 border-teal-500 shadow-inner">
            <p className="text-xl leading-loose text-slate-800 font-medium whitespace-pre-wrap">
              {renderTextWithStyledPunctuation(cleanText)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}