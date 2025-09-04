import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, ArrowRight, ArrowLeft, Target, Lightbulb, Mic, MicOff } from "lucide-react";

export default function CharacterPitchGame({ exercise }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [pitch, setPitch] = useState(0);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);

  // Define character-specific colors
  const characterColors = {
    'SARAH': 'bg-gradient-to-r from-purple-100 to-violet-100 border-purple-300 text-purple-800',
    'NARRATOR': 'bg-gradient-to-r from-blue-100 to-indigo-100 border-blue-300 text-blue-800',
    'CLIENT': 'bg-gradient-to-r from-green-100 to-emerald-100 border-green-300 text-green-800'
  };

  const parseLine = (line) => {
    // Split on the first occurrence of "::" to separate character from text
    const colonIndex = line.indexOf('::');
    if (colonIndex !== -1) {
      const character = line.substring(0, colonIndex).trim();
      const text = line.substring(colonIndex + 2).trim();
      return { character, text };
    }
    return { character: 'Character', text: line };
  };

  const { character, text } = parseLine(exercise.script_sentences[currentLineIndex]);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new AudioContext();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 2048;
      
      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
      
      source.connect(analyserRef.current);
      setIsListening(true);
      
      const updatePitch = () => {
        if (isListening && analyserRef.current) {
          analyserRef.current.getByteFrequencyData(dataArrayRef.current);
          const average = dataArrayRef.current.reduce((sum, value) => sum + value, 0) / dataArrayRef.current.length;
          setPitch(average * 2);
          requestAnimationFrame(updatePitch);
        }
      };
      updatePitch();
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };

  const stopListening = () => {
    setIsListening(false);
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
  };

  const nextLine = () => {
    if (currentLineIndex < exercise.script_sentences.length - 1) {
      setCurrentLineIndex(currentLineIndex + 1);
    }
  };
  
  const prevLine = () => {
    if (currentLineIndex > 0) {
      setCurrentLineIndex(currentLineIndex - 1);
    }
  };

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Get character-specific styling
  const characterColorClass = characterColors[character.toUpperCase()] || 'bg-gradient-to-r from-amber-100 to-orange-100 border-amber-300 text-amber-800';

  return (
    <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2">{exercise.title}</CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">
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
          {/* Character Name Badge with specific colors */}
          <div className="mb-6">
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 shadow-md ${characterColorClass}`}>
              <span className="text-2xl">👤</span>
              <h3 className="text-2xl font-bold">{character}</h3>
            </div>
          </div>
          
          {/* Dialogue Text */}
          <p className="text-3xl leading-relaxed font-medium text-slate-800 max-w-4xl">
            "{text}"
          </p>

          {isListening && (
            <div className="w-full max-w-md mt-6">
              <div className="relative h-4 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-100"
                  style={{ width: `${(pitch / 300) * 100}%` }} 
                />
              </div>
              <p className="text-center text-sm mt-2 text-slate-600">
                Current Pitch: {pitch > 0 ? `${pitch.toFixed(0)} Hz` : 'Listening...'}
              </p>
            </div>
          )}
        </div>

        {/* Pitch Controls */}
        <div className="flex justify-center gap-4">
          {!isListening ? (
            <Button onClick={startListening} className="bg-green-600 hover:bg-green-700 text-white">
              <Mic className="w-4 h-4 mr-2" />
              Start Pitch Analysis
            </Button>
          ) : (
            <Button onClick={stopListening} variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
              <MicOff className="w-4 h-4 mr-2" />
              Stop Analysis
            </Button>
          )}
        </div>
        
        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button 
            onClick={prevLine}
            disabled={currentLineIndex === 0}
            variant="outline"
          >
             <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Badge variant="outline">
            {currentLineIndex + 1} of {exercise.script_sentences.length}
          </Badge>
          <Button 
            onClick={nextLine}
            disabled={currentLineIndex === exercise.script_sentences.length - 1}
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white"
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
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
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