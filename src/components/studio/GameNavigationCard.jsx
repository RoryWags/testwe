
import React, { useState, useEffect } from 'react';
import { Exercise } from '@/api/entities';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Rocket } from "lucide-react";
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const getCategoryPageInfo = (category) => {
  const map = {
    pace: { pageName: 'PracticePaceTraining', title: 'Pace Training' },
    tone: { pageName: 'PracticeToneVoice', title: 'Tone & Voice' },
    inflection: { pageName: 'PracticeInflectionPitch', title: 'Inflection & Pitch' },
    emotion: { pageName: 'PracticeEmotionalRange', title: 'Emotional Range' },
    dialogue: { pageName: 'PracticeDialogueCharacter', title: 'Dialogue & Character' },
  };
  return map[category] || { pageName: 'PracticeHub', title: 'Practice Hub' };
};

const getOrderedExerciseSequence = (category, exercises) => {
  // Define the same order as used on each training page
  const categoryExercises = exercises.filter(ex => ex.category === category);
  
  switch (category) {
    case 'pace':
      const paceOrder = [
        'Pace Assessment',
        'Rhythm & Beat Training',
        'Pace Training Game',
        'Pace Training: Rapid Fire',
        'Phrase Pacing - Thought Chunking Basics'
      ];
      return categoryExercises.sort((a, b) => {
        const indexA = paceOrder.indexOf(a.title);
        const indexB = paceOrder.indexOf(b.title);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });

    case 'emotion':
      const emotionOrder = [
        'Emotion Word Focus',
        'Dynamic Tone and Text Challenge',
        'Emotional Switch Challenge - Basic'
      ];
      return categoryExercises.sort((a, b) => {
        const indexA = emotionOrder.indexOf(a.title);
        const indexB = emotionOrder.indexOf(b.title);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });

    case 'inflection':
      const inflectionOrder = [
        'Inflection Word Focus',
        'Q & A Practice',
        'Inflection Roller Coaster Challenge',
        'Punctuation Master Challenge'
      ];
      return categoryExercises.sort((a, b) => {
        const indexA = inflectionOrder.indexOf(a.title);
        const indexB = inflectionOrder.indexOf(b.title);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });

    case 'dialogue':
      const dialogueOrder = [
        'Character Voice Training',
        'Simplified Dialogue Practice - Business Edition',
        'Advanced Character Voice Switching - Updated',
        'Game: Character Pitch Analysis'
      ];
      return categoryExercises.sort((a, b) => {
        const indexA = dialogueOrder.indexOf(a.title);
        const indexB = dialogueOrder.indexOf(b.title);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });

    case 'tone':
      // No specific order defined yet, return as-is
      return categoryExercises;

    default:
      return categoryExercises;
  }
};

export default function GameNavigationCard({ exercise, onNextExercise }) {
  const [allExercises, setAllExercises] = useState([]);
  const [nextExercise, setNextExercise] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadExercises = async () => {
      try {
        const exercises = await Exercise.list();
        setAllExercises(exercises);
      } catch (error) {
        console.error("Error loading exercises:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadExercises();
  }, []);

  useEffect(() => {
    if (allExercises.length > 0 && exercise) {
      // Move findNextExercise function inside useEffect
      const findNextExercise = () => {
        // Get the ordered sequence for the current category
        const orderedExercises = getOrderedExerciseSequence(exercise.category, allExercises);
        
        // Find current exercise index in the ordered sequence
        const currentIndex = orderedExercises.findIndex(ex => ex.id === exercise.id);
        
        if (currentIndex !== -1 && currentIndex < orderedExercises.length - 1) {
          // There's a next exercise in the sequence
          setNextExercise(orderedExercises[currentIndex + 1]);
        } else {
          // No next exercise in this category sequence
          setNextExercise(null);
        }
      };

      findNextExercise();
    }
  }, [allExercises, exercise]);

  const handleNextExercise = () => {
    if (nextExercise && onNextExercise) {
      onNextExercise(nextExercise);
    }
  };

  const categoryInfo = getCategoryPageInfo(exercise.category);
  const totalCategoryExercises = allExercises.filter(ex => ex.category === exercise.category).length;

  return (
    <Card className="bg-white/95 backdrop-blur-xl border border-slate-200 shadow-lg rounded-2xl overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 font-bold text-slate-800 text-lg">
          <Rocket className="w-5 h-5 text-emerald-600" />
          Keep Training
        </CardTitle>
        <p className="text-sm text-slate-600 pt-1">
          Ready for more? Continue with the next exercise in {categoryInfo.title}.
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {nextExercise ? (
          <Button
            onClick={handleNextExercise}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-medium py-4 px-4 h-auto min-h-[3rem] whitespace-normal text-left leading-snug"
            disabled={isLoading}
          >
            <ArrowRight className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
            <span className="break-words">Next: {nextExercise.title}</span>
          </Button>
        ) : (
          <div className="text-center py-4">
            <p className="text-sm text-slate-600 mb-4">
              🎉 You've completed this category sequence!
            </p>
            <Link to={createPageUrl(categoryInfo.pageName)}>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium py-4 px-4 h-auto min-h-[3rem]">
                <ArrowLeft className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>Back to {categoryInfo.title}</span>
              </Button>
            </Link>
          </div>
        )}
        
        <div className="mt-4">
          <Link to={createPageUrl(categoryInfo.pageName)}>
            <Button variant="outline" className="w-full border-teal-200 hover:bg-teal-50 py-3 h-auto">
              <ArrowLeft className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>Back to {categoryInfo.title}</span>
            </Button>
          </Link>
        </div>

        {!isLoading && (
          <p className="text-xs text-slate-500 text-center">
            Exercises available in {categoryInfo.title}: {totalCategoryExercises}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
