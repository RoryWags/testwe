import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Mic, Square, Play, Pause, RotateCcw, Volume2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export default function AudioControls({
  isRecording,
  recordingTime,
  audioUrl,
  isPlaying,
  progress,
  duration,
  volume,
  onStartRecording,
  onStopRecording,
  onPlayPause,
  onSeek,
  onVolumeChange,
  onReset,
}) {
  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderInitialState = () => (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
      <Button
        onClick={onStartRecording}
        size="lg"
        className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 shadow-lg mb-4"
      >
        <Mic className="w-8 h-8" />
      </Button>
      <p className="font-medium text-slate-700">Ready to Record</p>
      <p className="text-sm text-slate-500">Click the mic to start</p>
    </div>
  );

  const renderRecordingState = () => (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
       <Button
        onClick={onStopRecording}
        size="lg"
        variant="outline"
        className="w-20 h-20 rounded-full border-red-600 text-red-600 hover:bg-red-50 shadow-lg mb-4"
      >
        <Square className="w-8 h-8 fill-current" />
      </Button>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        <p className="font-medium text-red-600">Recording...</p>
      </div>
      <p className="text-3xl font-mono text-slate-800 mt-1">{formatTime(recordingTime)}</p>
    </div>
  );

  const renderPlaybackState = () => (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-4">
        <Button onClick={onPlayPause} size="icon" className="rounded-full w-12 h-12 flex-shrink-0">
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
        </Button>
        <div className="flex-1 flex items-center gap-2">
          <span className="text-xs font-mono text-slate-600">{formatTime(progress)}</span>
          <Slider
            value={[progress]}
            max={duration}
            step={0.1}
            onValueChange={([value]) => onSeek(value)}
            className="flex-1"
          />
          <span className="text-xs font-mono text-slate-600">{formatTime(duration)}</span>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <Button onClick={onReset} variant="outline" size="sm">
          <RotateCcw className="w-4 h-4 mr-2" />
          Record Again
        </Button>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon">
              <Volume2 className="w-5 h-5 text-slate-600" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-40 p-2">
            <Slider
              value={[volume]}
              onValueChange={([value]) => onVolumeChange(value)}
              max={1}
              min={0}
              step={0.1}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );

  return (
    <Card className="bg-white/95 backdrop-blur-sm border border-slate-200 shadow-lg w-full max-w-md mx-auto">
      <CardContent className="p-0">
        {!audioUrl && !isRecording && renderInitialState()}
        {isRecording && renderRecordingState()}
        {audioUrl && !isRecording && renderPlaybackState()}
      </CardContent>
    </Card>
  );
}