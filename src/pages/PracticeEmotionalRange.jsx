
import React, { useState, useEffect } from 'react';
import { Exercise } from '@/api/entities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Gamepad2, BookOpen, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';

const ExerciseCard = ({ exercise, type }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <Card className="h-full hover:shadow-lg transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{exercise.title}</CardTitle>
            <Badge variant="outline" className="mt-2">
              {exercise.difficulty}
            </Badge>
          </div>
          <div className="text-2xl">
            {type === 'game' ? '💕' : '📖'}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-slate-600 text-sm line-clamp-3">
          {exercise.instructions}
        </p>
        <Link to={createPageUrl(`Studio?exercise=${exercise.id}`)}>
          <Button className="w-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700">
            Start Training
          </Button>
        </Link>
      </CardContent>
    </Card>
  </motion.div>
);

export default function PracticeEmotionalRange() {
  const [exercises, setExercises] = useState([]);
  const [games, setGames] = useState([]);
  const [practices, setPractices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = async () => {
    setIsLoading(true);
    try {
      const allExercises = await Exercise.list();
      const emotionExercises = allExercises.filter(ex => ex.category === 'emotion');
      
      // Game types (interactive/challenging exercises)
      const gameTypes = ['emotion_switch_game', 'tone_wheel', 'inflection_rollercoaster'];
      const practiceTypes = ['standard', 'color_coded'];
      
      const gameExercises = emotionExercises.filter(ex => gameTypes.includes(ex.type));
      const practiceExercises = emotionExercises.filter(ex => practiceTypes.includes(ex.type));
      
      // Sort games in the desired order
      const desiredGameOrder = [
        'Emotion Word Focus',
        'Dynamic Tone and Text Challenge',
        'Emotional Switch Challenge - Basic'
      ];

      gameExercises.sort((a, b) => {
        const indexA = desiredGameOrder.indexOf(a.title);
        const indexB = desiredGameOrder.indexOf(b.title);
        
        // If a title isn't in our list, push it to the end
        // This ensures unlisted games still appear, but after the ordered ones
        if (indexA === -1 && indexB === -1) return 0; // Both not found, keep relative order
        if (indexA === -1) return 1; // a not found, b is, push a to end
        if (indexB === -1) return -1; // b not found, a is, push b to end
        
        return indexA - indexB; // Sort by their order in desiredGameOrder
      });
      
      setExercises(emotionExercises);
      setGames(gameExercises);
      setPractices(practiceExercises);
    } catch (error) {
      console.error("Error loading emotion exercises:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <Link to={createPageUrl('PracticeHub')}>
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Hub
              </Button>
            </Link>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 flex items-center justify-center">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-medium bg-gradient-to-r from-pink-700 to-rose-600 bg-clip-text text-transparent mb-4">
              Emotional Range Training
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Express different feelings and moods through your voice. Learn to convey authentic emotions in your narration.
            </p>
          </div>
        </motion.div>

        {/* Games Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Gamepad2 className="w-6 h-6 text-pink-600" />
            <h2 className="text-2xl font-medium text-slate-800">Interactive Games</h2>
            <Badge className="bg-pink-100 text-pink-700">Fun & Engaging</Badge>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(3).fill(0).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-4"></div>
                    <div className="h-3 bg-slate-200 rounded mb-2"></div>
                    <div className="h-8 bg-slate-200 rounded mt-6"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map(exercise => (
                <ExerciseCard key={exercise.id} exercise={exercise} type="game" />
              ))}
            </div>
          )}
        </motion.div>

        {/* Practice Readings Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-6 h-6 text-rose-600" />
            <h2 className="text-2xl font-medium text-slate-800">Reading Practice</h2>
            <Badge className="bg-rose-100 text-rose-700">Traditional Training</Badge>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(3).fill(0).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-4"></div>
                    <div className="h-3 bg-slate-200 rounded mb-2"></div>
                    <div className="h-8 bg-slate-200 rounded mt-6"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {practices.map(exercise => (
                <ExerciseCard key={exercise.id} exercise={exercise} type="practice" />
              ))}
            </div>
          )}
        </motion.div>

        {exercises.length === 0 && !isLoading && (
          <div className="text-center py-12 text-slate-500">
            <Heart className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-medium">No emotion exercises found.</h3>
            <p>Check back later for new training content.</p>
          </div>
        )}
      </div>
    </div>
  );
}
