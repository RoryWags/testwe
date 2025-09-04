import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Target, SkipForward, Turtle, Rabbit } from "lucide-react";

export default function PaceGameExercise({ exercise }) {
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [currentPace, setCurrentPace] = useState('slow'); // 'slow' or 'fast'

  const hasSentences = exercise.script_sentences && exercise.script_sentences.length > 0;
  const currentSentence = hasSentences ? exercise.script_sentences[currentSentenceIndex] : exercise.script_text;

  const nextSentence = () => {
    if (hasSentences) {
      setCurrentSentenceIndex(i => (i + 1) % exercise.script_sentences.length);
      setCurrentPace('slow'); // Reset to slow pace for new sentence
    }
  };

  return (
    <Card className="bg-white/95 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl mb-2">{exercise.title}</CardTitle>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">{exercise.category}</Badge>
          <Badge variant="outline">{exercise.difficulty}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <Target className="w-4 h-4" />
            Instructions
          </h4>
          <p className="text-slate-700 leading-relaxed">
            {exercise.instructions}
          </p>
        </div>

        <div className="text-center space-y-4">
          <div className="bg-slate-50 rounded-lg p-8 border-l-4 border-blue-500 min-h-[10rem] flex items-center justify-center">
            <p className="text-2xl font-medium text-slate-800">{currentSentence}</p>
          </div>
          
          <div className="flex justify-center gap-2">
            <Button onClick={() => setCurrentPace('slow')} variant={currentPace === 'slow' ? 'default' : 'outline'}>
              <Turtle className="w-4 h-4 mr-2"/>
              Read Slowly
            </Button>
            <Button onClick={() => setCurrentPace('fast')} variant={currentPace === 'fast' ? 'default' : 'outline'}>
              <Rabbit className="w-4 h-4 mr-2"/>
              Read Quickly
            </Button>
          </div>
          <p className="text-sm text-slate-600">Now, read the sentence with a <span className="font-bold">{currentPace}</span> pace.</p>

        </div>

        {hasSentences && (
          <div className="text-center pt-4 border-t">
            <Button onClick={nextSentence}>
              <SkipForward className="w-4 h-4 mr-2" />
              Try Another Example
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}