import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, ArrowRight, ArrowLeft, Target, Lightbulb } from "lucide-react";

export default function CharacterVoiceExercise({ exercise }) {
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);

  const parseSentence = (sentence) => {
    // Split on the first occurrence of "::"
    const parts = sentence.split(/::(.*)/s);
    if (parts.length > 1) {
      return {
        character: parts[0].trim(),
        text: parts[1].trim()
      };
    }
    // Fallback for old format or text without a character
    return { character: 'Narrator', text: sentence };
  };

  const { character, text } = parseSentence(exercise.script_sentences[currentSentenceIndex]);
  
  const nextLine = () => {
    if (currentSentenceIndex < exercise.script_sentences.length - 1) {
      setCurrentSentenceIndex(currentSentenceIndex + 1);
    }
  };
  
  const prevLine = () => {
    if (currentSentenceIndex > 0) {
      setCurrentSentenceIndex(currentSentenceIndex - 1);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
       <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2">{exercise.title}</CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-indigo-100 text-indigo-800 border-indigo-200">
                {exercise.category}
              </Badge>
              <Badge variant="outline">
                {exercise.difficulty}
              </Badge>
            </div>
          </div>
          <User className="w-6 h-6 text-slate-400" />
        </div>
      </CardHeader>

       <CardContent className="space-y-6">
        {/* Instructions */}
        <div>
          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <Target className="w-4 h-4" />
            Instructions
          </h4>
          <p className="text-slate-700 leading-relaxed">
            {exercise.instructions}
          </p>
        </div>

        {/* Script Display */}
        <div className="bg-white rounded-xl shadow-sm border-2 border-slate-200 p-8 min-h-[250px] flex flex-col justify-center items-center text-center">
            {/* Character Name Badge */}
            <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-100 to-purple-100 border-2 border-indigo-300 shadow-md">
                <h3 className="text-2xl font-bold text-indigo-800">{character}</h3>
                </div>
            </div>
            
            {/* Dialogue Text */}
            <p className="text-3xl leading-relaxed font-medium text-slate-800 max-w-4xl">
                "{text}"
            </p>
        </div>
        
        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button 
            onClick={prevLine}
            disabled={currentSentenceIndex === 0}
            variant="outline"
          >
             <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Badge variant="outline">
            {currentSentenceIndex + 1} of {exercise.script_sentences.length}
          </Badge>
          <Button 
            onClick={nextLine}
            disabled={currentSentenceIndex === exercise.script_sentences.length - 1}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
          >
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Tips */}
        {exercise.tips && exercise.tips.length > 0 && (
          <div>
            <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Tips
            </h4>
            <ul className="space-y-2">
              {exercise.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-slate-700">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 flex-shrink-0" />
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