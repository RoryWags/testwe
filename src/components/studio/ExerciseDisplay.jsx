
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ColorCodedExercise from './ColorCodedExercise';
import InteractiveAnnotationExercise from './InteractiveAnnotationExercise';
import ToneWheelExercise from './ToneWheelExercise';
import VisualPacerExercise from './VisualPacerExercise';
import PhraseChunkedExercise from './PhraseChunkedExercise';
import PaceAssessmentExercise from './PaceAssessmentExercise';
import PaceGameExercise from './PaceGameExercise';
import PaceGameV2Exercise from './PaceGameV2Exercise';
import EmotionSwitchGame from './EmotionSwitchGame';
import RhythmMetronomeGame from './RhythmMetronomeGame';
import PunctuationMasterGame from './PunctuationMasterGame';
import InflectionRollerCoaster from './InflectionRollerCoaster';
import TrafficLightReading from './TrafficLightReading';
import QuestionAnswerExercise from './QuestionAnswerExercise';
import CharacterVoiceExercise from './CharacterVoiceExercise';
import DialogueScriptExercise from './DialogueScriptExercise';
import CharacterPitchGame from './games/CharacterPitchGame';
import CrescendoTextExercise from './CrescendoTextExercise';
import EmphasisTrainingExercise from './EmphasisTrainingExercise';

export default function ExerciseDisplay({ exercise }) {
  const renderExerciseContent = () => {
    switch (exercise.type) {
      case 'color_coded':
        return <ColorCodedExercise exercise={exercise} />;
      case 'interactive_annotation':
        return <InteractiveAnnotationExercise exercise={exercise} />;
      case 'tone_wheel':
        return <ToneWheelExercise exercise={exercise} />;
      case 'visual_pacer':
        return <VisualPacerExercise exercise={exercise} />;
      case 'phrase_chunked':
        return <PhraseChunkedExercise exercise={exercise} />;
      case 'pace_assessment':
        return <PaceAssessmentExercise exercise={exercise} />;
      case 'pace_game':
        return <PaceGameExercise exercise={exercise} />;
      case 'pace_game_v2':
        return <PaceGameV2Exercise exercise={exercise} />;
      case 'emotion_switch_game':
        return <EmotionSwitchGame exercise={exercise} />;
      case 'rhythm_metronome_game':
        return <RhythmMetronomeGame exercise={exercise} />;
      case 'punctuation_master_game':
        return <PunctuationMasterGame exercise={exercise} />;
      case 'inflection_rollercoaster':
        return <InflectionRollerCoaster exercise={exercise} />;
      case 'traffic_light_reading':
        return <TrafficLightReading exercise={exercise} />;
      case 'question_and_answer':
        return <QuestionAnswerExercise exercise={exercise} />;
      case 'character_voice_practice':
        return <CharacterVoiceExercise exercise={exercise} />;
      case 'dialogue_script':
        return <DialogueScriptExercise exercise={exercise} />;
      case 'character_pitch_game':
        return <CharacterPitchGame exercise={exercise} />;
      case 'crescendo_text':
        return <CrescendoTextExercise exercise={exercise} />;
      case 'emphasis_training':
        return <EmphasisTrainingExercise exercise={exercise} />;
      default:
        // Standard text display
        return (
          <Card className="bg-white/95 backdrop-blur-sm border border-slate-200 shadow-lg">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl text-slate-800 mb-2 font-medium">{exercise.title}</CardTitle>
                  <div className="flex gap-2">
                    <Badge>{exercise.category}</Badge>
                    <Badge variant="secondary">{exercise.difficulty}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <h3 className="text-lg font-medium text-slate-700 mb-2">Instructions:</h3>
                <p className="text-slate-600 leading-relaxed">{exercise.instructions}</p>
              </div>
              
              {exercise.script_text && (
                <div className="bg-slate-50 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-slate-700 mb-3">Text to Read:</h3>
                  <div className="prose max-w-none">
                    <p className="text-lg leading-relaxed text-slate-800">
                      {exercise.script_text}
                    </p>
                  </div>
                </div>
              )}

              {exercise.tips && exercise.tips.length > 0 && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">💡 Tips:</h4>
                  <ul className="space-y-1">
                    {exercise.tips.map((tip, index) => (
                      <li key={index} className="text-blue-800 text-sm flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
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
  };

  return renderExerciseContent();
}
