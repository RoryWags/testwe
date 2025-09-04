import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, RotateCcw, Trophy, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PunctuationMasterGame({ exercise }) {
  const [currentSentence, setCurrentSentence] = useState('');
  const [processedSentence, setProcessedSentence] = useState([]);
  const [completedSentences, setCompletedSentences] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [showTransition, setShowTransition] = useState(false);

  const gameSentences = exercise.script_sentences || [
    "Wait... did you hear that noise upstairs?",
    "Fantastic! We've finally achieved our goal after years of hard work!",
    "I wonder if she'll remember what happened that night.",
    "Stop right there! Don't take another step forward!",
    "The package arrived early this morning, but who sent it?",
    "Amazing work, everyone! This is exactly what we hoped for!",
    "She whispered softly, 'The secret is hidden in the old oak tree.'",
    "What if... what if we're completely wrong about everything?",
    "Hurry up! The train leaves in exactly five minutes!",
    "The letter began: 'My dearest friend, I have wonderful news to share.'"
  ];

  const punctuationRules = {
    '.': { pause: 'long', emphasis: 'drop', size: 'text-2xl', color: 'text-blue-500', name: 'Period' },
    '!': { pause: 'short', emphasis: 'strong', size: 'text-4xl', color: 'text-red-500', name: 'Exclamation' },
    '?': { pause: 'medium', emphasis: 'rise', size: 'text-3xl', color: 'text-purple-500', name: 'Question' },
    ',': { pause: 'brief', emphasis: 'slight', size: 'text-xl', color: 'text-green-500', name: 'Comma' },
    ':': { pause: 'medium', emphasis: 'anticipate', size: 'text-2xl', color: 'text-orange-500', name: 'Colon' },
    ';': { pause: 'medium', emphasis: 'link', size: 'text-xl', color: 'text-indigo-500', name: 'Semicolon' },
    '...': { pause: 'dramatic', emphasis: 'trail', size: 'text-3xl', color: 'text-gray-500', name: 'Ellipsis' }
  };

  const processSentence = (sentence) => {
    const tokens = [];
    let currentWord = '';
    
    for (let i = 0; i < sentence.length; i++) {
      const char = sentence[i];
      
      if (char === '.' && sentence[i + 1] === '.' && sentence[i + 2] === '.') {
        if (currentWord.trim()) {
          tokens.push({ type: 'word', content: currentWord.trim() });
          currentWord = '';
        }
        tokens.push({ type: 'punctuation', content: '...', rules: punctuationRules['...'] });
        i += 2; // Skip the next two dots
      } else if (punctuationRules[char]) {
        if (currentWord.trim()) {
          tokens.push({ type: 'word', content: currentWord.trim() });
          currentWord = '';
        }
        tokens.push({ type: 'punctuation', content: char, rules: punctuationRules[char] });
      } else if (char === ' ') {
        if (currentWord.trim()) {
          tokens.push({ type: 'word', content: currentWord.trim() });
          currentWord = '';
        }
        tokens.push({ type: 'space', content: ' ' });
      } else {
        currentWord += char;
      }
    }
    
    if (currentWord.trim()) {
      tokens.push({ type: 'word', content: currentWord.trim() });
    }
    
    return tokens;
  };

  const generateNewRound = () => {
    const randomSentence = gameSentences[Math.floor(Math.random() * gameSentences.length)];
    setCurrentSentence(randomSentence);
    setProcessedSentence(processSentence(randomSentence));
  };

  const startGame = () => {
    setIsGameActive(true);
    setCompletedSentences(0);
    generateNewRound();
  };

  const nextSentence = () => {
    setShowTransition(true);
    setCompletedSentences(prev => prev + 1);
    
    setTimeout(() => {
      setShowTransition(false);
      generateNewRound();
    }, 1500);
  };

  const resetGame = () => {
    setIsGameActive(false);
    setCompletedSentences(0);
    setShowTransition(false);
  };

  if (!isGameActive) {
    return (
      <Card className="bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 border-2 border-yellow-200">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center gap-2">
            <Zap className="w-6 h-6 text-yellow-500" />
            Punctuation Master
          </CardTitle>
          <p className="text-slate-600 mt-2">
            Master the art of expressive punctuation reading
          </p>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="bg-white/70 rounded-lg p-4">
            <h3 className="font-semibold mb-2">How to Play:</h3>
            <ul className="text-sm space-y-1 text-left">
              <li>• Read sentences with exaggerated punctuation marks</li>
              <li>• Bigger punctuation = more emphasis needed</li>
              <li>• Follow the pause and tone guidance for each mark</li>
              <li>• Practice makes perfect punctuation!</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
            {Object.entries(punctuationRules).map(([punct, rules]) => (
              <div key={punct} className="bg-white/50 rounded p-2">
                <span className={`${rules.size} ${rules.color} font-bold`}>{punct}</span>
                <div className="text-slate-600">{rules.name}</div>
                <div className="text-slate-500">{rules.pause} pause</div>
              </div>
            ))}
          </div>
          <Button 
            onClick={startGame}
            className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white px-8 py-3"
            size="lg"
          >
            <Zap className="w-5 h-5 mr-2" />
            Start Punctuation Master
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (showTransition) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <Card className="bg-gradient-to-r from-green-100 to-emerald-100 border-green-200">
          <CardContent className="p-8">
            <Trophy className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-800 mb-2">Punctuation Perfection!</h2>
            <p className="text-green-700 mb-4">You've mastered {completedSentences} sentence{completedSentences !== 1 ? 's' : ''}</p>
            <p className="text-sm text-green-600">Next challenge loading...</p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Game Header */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
        <CardContent className="p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-yellow-500" />
              <span className="font-semibold">Punctuation Master</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <span className="text-slate-600">Mastered: </span>
                <span className="font-bold text-orange-600">{completedSentences}</span>
              </div>
              <Button onClick={resetGame} variant="outline" size="sm">
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <h3 className="font-semibold text-blue-800 mb-2">Reading Guide:</h3>
          <div className="text-sm text-blue-700 space-y-1">
            <p>• <strong>Bigger punctuation</strong> = more emphasis and pause</p>
            <p>• <strong>Colors indicate</strong> the type of expression needed</p>
            <p>• <strong>Read dramatically</strong> - exaggerate the punctuation!</p>
          </div>
        </CardContent>
      </Card>

      {/* Main Game Area */}
      <Card className="bg-white border-2 border-yellow-200">
        <CardHeader className="text-center">
          <CardTitle className="text-lg text-slate-700">Read with dramatic punctuation:</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Enhanced Sentence Display */}
          <div className="text-center">
            <div className="bg-slate-50 rounded-lg p-8 border-l-4 border-yellow-400 line-height-relaxed">
              <div className="text-xl leading-loose">
                {processedSentence.map((token, index) => {
                  if (token.type === 'word') {
                    return (
                      <span key={index} className="text-slate-900 font-medium">
                        {token.content}
                      </span>
                    );
                  } else if (token.type === 'punctuation') {
                    return (
                      <motion.span
                        key={index}
                        initial={{ scale: 1 }}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className={`${token.rules.size} ${token.rules.color} font-bold mx-1 inline-block`}
                        title={`${token.rules.name}: ${token.rules.pause} pause, ${token.rules.emphasis} emphasis`}
                      >
                        {token.content}
                      </motion.span>
                    );
                  } else {
                    return <span key={index}>{token.content}</span>;
                  }
                })}
              </div>
            </div>
          </div>

          {/* Punctuation Guide */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(punctuationRules).map(([punct, rules]) => (
              <div key={punct} className="bg-slate-50 rounded-lg p-3 text-center border">
                <div className={`${rules.size} ${rules.color} font-bold mb-1`}>{punct}</div>
                <div className="text-xs text-slate-600">{rules.name}</div>
                <div className="text-xs text-slate-500">{rules.pause} pause</div>
                <div className="text-xs text-slate-500">{rules.emphasis}</div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="text-center">
            <Button onClick={nextSentence} size="lg" className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700">
              Next Sentence
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}