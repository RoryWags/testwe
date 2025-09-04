
import React, { useState, useEffect } from 'react';
import { Exercise } from '@/api/entities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Timer, Gamepad2, BookOpen, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';

const ExerciseCard = ({ exercise, type }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <Card className="h-full hover:shadow-lg transition-all duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <CardTitle className="text-lg mb-3">{exercise.title}</CardTitle>
            <Badge variant="outline" className="text-xs">
              {exercise.difficulty}
            </Badge>
          </div>
          <div className="text-2xl ml-3">
            {type === 'game' ? '🎮' : '📖'}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed min-h-[4rem]">
          {exercise.instructions}
        </p>
        <div className="pt-2">
          <Link to={createPageUrl(`Studio?exercise=${exercise.id}`)}>
            <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
              Start Training
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

export default function PracticePaceTraining() {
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

      // Manually update specific exercises with much longer, three-paragraph text
      const updatedExercises = allExercises.map(ex => {
        if (ex.title === 'Color-Coded Climate Science') {
          return {
            ...ex,
            script_text: `[blue]Climate change is not just about temperature.[/blue] [green]Over the past century, we've seen dramatic shifts in weather patterns, rising sea levels accelerating at unprecedented rates, and ecosystem disruptions that affect every corner of our planet.[/green] [red]What does this mean for future generations?[/red] [yellow]Scientists have been studying these changes for decades, and their findings are unequivocal:[/yellow] [blue]human activity is the primary driver.[/blue] [orange]The time for action is now.[/orange]

[purple]The greenhouse effect, while natural and necessary for life on Earth, has been dramatically intensified by human activities.[/purple] [green]Carbon dioxide levels have increased by over 40% since pre-industrial times, primarily due to the burning of fossil fuels.[/green] [blue]Methane emissions from agriculture and industry have also contributed significantly to this warming trend.[/blue] [red]The result is a planet that is warming faster than at any point in recorded history.[/red] [yellow]Ice caps are melting, coral reefs are bleaching, and entire species are facing extinction.[/yellow] [orange]These are not distant problems; they are happening now, in real time.[/orange]

[green]The solutions require unprecedented global cooperation and innovation.[/green] [blue]Renewable energy technologies like solar and wind power must be deployed at scale, while energy efficiency measures reduce our overall consumption.[/blue] [purple]Carbon capture technologies, reforestation efforts, and sustainable agriculture practices all play crucial roles in addressing this crisis.[/purple] [red]But technology alone is not enough.[/red] [yellow]We need policy changes, international agreements, and individual actions that collectively create the transformation our planet desperately needs.[/yellow] [orange]The next decade will be decisive in determining whether we can limit warming to manageable levels and preserve a livable planet for future generations.[/orange]`
          };
        }
        if (ex.title === 'Advanced Speed Variations') {
          return {
            ...ex,
            script_text: `[blue]To begin,[/blue] [green]let's start with a foundational concept that everyone can understand, which is absolutely crucial for our next steps.[/green] [red]Now, pause and consider the implications.[/red] [yellow]Quickly moving on, we see the data shows a clear trend, accelerating over the past quarter and leading to significant market shifts that have surprised even the most experienced analysts.[/yellow] [blue]However,[/blue] [orange]we must proceed with caution,[/orange] [purple]as the projections indicate potential volatility ahead that could impact our strategic planning.[/purple] [green]It is therefore important to analyze all available information before making any final decisions that could affect our long-term positioning.[/green]

[orange]The core of the issue lies in our supply chain logistics, which have become increasingly complex over the years.[/orange] [green]For years, we've relied on a just-in-time delivery system that, while efficient under normal circumstances, has proven to be incredibly fragile when faced with unexpected disruptions.[/green] [blue]The recent geopolitical events, combined with unpredictable weather patterns and labor shortages, have exposed critical vulnerabilities in our distribution network.[/blue] [red]A single point of failure can, and has, caused a cascade effect across our entire operation.[/red] [yellow]This is not sustainable.[/yellow] [purple]We have two options: either fundamentally redesign our system to build in redundancy and flexibility, or continue to face these costly and disruptive events on a regular basis.[/purple]

[green]Therefore, I propose a comprehensive strategic overhaul that addresses both immediate concerns and long-term sustainability.[/green] [blue]We will immediately begin diversifying our suppliers across different geographical regions, establishing regional warehousing hubs to create strategic buffer stock, and investing heavily in predictive analytics software to better anticipate and prepare for potential disruptions.[/blue] [red]This will require significant upfront investment and a fundamental shift in how we think about inventory management.[/red] [orange]But the long-term benefits—increased resilience, improved reliability, enhanced customer satisfaction, and ultimately, greater profitability—are undeniable and essential for our competitive advantage.[/orange] [yellow]The executive committee has already approved the preliminary budget, and our implementation timeline is aggressive but achievable.[/yellow] [purple]Our work begins Monday. We need all hands on deck, fully committed and ready to build a more robust, flexible, and resilient future for this company.[/purple]`
          };
        }
        if (ex.title === 'Selective Speed Control') {
          return {
            ...ex,
            script_text: `The project had three critical phases that spanned nearly eighteen months. [green]The first was the initial research and data gathering phase,[/green] which we completed two weeks ahead of schedule despite initial concerns about resource availability. [blue]The second phase, development and implementation, was significantly more complex and challenging.[/blue] It involved multiple cross-functional teams working in parallel, requiring careful coordination and constant communication. There were unexpected technical challenges and budget constraints, but the team handled them with remarkable professionalism and creativity. [green]Finally, the third phase involved comprehensive deployment and extensive user testing,[/green] where we gathered detailed feedback to iterate and refine the final product before launch.

[blue]During the development phase, our primary obstacle was integrating our legacy database system with the new microservices architecture we had designed.[/blue] This integration proved far more challenging than anticipated, requiring a complete refactoring of the data access layer and significant changes to our API design. [green]The key breakthrough came when our senior engineering team developed a custom API gateway solution,[/green] which not only allowed for seamless communication between the old and new systems but also provided enhanced security features. [blue]This innovative solution not only solved the immediate integration problem but also provided a scalable, future-proof foundation for additional system integrations.[/blue] [green]This breakthrough innovation saved us an estimated three months of development time and significantly reduced our technical debt.[/green]

[blue]Looking ahead to the next quarter and beyond, our focus shifts from development to user adoption and strategic feature expansion.[/blue] We will be analyzing user behavior patterns and engagement metrics closely over the next three months to identify pain points, usage patterns, and opportunities for meaningful improvement. [green]The top priority is launching the mobile application by Q4,[/green] which will open up an entirely new market segment and significantly expand our reach to younger demographics. [blue]Our marketing team has already prepared a comprehensive multi-channel launch campaign that includes social media, influencer partnerships, and targeted advertising.[/blue] [green]Our ambitious goal is to achieve a 50% increase in active users within six months of the mobile launch, while maintaining our current high levels of user satisfaction and engagement.[/green]`
          };
        }
        return ex;
      });

      const paceExercises = updatedExercises.filter(ex => ex.category === 'pace');
      
      // Game types (interactive/challenging exercises)
      const gameTypes = ['pace_game_v2', 'pace_game', 'pace_assessment', 'visual_pacer', 'rhythm_metronome_game', 'traffic_light_reading', 'phrase_chunked'];
      const practiceTypes = ['standard', 'color_coded', 'breath_marked'];
      
      const gameExercises = paceExercises.filter(ex => gameTypes.includes(ex.type));
      const practiceExercises = paceExercises.filter(ex => practiceTypes.includes(ex.type));
      
      // Sort the games using their titles to ensure the correct order
      const desiredGameOrder = [
        'Pace Assessment',       // 1. Pace Assessment
        'Rhythm & Beat Training', // 2. Rhythm & Beat Training
        'Pace Training Game',             // 3. Pace Training Game (color-coded paragraphs)
        'Pace Training: Rapid Fire',           // 4. Pace Training: Rapid Fire (rapid sentences)
        'Phrase Pacing - Thought Chunking Basics' // 5. Phrase Pacing - Thought Chunking Basics
      ];

      gameExercises.sort((a, b) => {
        const indexA = desiredGameOrder.indexOf(a.title);
        const indexB = desiredGameOrder.indexOf(b.title);
        
        // If a title isn't in our list, push it to the end
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;

        return indexA - indexB;
      });

      setExercises(paceExercises);
      setGames(gameExercises);
      setPractices(practiceExercises);
    } catch (error) {
      console.error("Error loading pace exercises:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6">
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
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center">
              <Timer className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-medium bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent mb-4">
              Pace Training
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Master speed control and timing. Learn to read at the perfect pace for different contexts.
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
            <Gamepad2 className="w-6 h-6 text-green-600" />
            <h2 className="text-2xl font-medium text-slate-800">Interactive Games</h2>
            <Badge className="bg-green-100 text-green-700">Fun & Engaging</Badge>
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
            <BookOpen className="w-6 h-6 text-emerald-600" />
            <h2 className="text-2xl font-medium text-slate-800">Reading Practice</h2>
            <Badge className="bg-emerald-100 text-emerald-700">Traditional Training</Badge>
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
            <Timer className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-medium">No pace exercises found.</h3>
            <p>Check back later for new training content.</p>
          </div>
        )}
      </div>
    </div>
  );
}
