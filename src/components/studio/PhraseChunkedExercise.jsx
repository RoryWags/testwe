
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Clock, Target, Lightbulb, SkipForward } from "lucide-react";

export default function PhraseChunkedExercise({ exercise }) {
  // Hard-code specific sentences for this exercise to add more examples
  const specificExerciseSentences = {
    'Phrase Pacing - Thought Chunking Basics': [
      "To master this technique, / you must first learn to identify thought groups. / These are natural clusters of words / that belong together. / Listen to how people speak. / They don't talk in a continuous stream; / they pause, / they emphasize, / and they group their words / to convey meaning.",
      "Thought chunking prevents information overload / for your listeners. / When you rush through sentences / without natural breaks, / your audience struggles to process / what you're saying. / Each chunk should contain / one complete idea / that can stand on its own.",
      "Professional narrators use chunking / to create rhythm and flow. / Notice how each pause / gives weight to the words / that came before it. / The silence between chunks / is just as important / as the words themselves. / This creates a conversational feeling / even when reading formal text."
    ]
  };

  // Use specific sentences if available, otherwise fall back to exercise data
  const practiceChunks = specificExerciseSentences[exercise.title] || 
    (exercise.script_sentences && exercise.script_sentences.length > 0
      ? exercise.script_sentences
      : [exercise.script_text]);
      
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextChunk = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % practiceChunks.length);
  };
  
  const currentChunk = practiceChunks[currentIndex];

  const renderChunkedText = (text) => {
    if (!text) return null;
    const chunks = text.split(' / ');
    
    return chunks.map((chunk, index) => (
      <div key={index} className="flex items-center my-1.5">
        <span className="bg-white/80 px-2 py-1 rounded text-left">
          {chunk.trim()}
        </span>
        {index < chunks.length - 1 && (
          <span className="ml-3 text-purple-600 font-bold text-lg">
            /
          </span>
        )}
      </div>
    ));
  };

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-purple-600" />
          {exercise.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Instructions */}
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <p className="text-purple-900 font-medium mb-2">🧠 Phrase Instructions:</p>
          <p className="text-purple-800 text-sm">{exercise.instructions}</p>
        </div>

        {/* Chunked Text */}
        <div>
          <div className="flex justify-between items-center mb-3">
             <h4 className="font-semibold text-slate-900 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Practice Text (Chunked)
              </h4>
              {practiceChunks.length > 1 && (
                 <Button onClick={nextChunk} size="sm" variant="outline" className="bg-white hover:bg-slate-50">
                    Next Example <SkipForward className="w-4 h-4 ml-2" />
                 </Button>
              )}
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-l-4 border-purple-500 shadow-inner min-h-[8rem] flex items-center justify-center">
            <div className="text-lg leading-relaxed text-slate-900 font-medium">
              {renderChunkedText(currentChunk)}
            </div>
          </div>
        </div>

        {/* Target Duration */}
        {exercise.target_duration && (
          <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 rounded-lg p-3">
            <Clock className="w-4 h-4" />
            <span>Target reading time: {Math.floor(exercise.target_duration / 60)}:{(exercise.target_duration % 60).toString().padStart(2, '0')}</span>
          </div>
        )}

        {/* Phrase Technique */}
        <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
          <h4 className="font-semibold text-pink-900 mb-2">💭 Phrase Reading Technique:</h4>
          <ul className="space-y-1 text-pink-800 text-sm">
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0" />
              <span>Read each chunk as one complete thought</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0" />
              <span>Pause naturally at each slash (/) - don't rush</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0" />
              <span>Let each idea land before moving to the next</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0" />
              <span>Keep it conversational - avoid robotic delivery</span>
            </li>
          </ul>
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
