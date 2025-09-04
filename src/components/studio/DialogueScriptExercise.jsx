
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, User, ArrowRight, ArrowLeft, Target, Lightbulb } from "lucide-react";

export default function DialogueScriptExercise({ exercise }) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);

  const speakerLabelStyles = {
    NARRATOR: 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border-2 border-blue-200',
    ALEX: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-2 border-green-200',
    JESS: 'bg-gradient-to-r from-amber-100 to-orange-100 text-orange-800 border-2 border-orange-200',
  };
  const defaultSpeakerLabelStyle = 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-800 border-2 border-slate-200';

  const lineTextStyles = {
    NARRATOR: 'bg-blue-50 border-blue-500 text-blue-900',
    ALEX: 'bg-green-50 border-green-500 text-green-900',
    JESS: 'bg-amber-50 border-orange-500 text-orange-900',
  };
  const defaultLineTextStyle = 'bg-slate-50 border-slate-500 text-slate-900';
  
  const parseScriptLine = (line) => {
    const [speaker, ...textParts] = line.split('::');
    const text = textParts.join('::');
    return {
      speaker: speaker.trim(),
      text: text.trim()
    };
  };

  // Group script lines by scene
  const groupLinesByScene = () => {
    const scenes = [];
    let currentScene = [];
    let sceneNumber = 1;
    
    exercise.script_sentences.forEach((line) => {
      const parsedLine = parseScriptLine(line);
      
      // Check if this line starts a new scene
      if (parsedLine.text.includes(`Scene ${sceneNumber + 1}:`)) {
        // Save current scene if it has lines
        if (currentScene.length > 0) {
          scenes.push(currentScene);
        }
        // Start new scene
        sceneNumber++;
        currentScene = [];
      }
      
      // Clean scene markers from text
      const cleanText = parsedLine.text.replace(/^Scene \d+:\s*[^.]*\.\s*/, '');
      
      currentScene.push({
        speaker: parsedLine.speaker,
        text: cleanText
      });
    });
    
    // Add the last scene
    if (currentScene.length > 0) {
      scenes.push(currentScene);
    }
    
    return scenes;
  };

  const scenes = groupLinesByScene();
  const currentScene = scenes[currentSceneIndex];
  const totalScenes = scenes.length;
  
  const nextScene = () => {
    if (currentSceneIndex < totalScenes - 1) {
      setCurrentSceneIndex(currentSceneIndex + 1);
    }
  };
  
  const prevScene = () => {
    if (currentSceneIndex > 0) {
      setCurrentSceneIndex(currentSceneIndex - 1);
    }
  };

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
              <Badge className="bg-gradient-to-r from-purple-500 to-violet-600 text-white">
                Scene {currentSceneIndex + 1} of {totalScenes}
              </Badge>
            </div>
          </div>
          <BookOpen className="w-6 h-6 text-slate-400" />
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

        {/* Current Scene Display */}
        <div className="bg-white rounded-xl shadow-sm border-2 border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full"></div>
            Scene {currentSceneIndex + 1}
          </h3>
          
          <div className="space-y-4">
            {currentScene && currentScene.map((line, index) => (
              <div key={index} className="flex items-center gap-4">
                {/* Speaker Label */}
                <div className={`flex items-center justify-center gap-2 px-3 py-2 rounded-full text-sm font-semibold w-32 flex-shrink-0 ${
                  speakerLabelStyles[line.speaker.toUpperCase()] || defaultSpeakerLabelStyle
                }`}>
                  {line.speaker === 'NARRATOR' ? (
                    <>
                      <BookOpen className="w-4 h-4" />
                      NARRATOR
                    </>
                  ) : (
                    <>
                      <User className="w-4 h-4" />
                      {line.speaker}
                    </>
                  )}
                </div>
                
                {/* Line Text */}
                <div className={`flex-1 rounded-lg p-4 border-l-4 ${
                  lineTextStyles[line.speaker.toUpperCase()] || defaultLineTextStyle
                }`}>
                  <p className="text-base leading-relaxed font-medium">
                    {line.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button 
            onClick={prevScene}
            disabled={currentSceneIndex === 0}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous Scene
          </Button>
          
          <Button 
            onClick={nextScene}
            disabled={currentSceneIndex === totalScenes - 1}
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center gap-2"
          >
            Next Scene
            <ArrowRight className="w-4 h-4" />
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
