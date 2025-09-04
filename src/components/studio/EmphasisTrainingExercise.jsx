
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX, ArrowUp, ArrowDown, Clock, Pause, Play, SkipForward } from "lucide-react";

export default function EmphasisTrainingExercise({ exercise }) {
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  
  // Define specific emphasis patterns for each sentence
  const emphasisPatterns = {
    "The dog jumped over the cat": [
      { word: "The", technique: "raise_pitch", icon: ArrowUp, color: "text-purple-600", bg: "bg-purple-100", instruction: "Raise pitch" },
      { word: "dog", technique: "lower_pitch", icon: ArrowDown, color: "text-orange-600", bg: "bg-orange-100", instruction: "Lower pitch" },
      { word: "jumped", technique: "stretch", icon: Clock, color: "text-blue-600", bg: "bg-blue-100", instruction: "Stretch out" },
      { word: "over", technique: "pause_before", icon: Pause, color: "text-green-600", bg: "bg-green-100", instruction: "Pause before" },
      { word: "the", technique: "increase_volume", icon: Volume2, color: "text-red-600", bg: "bg-red-100", instruction: "Increase volume" },
      { word: "cat", technique: "decrease_volume", icon: VolumeX, color: "text-gray-600", bg: "bg-gray-100", instruction: "Lower volume" }
    ],
    "She sells seashells by the seashore": [
        { word: "She", technique: "raise_pitch", icon: ArrowUp, color: "text-purple-600", bg: "bg-purple-100", instruction: "Raise pitch" },
        { word: "sells", technique: "increase_volume", icon: Volume2, color: "text-red-600", bg: "bg-red-100", instruction: "Increase volume" },
        { word: "seashells", technique: "stretch", icon: Clock, color: "text-blue-600", bg: "bg-blue-100", instruction: "Stretch out" },
        { word: "by", technique: "pause_before", icon: Pause, color: "text-green-600", bg: "bg-green-100", instruction: "Pause before" },
        { word: "the", technique: "lower_pitch", icon: ArrowDown, color: "text-orange-600", bg: "bg-orange-100", instruction: "Lower pitch" },
        { word: "seashore", technique: "decrease_volume", icon: VolumeX, color: "text-gray-600", bg: "bg-gray-100", instruction: "Lower volume" }
    ],
    "Never have I ever seen something so beautiful": [
        { word: "Never", technique: "increase_volume", icon: Volume2, color: "text-red-600", bg: "bg-red-100", instruction: "Increase volume" },
        { word: "have", technique: "pause_before", icon: Pause, color: "text-green-600", bg: "bg-green-100", instruction: "Pause before" },
        { word: "I", technique: "raise_pitch", icon: ArrowUp, color: "text-purple-600", bg: "bg-purple-100", instruction: "Raise pitch" },
        { word: "ever", technique: "stretch", icon: Clock, color: "text-blue-600", bg: "bg-blue-100", instruction: "Stretch out" },
        { word: "seen", technique: "lower_pitch", icon: ArrowDown, color: "text-orange-600", bg: "bg-orange-100", instruction: "Lower pitch" },
        { word: "beautiful", technique: "decrease_volume", icon: VolumeX, color: "text-gray-600", bg: "bg-gray-100", instruction: "Lower volume" }
    ]
  };

  // Derive sentences from the patterns defined above
  const sentences = Object.keys(emphasisPatterns);

  const getEmphasisForSentence = (sentence) => {
    if (!sentence) return [];
    return emphasisPatterns[sentence] || [];
  };

  const renderSentenceWithEmphasis = (sentence) => {
    // Add safety checks
    if (!sentence || typeof sentence !== 'string') {
      return <span>No text available</span>;
    }
    
    const emphasisList = getEmphasisForSentence(sentence);
    const words = sentence.split(' ');
    
    return words.map((word, index) => {
      // Find emphasis for this word (case-insensitive)
      const emphasis = emphasisList.find(e => e.word.toLowerCase() === word.toLowerCase());
      
      if (emphasis) {
        const IconComponent = emphasis.icon;
        return (
          <span key={index} className="inline-flex items-center gap-1 mx-1">
            {emphasis.technique === 'pause_before' && (
              <span className="text-green-600 font-bold">| </span>
            )}
            <span className={`px-2 py-1 rounded-lg ${emphasis.bg} ${emphasis.color} font-semibold relative`}>
              {word}
              <IconComponent className="w-3 h-3 absolute -top-1 -right-1" />
            </span>
          </span>
        );
      }
      
      return <span key={index} className="mx-1">{word}</span>;
    });
  };

  const currentSentence = sentences[currentSentenceIndex];
  const currentEmphasisList = getEmphasisForSentence(currentSentence);

  const nextSentence = () => {
    setCurrentSentenceIndex((prev) => 
      prev < sentences.length - 1 ? prev + 1 : 0
    );
  };

  return (
    <Card className="bg-white/95 backdrop-blur-md shadow-xl border border-slate-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2">{exercise.title}</CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-slate-100">
                {exercise.category}
              </Badge>
              <Badge variant="outline">
                {exercise.difficulty}
              </Badge>
            </div>
          </div>
          <div className="text-3xl">🎯</div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Instructions */}
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-2">Instructions:</h4>
          <p className="text-slate-700 text-sm leading-relaxed mb-3">
            {exercise.instructions}
          </p>
          <p className="text-slate-600 text-sm">
            Each word has a specific emphasis technique. Follow the colored indicators and icons to practice different vocal techniques.
          </p>
        </div>

        {/* Emphasis Technique Legend */}
        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-3">Emphasis Techniques:</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="flex items-center gap-2">
              <ArrowUp className="w-4 h-4 text-purple-600" />
              <span className="text-sm">Raise Pitch</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowDown className="w-4 h-4 text-orange-600" />
              <span className="text-sm">Lower Pitch</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span className="text-sm">Stretch Out</span>
            </div>
            <div className="flex items-center gap-2">
              <Pause className="w-4 h-4 text-green-600" />
              <span className="text-sm">Pause Before</span>
            </div>
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-red-600" />
              <span className="text-sm">Increase Volume</span>
            </div>
            <div className="flex items-center gap-2">
              <VolumeX className="w-4 h-4 text-gray-600" />
              <span className="text-sm">Lower Volume</span>
            </div>
          </div>
        </div>

        {/* Sentence Display */}
        <div className="bg-slate-100 rounded-xl p-8 text-center min-h-[8rem] flex items-center justify-center">
          <div className="text-2xl md:text-3xl leading-relaxed">
            {renderSentenceWithEmphasis(currentSentence)}
          </div>
        </div>

        {/* Word-by-Word Breakdown */}
        {currentEmphasisList.length > 0 && (
          <div className="bg-white rounded-lg p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-900 mb-3">Word-by-Word Guide:</h4>
            <div className="space-y-2">
              {currentEmphasisList.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex items-center gap-3 p-2 rounded-md bg-slate-50">
                    <IconComponent className={`w-4 h-4 ${item.color}`} />
                    <span className="font-medium min-w-[4rem]">"{item.word}"</span>
                    <span className="text-slate-600 text-sm">→ {item.instruction}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between pt-4">
          <div className="text-sm text-slate-500">
            Sentence {currentSentenceIndex + 1} of {sentences.length}
          </div>
          <Button onClick={nextSentence} className="flex items-center gap-2">
            <SkipForward className="w-4 h-4" />
            Next Sentence
          </Button>
        </div>

        {/* Tips */}
        {exercise.tips && exercise.tips.length > 0 && (
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h4 className="text-sm font-medium text-blue-900 mb-2">💡 Tips:</h4>
            <ul className="space-y-1">
              {exercise.tips.map((tip, index) => (
                <li key={index} className="text-blue-800 text-sm flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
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
