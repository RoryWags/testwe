
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, RotateCcw, Volume2 } from "lucide-react";

export default function RhythmMetronomeGame({ exercise }) {
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [showText, setShowText] = useState(false);
  
  const beatIntervalRef = useRef(null);
  const audioContextRef = useRef(null);
  const sentences = exercise.script_sentences || [exercise.script_text];
  
  const MIN_BPM = 100;
  const MAX_BPM = 200;

  // Current sentence based on sentence index
  const currentSentence = sentences[currentSentenceIndex];

  useEffect(() => {
    // Initialize audio context
    audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    
    return () => {
      if (beatIntervalRef.current) clearInterval(beatIntervalRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  const playBeep = () => {
    if (!audioContextRef.current) return;
    
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContextRef.current.currentTime);
    gainNode.gain.setValueAtTime(volume * 0.3, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + 0.1);
    
    oscillator.start();
    oscillator.stop(audioContextRef.current.currentTime + 0.1);
  };

  const startMetronome = () => {
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    
    setIsPlaying(true);
    setShowText(true);
    
    // Start the beat interval
    const beatInterval = 60000 / bpm;
    beatIntervalRef.current = setInterval(() => {
      playBeep();
    }, beatInterval);
  };

  const stopMetronome = () => {
    setIsPlaying(false);
    setShowText(false);
    if (beatIntervalRef.current) {
      clearInterval(beatIntervalRef.current);
      beatIntervalRef.current = null;
    }
  };

  const resetMetronome = () => {
    stopMetronome();
    setCurrentSentenceIndex(0);
  };

  const nextSentence = () => {
    if (currentSentenceIndex < sentences.length - 1) {
      setCurrentSentenceIndex(prev => prev + 1);
    } else {
      setCurrentSentenceIndex(0); // Loop back to start
    }
  };

  const handleBpmChange = (value) => {
    const newBpm = Math.max(MIN_BPM, Math.min(MAX_BPM, value[0]));
    setBpm(newBpm);
    
    if (isPlaying) {
      stopMetronome();
      // Use a timeout to ensure state updates before restarting
      setTimeout(() => startMetronome(), 100);
    }
  };

  const increaseBpm = () => {
    const newBpm = Math.min(MAX_BPM, bpm + 10);
    setBpm(newBpm);
    if (isPlaying) {
      stopMetronome();
      setTimeout(() => startMetronome(), 100);
    }
  };

  const decreaseBpm = () => {
    const newBpm = Math.max(MIN_BPM, bpm - 10);
    setBpm(newBpm);
    if (isPlaying) {
      stopMetronome();
      setTimeout(() => startMetronome(), 100);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-indigo-100 border-purple-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2">{exercise.title}</CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200">
                {exercise.category}
              </Badge>
              <Badge variant="outline">
                {exercise.difficulty}
              </Badge>
            </div>
          </div>
          <div className="text-3xl">🥁</div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Instructions */}
        <div className="bg-white/70 rounded-lg p-4">
          <h4 className="font-semibold text-slate-900 mb-2">Instructions:</h4>
          <p className="text-slate-700 text-sm leading-relaxed">
            {exercise.instructions}
          </p>
          <p className="text-slate-600 text-xs mt-2">
            Use the "Next Sentence" button to advance through the text at your own pace.
          </p>
        </div>

        {/* BPM Controls */}
        <div className="bg-white/70 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-slate-900">Tempo Control</h4>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={decreaseBpm}>-10</Button>
              <div className="text-2xl font-bold text-purple-700 px-4">
                {bpm} BPM
              </div>
              <Button size="sm" variant="outline" onClick={increaseBpm}>+10</Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <Slider
              value={[bpm]}
              onValueChange={handleBpmChange}
              min={MIN_BPM}
              max={MAX_BPM}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>Minimum: {MIN_BPM} BPM</span>
              <span>Maximum: {MAX_BPM} BPM</span>
            </div>
          </div>
        </div>

        {/* Volume Control */}
        <div className="bg-white/70 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Volume2 className="w-4 h-4 text-slate-600" />
            <Slider
              value={[volume]}
              onValueChange={([value]) => setVolume(value)}
              max={1}
              min={0}
              step={0.1}
              className="flex-1"
            />
            <span className="text-sm text-slate-600 w-10">{Math.round(volume * 100)}%</span>
          </div>
        </div>

        {/* Text Display */}
        {showText && currentSentence && (
          <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-lg p-6 border-l-4 border-purple-500">
            <div className="text-center">
              <div className="flex justify-between items-center mb-4">
                <div className="text-sm text-purple-600">
                  Sentence {currentSentenceIndex + 1} of {sentences.length}
                </div>
                <Button 
                  onClick={nextSentence}
                  size="sm"
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  Next Sentence
                </Button>
              </div>
              <p className="text-lg font-medium text-slate-800 leading-relaxed">
                {currentSentence}
              </p>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex justify-center gap-3">
          {!isPlaying ? (
            <Button 
              onClick={startMetronome}
              size="lg"
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Metronome
            </Button>
          ) : (
            <Button 
              onClick={stopMetronome}
              size="lg"
              variant="outline"
              className="border-purple-600 text-purple-600 hover:bg-purple-50"
            >
              <Pause className="w-5 h-5 mr-2" />
              Stop
            </Button>
          )}
          
          <Button 
            onClick={resetMetronome}
            size="lg"
            variant="outline"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset
          </Button>
        </div>

        {/* Tips */}
        {exercise.tips && exercise.tips.length > 0 && (
          <div className="bg-indigo-50 rounded-lg p-4">
            <h4 className="font-semibold text-indigo-900 mb-2">💡 Tips:</h4>
            <ul className="space-y-1">
              {exercise.tips.map((tip, index) => (
                <li key={index} className="text-indigo-800 text-sm flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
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
