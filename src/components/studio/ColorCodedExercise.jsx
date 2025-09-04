
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Palette, Info } from "lucide-react";

export default function ColorCodedExercise({ exercise }) {
  const parseColorCodedText = (text) => {
    if (!text) return [];
    
    // Parse color codes like [blue]text[/blue] and convert to spans
    const colorRegex = /\[(\w+)\](.*?)\[\/\1\]/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = colorRegex.exec(text)) !== null) {
      // Add text before the colored section
      if (match.index > lastIndex) {
        parts.push({
          type: 'normal',
          text: text.slice(lastIndex, match.index)
        });
      }
      
      // Add the colored section
      parts.push({
        type: 'colored',
        color: match[1],
        text: match[2]
      });
      
      lastIndex = match.index + match[0].length;
    }
    
    // Add remaining text
    if (lastIndex < text.length) {
      parts.push({
        type: 'normal',
        text: text.slice(lastIndex)
      });
    }
    
    return parts;
  };

  const getColorStyles = (color) => {
    const styles = {
      red: "bg-red-100 text-red-900 border-b-2 border-red-500 font-semibold", // EMPHASIZE
      blue: "bg-blue-100 text-blue-900 border-b-2 border-blue-500", // SLOW DOWN
      green: "bg-green-100 text-green-900 border-b-2 border-green-500", // SPEED UP
      purple: "bg-purple-100 text-purple-900 border-b-2 border-purple-500 italic", // INFLECTION UP
      orange: "bg-orange-100 text-orange-900 border-b-2 border-orange-500 italic", // INFLECTION DOWN
      yellow: "bg-yellow-100 text-yellow-900 border-b-2 border-yellow-500", // PAUSE
      gray: "bg-gray-100 text-gray-700 border-b-2 border-gray-500 opacity-75", // SOFTER/QUIETER
    };
    return styles[color] || "";
  };

  const coloredParts = parseColorCodedText(exercise.script_text);

  const colorLegend = [
    { color: 'red', label: 'Emphasize', description: 'Strong emphasis, louder' },
    { color: 'blue', label: 'Slow Down', description: 'Reduce pace, be deliberate' },
    { color: 'green', label: 'Speed Up', description: 'Increase pace, build energy' },
    { color: 'purple', label: 'Rise', description: 'Inflection up, questioning tone' },
    { color: 'orange', label: 'Fall', description: 'Inflection down, conclusive tone' },
    { color: 'yellow', label: 'Pause', description: 'Brief pause after this text' },
    { color: 'gray', label: 'Softer', description: 'Lower volume, gentler tone' }
  ];

  return (
    <Card className="bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 border-purple-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2 flex items-center gap-2">
              <Palette className="w-5 h-5 text-purple-600" />
              {exercise.title}
            </CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200">
                {exercise.category}
              </Badge>
              <Badge variant="outline" className="bg-slate-100 text-slate-800">
                {exercise.difficulty}
              </Badge>
              <Badge variant="outline" className="bg-blue-100 text-blue-800">
                Color-Coded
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
            <Info className="w-4 h-4" />
            Performance Instructions
          </h4>
          <p className="text-slate-700 leading-relaxed">
            {exercise.instructions}
          </p>
        </div>

        {/* Color Legend */}
        <div className="bg-white/70 rounded-lg p-4 border border-purple-200">
          <h4 className="font-semibold text-slate-900 mb-3">Color Guide</h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {colorLegend.map((item) => (
              <div key={item.color} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded border-2 ${getColorStyles(item.color)}`}></div>
                <div>
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="text-xs text-slate-600">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Color-Coded Script */}
        <div>
          <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Performance Script
          </h4>
          <div className="bg-white rounded-lg p-6 border-l-4 border-purple-500 shadow-inner">
            <div className="text-lg leading-relaxed font-medium whitespace-pre-wrap">
              {coloredParts.map((part, index) => {
                if (part.type === 'normal') {
                  return (
                    <span key={index} className="text-slate-800">
                      {part.text}
                    </span>
                  );
                } else {
                  return (
                    <span
                      key={index}
                      className={`px-1 py-0.5 rounded ${getColorStyles(part.color)} transition-all duration-200 hover:scale-105`}
                    >
                      {part.text}
                    </span>
                  );
                }
              })}
            </div>
          </div>
        </div>

        {/* Tips */}
        {exercise.tips && exercise.tips.length > 0 && (
          <div className="bg-purple-50 rounded-lg p-4">
            <h4 className="font-semibold text-purple-900 mb-3">💡 Performance Tips</h4>
            <ul className="space-y-2">
              {exercise.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-purple-800">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
