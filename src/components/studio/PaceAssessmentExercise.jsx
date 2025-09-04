
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Square, Timer, BarChart2, AlertTriangle, BookText, Target } from "lucide-react";

// Check for SpeechRecognition API vendor prefixes
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export default function PaceAssessmentExercise({ exercise }) {
  const DURATION = 90; // 90 seconds
  const [timer, setTimer] = useState(DURATION); // Renamed from elapsedTime, now a countdown
  const [isRecording, setIsRecording] = useState(false); // Renamed from isAssessing
  const [transcript, setTranscript] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [finalWpm, setFinalWpm] = useState(null);
  const [error, setError] = useState(null);

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!SpeechRecognition) {
      setError("Speech recognition is not supported by your browser. Please try Google Chrome or Edge.");
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    const recognition = recognitionRef.current;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      setTranscript(prev => prev + finalTranscript);
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError("Microphone access denied. Please allow microphone permissions in your browser settings.");
      } else {
        setError(`Speech recognition error: ${event.error}`);
      }
      setIsRecording(false); // Use new state variable
    };

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isRecording) { // Use new state variable
      const currentWords = transcript.trim().split(/\s+/).filter(Boolean).length;
      setWordCount(currentWords);
      const currentElapsedTime = DURATION - timer; // Calculate elapsed time from countdown timer
      if (currentElapsedTime > 0) {
        setWpm(Math.round((currentWords / currentElapsedTime) * 60));
      }
    }
  }, [transcript, timer, isRecording]); // Changed dependencies
  
  useEffect(() => {
    // This effect now triggers when recording stops or timer runs out, and finalWpm hasn't been set.
    if (!isRecording && timer < DURATION && finalWpm === null) { // Use new state variable; timer < DURATION implies some time has passed
      const finalWords = transcript.trim().split(/\s+/).filter(Boolean).length;
      const finalTime = DURATION - timer; // Calculate final elapsed time
      if (finalWords > 0 && finalTime > 0) {
        setFinalWpm(Math.round((finalWords / finalTime) * 60));
      } else {
        setFinalWpm(0);
      }
    }
  }, [isRecording, timer, transcript, finalWpm]); // Changed dependencies

  const startRecording = async () => { // Renamed and added async
    if (error && error.includes("permissions")) return; 

    setTranscript('');
    setWordCount(0);
    setTimer(DURATION); // Reset timer to full duration
    setWpm(0);
    setFinalWpm(null);
    setError(null);
    setIsRecording(true); // Use new state variable

    if (recognitionRef.current) {
      recognitionRef.current.start();
    }

    timerRef.current = setInterval(() => {
      setTimer(prevTime => { // Use new state variable
        if (prevTime <= 1) { // Stop when timer reaches 0
          stopRecording(); // Use new function name
          return 0;
        }
        return prevTime - 1; // Countdown
      });
    }, 1000);
  };

  const stopRecording = () => { // Renamed
    setIsRecording(false); // Use new state variable
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };
  
  const formatTime = (seconds) => {
    // This function will now receive elapsed time (DURATION - timer)
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  const getPaceFeedback = (pace) => {
    if (pace === null) return null;
    if (pace < 130) return { text: "Very slow pace. Good for thoughtful, dramatic reads.", color: "text-blue-600" };
    if (pace <= 150) return { text: "Relaxed, conversational pace. Excellent for audiobooks.", color: "text-green-600" };
    if (pace <= 180) return { text: "Energetic, engaging pace. Great for presentations and podcasts.", color: "text-green-700" };
    if (pace <= 200) return { text: "Fast pace. Common for news broadcasting and high-energy ads.", color: "text-amber-600" };
    return { text: "Very fast pace. Can be difficult for listeners to follow.", color: "text-red-600" };
  };

  const paceGuidelines = [
    { range: "< 130 WPM", description: "Slow & Deliberate. Good for dramatic or thoughtful reads.", color: "text-blue-600" },
    { range: "130-150 WPM", description: "Conversational. Ideal for audiobooks and relaxed podcasts.", color: "text-green-600" },
    { range: "150-180 WPM", description: "Energetic & Engaging. The sweet spot for presentations and narration.", color: "text-green-700" },
    { range: "180-200 WPM", description: "Fast-Paced. Common for broadcasting and high-energy ads.", color: "text-amber-600" },
    { range: "> 200 WPM", description: "Very Fast. Often difficult for listeners to follow comfortably.", color: "text-red-600" }
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl mb-2">Pace Assessment</CardTitle>
          <p className="text-slate-600">Measure your natural speaking pace.</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Instructions
            </h4>
            <p className="text-slate-700 leading-relaxed">
              Read the text below at your natural conversational pace. If you stumble on a word, don't worry—just continue reading onward. The goal is to measure your comfortable reading speed.
            </p>
          </div>
          <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-blue-500 max-h-64 overflow-y-auto">
            <h4 className="font-semibold text-slate-800 mb-3">Text to Read:</h4>
            <p className="whitespace-pre-wrap text-base leading-relaxed text-slate-800">{exercise.script_text}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white">
        <CardContent className="p-6">
          {error && (
            <div className="mb-4 p-4 bg-red-800/50 border border-red-500 rounded-lg flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-red-300" />
              <p className="text-red-200">{error}</p>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-6">
            <div>
              <p className="text-sm text-slate-400">Time Left</p>
              <p className="text-4xl font-mono">{formatTime(timer)}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Words</p>
              <p className="text-4xl font-mono">{wordCount}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Live WPM</p>
              <p className="text-4xl font-mono">{wpm}</p>
            </div>
          </div>
          <div className="flex justify-center">
            {!isRecording ? ( // Use new state variable
              <Button onClick={startRecording} size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-6"> {/* Use new function name */}
                <Mic className="w-5 h-5 mr-3" />
                {finalWpm !== null ? 'Start New Assessment' : 'Start Assessment'}
              </Button>
            ) : (
              <Button onClick={stopRecording} size="lg" variant="destructive" className="text-lg px-8 py-6"> {/* Use new function name */}
                <Square className="w-5 h-5 mr-3" />
                Stop Assessment
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      
      {finalWpm !== null && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5" />
              Assessment Complete
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-slate-600">Your average speaking pace was:</p>
            <p className="text-6xl font-bold text-blue-600">{finalWpm} WPM</p>
            <p className={`font-semibold text-lg ${getPaceFeedback(finalWpm)?.color || ''}`}>
              {getPaceFeedback(finalWpm)?.text}
            </p>
            <div className="p-4 bg-slate-100 rounded-lg">
              <h4 className="font-semibold mb-2">Final Transcript:</h4>
              <p className="text-left text-sm text-slate-700 max-h-32 overflow-y-auto">
                {transcript || "No speech was detected."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookText className="w-5 h-5 text-blue-600" />
            Pacing Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {paceGuidelines.map((guideline) => (
              <li key={guideline.range} className="flex items-center gap-4">
                <span className={`font-bold w-28 text-left ${guideline.color}`}>
                  {guideline.range}
                </span>
                <span className="text-slate-700">{guideline.description}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
