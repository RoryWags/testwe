import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Palette, Target, RotateCcw, CheckCircle2 } from "lucide-react";

export default function InteractiveAnnotationExercise({ exercise }) {
  const [selectedText, setSelectedText] = useState('');
  const [selectedRange, setSelectedRange] = useState(null);
  const [annotations, setAnnotations] = useState([]);
  const [activeAnnotationType, setActiveAnnotationType] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const annotationTypes = [
    { type: 'emphasize', label: 'Emphasize', color: 'red', description: 'Strong emphasis, louder' },
    { type: 'slow', label: 'Slow Down', color: 'blue', description: 'Reduce pace, be deliberate' },
    { type: 'fast', label: 'Speed Up', color: 'green', description: 'Increase pace, build energy' },
    { type: 'rise', label: 'Inflection Up', color: 'purple', description: 'Rising tone, questioning' },
    { type: 'fall', label: 'Inflection Down', color: 'orange', description: 'Falling tone, conclusive' },
    { type: 'pause', label: 'Pause After', color: 'yellow', description: 'Brief pause after this text' },
    { type: 'softer', label: 'Softer', color: 'gray', description: 'Lower volume, gentler tone' }
  ];

  const getColorClass = (type) => {
    const styles = {
      emphasize: "bg-red-100 text-red-900 border-b-2 border-red-500",
      slow: "bg-blue-100 text-blue-900 border-b-2 border-blue-500",
      fast: "bg-green-100 text-green-900 border-b-2 border-green-500",
      rise: "bg-purple-100 text-purple-900 border-b-2 border-purple-500",
      fall: "bg-orange-100 text-orange-900 border-b-2 border-orange-500",
      pause: "bg-yellow-100 text-yellow-900 border-b-2 border-yellow-500",
      softer: "bg-gray-100 text-gray-700 border-b-2 border-gray-500"
    };
    return styles[type] || "";
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection.toString().trim()) {
      setSelectedText(selection.toString());
      setSelectedRange(selection.getRangeAt(0).cloneRange());
    }
  };

  const addAnnotation = (type) => {
    if (selectedRange && selectedText.trim()) {
      const newAnnotation = {
        id: Date.now(),
        text: selectedText.trim(),
        type: type,
        range: selectedRange
      };
      
      setAnnotations(prev => [...prev, newAnnotation]);
      setSelectedText('');
      setSelectedRange(null);
      window.getSelection().removeAllRanges();
    }
  };

  const removeAnnotation = (id) => {
    setAnnotations(prev => prev.filter(ann => ann.id !== id));
  };

  const clearAllAnnotations = () => {
    setAnnotations([]);
    window.getSelection().removeAllRanges();
  };

  const renderAnnotatedText = () => {
    let text = exercise.script_text;
    let offset = 0;
    
    // Sort annotations by their position in the text
    const sortedAnnotations = [...annotations].sort((a, b) => {
      return text.indexOf(a.text) - text.indexOf(b.text);
    });

    sortedAnnotations.forEach(annotation => {
      const index = text.indexOf(annotation.text, offset);
      if (index !== -1) {
        const beforeText = text.substring(0, index);
        const annotatedText = text.substring(index, index + annotation.text.length);
        const afterText = text.substring(index + annotation.text.length);
        
        text = beforeText + `<span class="annotation ${getColorClass(annotation.type)} px-1 py-0.5 rounded cursor-pointer" data-id="${annotation.id}">${annotatedText}</span>` + afterText;
        offset = index + annotation.text.length;
      }
    });

    return text;
  };

  // Suggested expert annotations for comparison
  const expertSuggestions = [
    { text: "Your story", type: "emphasize" },
    { text: "matters", type: "emphasize" },
    { text: "unique experiences, perspectives, and insights", type: "slow" },
    { text: "world becomes richer", type: "rise" },
    { text: "shame, fear, or the belief", type: "softer" },
    { text: "not interesting enough", type: "softer" },
    { text: "Every human experience", type: "emphasize" },
    { text: "power to inspire", type: "emphasize" },
    { text: "comfort, or transform", type: "slow" },
    { text: "sitting in silence", type: "pause" },
    { text: "robbed of the gift", type: "fall" },
    { text: "meant to hear", type: "fall" }
  ];

  return (
    <Card className="bg-gradient-to-br from-slate-50 via-amber-50 to-orange-50 border-amber-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2 flex items-center gap-2">
              <Target className="w-5 h-5 text-amber-600" />
              {exercise.title}
            </CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">
                {exercise.category}
              </Badge>
              <Badge variant="outline" className="bg-slate-100 text-slate-800">
                {exercise.difficulty}
              </Badge>
              <Badge variant="outline" className="bg-orange-100 text-orange-800">
                Interactive Practice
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
            Your Mission
          </h4>
          <p className="text-slate-700 leading-relaxed">
            {exercise.instructions}
          </p>
        </div>

        {/* Annotation Tools */}
        <div className="bg-white/70 rounded-lg p-4 border border-amber-200">
          <h4 className="font-semibold text-slate-900 mb-3">Annotation Tools</h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
            {annotationTypes.map((type) => (
              <Button
                key={type.type}
                size="sm"
                variant={selectedText ? "default" : "secondary"}
                disabled={!selectedText}
                onClick={() => addAnnotation(type.type)}
                className={`text-xs ${!selectedText ? 'opacity-50' : ''}`}
              >
                <div className={`w-3 h-3 rounded mr-2 ${getColorClass(type.type)}`}></div>
                {type.label}
              </Button>
            ))}
          </div>
          <div className="text-sm text-slate-600 mb-2">
            {selectedText ? (
              <span className="font-medium">Selected: "{selectedText}"</span>
            ) : (
              <span>Highlight text in the passage below, then choose an annotation</span>
            )}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={clearAllAnnotations}>
              <RotateCcw className="w-3 h-3 mr-1" />
              Clear All
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setShowSuggestions(!showSuggestions)}
            >
              <CheckCircle2 className="w-3 h-3 mr-1" />
              {showSuggestions ? 'Hide' : 'Show'} Expert Tips
            </Button>
          </div>
        </div>

        {/* Interactive Text */}
        <div>
          <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Practice Text - Highlight to Annotate
          </h4>
          <div className="bg-white rounded-lg p-6 border-l-4 border-amber-500 shadow-inner">
            <div 
              className="text-lg leading-relaxed font-medium whitespace-pre-wrap select-text cursor-text"
              onMouseUp={handleTextSelection}
              dangerouslySetInnerHTML={{ __html: renderAnnotatedText() }}
            />
          </div>
        </div>

        {/* Current Annotations */}
        {annotations.length > 0 && (
          <div className="bg-amber-50 rounded-lg p-4">
            <h4 className="font-semibold text-amber-900 mb-3">Your Annotations ({annotations.length})</h4>
            <div className="space-y-2">
              {annotations.map((annotation) => (
                <div key={annotation.id} className="flex items-center justify-between bg-white rounded p-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${getColorClass(annotation.type)}`}></div>
                    <span className="font-medium text-sm">"{annotation.text}"</span>
                    <Badge variant="outline" className="text-xs">
                      {annotationTypes.find(t => t.type === annotation.type)?.label}
                    </Badge>
                  </div>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => removeAnnotation(annotation.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    ×
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expert Suggestions */}
        {showSuggestions && (
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="font-semibold text-green-900 mb-3">💡 Expert Suggestions</h4>
            <p className="text-green-800 text-sm mb-3">
              Here are some key phrases a voice coach might annotate. Compare with your choices:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {expertSuggestions.map((suggestion, index) => (
                <div key={index} className="flex items-center gap-2 bg-white rounded p-2">
                  <div className={`w-3 h-3 rounded ${getColorClass(suggestion.type)}`}></div>
                  <span className="text-sm">"{suggestion.text}"</span>
                  <Badge variant="outline" className="text-xs">
                    {annotationTypes.find(t => t.type === suggestion.type)?.label}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}