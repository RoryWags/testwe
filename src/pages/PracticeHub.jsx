
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Timer, Volume2, TrendingUp, Heart, MessageCircle, BookText, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PracticeHub() {
  const categories = [
    {
      id: 'pace',
      title: 'Pace Training',
      description: 'Master speed control and timing',
      icon: Timer,
      color: 'from-green-500 to-emerald-600',
      borderColor: 'border-green-200',
      bgColor: 'from-green-50 to-emerald-50',
      pageName: 'PracticePaceTraining'
    },
    {
      id: 'tone',
      title: 'Tone & Voice',
      description: 'Develop vocal expression and warmth',
      icon: Volume2,
      color: 'from-blue-500 to-indigo-600',
      borderColor: 'border-blue-200',
      bgColor: 'from-blue-50 to-indigo-50',
      pageName: 'PracticeToneVoice'
    },
    {
      id: 'inflection',
      title: 'Inflection & Pitch',
      description: 'Practice rises, falls, and pitch control',
      icon: TrendingUp,
      color: 'from-purple-500 to-violet-600',
      borderColor: 'border-purple-200',
      bgColor: 'from-purple-50 to-violet-50',
      pageName: 'PracticeInflectionPitch'
    },
    {
      id: 'emotion',
      title: 'Emotional Range',
      description: 'Express different feelings and moods',
      icon: Heart,
      color: 'from-pink-500 to-rose-600',
      borderColor: 'border-pink-200',
      bgColor: 'from-pink-50 to-rose-50',
      pageName: 'PracticeEmotionalRange'
    },
    {
      id: 'dialogue',
      title: 'Dialogue & Character',
      description: 'Bring characters and conversations to life',
      icon: MessageCircle,
      color: 'from-amber-500 to-orange-600',
      borderColor: 'border-amber-200',
      bgColor: 'from-amber-50 to-orange-50',
      pageName: 'PracticeDialogueCharacter'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-medium bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-600 bg-clip-text text-transparent mb-4">
            Practice Hub
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Choose your focus area and start training. Each category offers both interactive games and traditional reading practice.
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:// ... keep existing code (grid cols) ...cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              // This is the card that we need to click to get to the studio.
              // We'll give it a special ID if it's the "Descriptive Reading" one,
              // as that is what we'll use for the tutorial flow.
              id={category.id === 'descriptive' ? 'studio-entry-point' : undefined}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={createPageUrl(category.pageName)}>
                <Card className={`h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br ${category.bgColor} border-2 ${category.borderColor} group`}>
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-medium text-slate-800 mb-2">
                      {category.title}
                    </CardTitle>
                    <p className="text-slate-600 text-sm">
                      {category.description}
                    </p>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <Button 
                      className={`w-full bg-gradient-to-r ${category.color} hover:opacity-90 text-white group-hover:scale-105 transition-transform duration-300`}
                    >
                      Start Training
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick Stats or Tips Section */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-200">
            <h3 className="text-2xl font-medium text-slate-800 mb-4">Training Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-medium text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-slate-800">Start with Games</h4>
                  <p className="text-slate-600 text-sm">Interactive games make learning fun and help you understand concepts quickly.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-medium text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-slate-800">Practice Regularly</h4>
                  <p className="text-slate-600 text-sm">Short, frequent sessions are more effective than long, infrequent ones.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-medium text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-slate-800">Record Yourself</h4>
                  <p className="text-slate-600 text-sm">Listen back to your recordings to track improvement and identify areas to work on.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
