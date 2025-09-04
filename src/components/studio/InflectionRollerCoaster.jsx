
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SkipForward, Pause, Play, TrendingUp, TrendingDown } from "lucide-react"; // Added TrendingUp, TrendingDown

const DURATION_S = 12; // 12 seconds for auto-advance
const INTERVAL_MS = 100; // How often to update the progress bar

// Helper function to shuffle an array (Fisher-Yates)
const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

// This function will parse text like "This is a {sample|high} text with a {second|low} highlight."
const parseAndRenderSentence = (sentence) => {
    // Add null/undefined check
    if (!sentence || typeof sentence !== 'string') {
        return <span>No sentence available</span>;
    }

    // Fallback for old data format or sentences without markup
    if (!sentence.includes('{') || !sentence.includes('|')) {
        return <span>{sentence}</span>;
    }

    const regex = /\{([^}]+?)\|([^}]+?)\}/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(sentence)) !== null) {
        // Text before the highlight
        if (match.index > lastIndex) {
            parts.push(<span key={`text-${lastIndex}`}>{sentence.substring(lastIndex, match.index)}</span>);
        }

        // The highlighted text
        const word = match[1];
        const style = match[2];
        let className = "";
        
        // Inflection styles
        if (style === 'high') {
            className = "font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded-md mx-1";
        } else if (style === 'low') {
            className = "font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-md mx-1";
        }
        // Emotion styles (these are explicitly kept based on the outline)
        else if (style === 'happy' || style === 'excited' || style === 'joy') {
            className = "font-bold text-yellow-700 bg-yellow-100 px-2 py-1 rounded-md mx-1";
        } else if (style === 'sad' || style === 'disappointed' || style === 'melancholy') {
            className = "font-bold text-blue-700 bg-blue-100 px-2 py-1 rounded-md mx-1";
        } else if (style === 'angry' || style === 'furious' || style === 'frustrated') {
            className = "font-bold text-red-700 bg-red-100 px-2 py-1 rounded-md mx-1";
        } else if (style === 'anxious' || style === 'worried' || style === 'scared' || style === 'terrified') {
            className = "font-bold text-purple-700 bg-purple-100 px-2 py-1 rounded-md mx-1";
        } else if (style === 'warm' || style === 'grateful' || style === 'calm' || style === 'peaceful') {
            className = "font-bold text-green-700 bg-green-100 px-2 py-1 rounded-md mx-1";
        } else if (style === 'shy' || style === 'embarrassed') {
            className = "font-bold text-pink-700 bg-pink-100 px-2 py-1 rounded-md mx-1";
        }
        
        parts.push(<span key={`match-${match.index}`} className={className}>{word}</span>);
        
        lastIndex = regex.lastIndex;
    }

    // Remaining text after the last highlight
    if (lastIndex < sentence.length) {
        parts.push(<span key={`text-${lastIndex}`}>{sentence.substring(lastIndex)}</span>);
    }

    return <>{parts}</>;
};

export default function InflectionRollerCoaster({ exercise }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false); // Renamed from isAutoAdvancing
    const [progress, setProgress] = useState(100);
    
    const sentenceList = useMemo(() => {
        if (exercise.script_sentences && exercise.script_sentences.length > 0) {
            return shuffleArray([...exercise.script_sentences]);
        }
        return [];
    }, [exercise.script_sentences]);

    const nextSentence = useCallback(() => { // Renamed from handleNext
        if (sentenceList.length > 0) {
            setCurrentIndex((prev) => (prev + 1) % sentenceList.length);
            setProgress(100); // Reset progress on manual next
        }
    }, [sentenceList.length]);

    // Effect to drive the progress bar and auto-advance
    useEffect(() => {
        if (isPaused || sentenceList.length <= 1) return; // Condition updated for isPaused

        const DECREMENT = (100 / (DURATION_S * 1000 / INTERVAL_MS));
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev <= DECREMENT) {
                    nextSentence(); // Use nextSentence here
                    return 100; // Reset for the next slide
                }
                return prev - DECREMENT;
            });
        }, INTERVAL_MS);

        return () => clearInterval(interval);
    }, [isPaused, nextSentence, sentenceList.length]);

    // Effect to reset progress when slide is changed manually or pause is toggled
    useEffect(() => {
        setProgress(100);
    }, [currentIndex, isPaused]); // Updated for isPaused

    // Reset index when the exercise itself changes
    useEffect(() => {
        setCurrentIndex(0);
    }, [exercise.id]);

    // The toggleAutoAdvance function is replaced by inline onClick={() => setIsPaused(!isPaused)}

    if (!exercise || sentenceList.length === 0) {
        return (
            <Card className="bg-white/95 backdrop-blur-md shadow-2xl">
                <CardContent className="p-6">
                    <p className="text-center text-slate-500">No script available for this exercise.</p>
                </CardContent>
            </Card>
        );
    }

    const currentSentence = sentenceList[currentIndex];
    
    return (
        <Card className="bg-white/95 backdrop-blur-md shadow-2xl">
            <CardHeader>
                <CardTitle className="text-xl mb-2">{exercise.title}</CardTitle>
                <p className="text-sm text-slate-600">{exercise.instructions}</p>
            </CardHeader>
            <CardContent className="space-y-8">
                {/* Visual Guide */}
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-8 h-8 text-purple-600" />
                    <div>
                      <p className="font-semibold text-purple-800">Upward Inflection</p>
                      <p className="text-sm text-slate-600">For <span className="p-1 rounded-md bg-purple-100 font-semibold text-purple-700">purple text</span>, raise your pitch.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <TrendingDown className="w-8 h-8 text-orange-600" />
                    <div>
                      <p className="font-semibold text-orange-800">Downward Inflection</p>
                      <p className="text-sm text-slate-600">For <span className="p-1 rounded-md bg-orange-100 font-semibold text-orange-700">orange text</span>, lower your pitch.</p>
                    </div>
                  </div>
                </div>

                {/* Sentence Display */}
                <div className="text-center min-h-[12rem] flex items-center justify-center bg-slate-100 p-8 rounded-lg">
                    <p className="text-3xl font-serif text-slate-800 leading-snug">
                        {parseAndRenderSentence(currentSentence)}
                    </p>
                </div>
                
                {/* Controls */}
                <div className="space-y-4">
                    <Progress value={progress} className="w-full h-2" />
                    <div className="flex justify-between items-center">
                        <Button 
                            variant="ghost" 
                            onClick={() => setIsPaused(!isPaused)}
                        >
                            {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                            {isPaused ? 'Resume Auto' : 'Pause Auto'}
                        </Button>
                        <span className="text-sm text-slate-500">
                            {currentIndex + 1} / {sentenceList.length}
                        </span>
                        <Button onClick={nextSentence}>
                            Next Sentence
                            <SkipForward className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
