
import React, { useState, useEffect } from 'react';
import { Exercise } from '@/api/entities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Volume2, Gamepad2, BookOpen, ArrowLeft } from 'lucide-react';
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
            {type === 'game' ? '🎮' : '📖'}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-slate-600 text-sm line-clamp-3">
          {exercise.instructions}
        </p>
        <Link to={createPageUrl(`Studio?exercise=${exercise.id}`)}>
          <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700">
            Start Training
          </Button>
        </Link>
      </CardContent>
    </Card>
  </motion.div>
);

export default function PracticeToneVoice() {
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
      const toneExercises = allExercises.filter(ex => ex.category === 'tone');
      
      // Game types (interactive/challenging exercises) - INCLUDING crescendo_text
      const gameTypes = ['tone_wheel', 'subtext_wheel', 'interactive_annotation', 'crescendo_text', 'emphasis_training'];
      const practiceTypes = ['standard', 'color_coded'];
      
      const gameExercises = toneExercises.filter(ex => gameTypes.includes(ex.type));
      const practiceExercises = toneExercises.filter(ex => practiceTypes.includes(ex.type));
      
      setExercises(toneExercises);
      setGames(gameExercises);
      setPractices(practiceExercises);
    } catch (error) {
      console.error("Error loading tone exercises:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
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
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
              <Volume2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-medium bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent mb-4">
              Tone &amp; Voice Training
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Develop vocal expression and warmth. Learn to convey different emotions and attitudes through your voice.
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
            <Gamepad2 className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-medium text-slate-800">Interactive Games</h2>
            <Badge className="bg-blue-100 text-blue-700">Fun &amp; Engaging</Badge>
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
            <BookOpen className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl font-medium text-slate-800">Reading Practice</h2>
            <Badge className="bg-indigo-100 text-indigo-700">Traditional Training</Badge>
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
            <Volume2 className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-medium">No tone exercises found.</h3>
            <p>Check back later for new training content.</p>
          </div>
        )}
      </div>
    </div>
  );
}
