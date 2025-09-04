
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mic, Square, AudioWaveform, LineChart as LineChartIcon, MoveUp, MoveDown, BarChartHorizontal } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const audioContextRef = React.createRef();

export default function PitchAnalyzer() {
    const [isRecording, setIsRecording] = useState(false);
    const [pitchData, setPitchData] = useState([]);
    const [stats, setStats] = useState({ min: 0, max: 0, avg: 0 });
    
    const analyserRef = useRef(null);
    const sourceRef = useRef(null);
    const animationFrameRef = useRef(null);
    const dataBufferRef = useRef(null);
    const recordingStartTimeRef = useRef(0);

    const updateStats = useCallback((newPitch) => {
        if (newPitch > 0) {
            setStats(prev => {
                const newMin = prev.min === 0 ? newPitch : Math.min(prev.min, newPitch);
                const newMax = Math.max(prev.max, newPitch);
                const validPitches = pitchData.filter(p => p.pitch > 0);
                const newAvg = (validPitches.reduce((sum, p) => sum + p.pitch, 0) + newPitch) / (validPitches.length + 1);
                return { min: newMin, max: newMax, avg: newAvg };
            });
        }
    }, [pitchData]);

    const analyzePitch = useCallback(() => {
        if (analyserRef.current) {
            analyserRef.current.getFloatTimeDomainData(dataBufferRef.current);
            let rms = 0;

            for (let i = 0; i < dataBufferRef.current.length; i++) {
                rms += dataBufferRef.current[i] * dataBufferRef.current[i];
            }
            rms = Math.sqrt(rms / dataBufferRef.current.length);

            if (rms > 0.01) { // Voice activity detection
                // Autocorrelation to find the fundamental frequency
                let bestLag = -1;
                let bestCorrelation = 0;
                for (let lag = 40; lag < 1000; lag++) {
                    let correlation = 0;
                    for (let i = 0; i < dataBufferRef.current.length - lag; i++) {
                        correlation += dataBufferRef.current[i] * dataBufferRef.current[i + lag];
                    }
                    if (correlation > bestCorrelation) {
                        bestCorrelation = correlation;
                        bestLag = lag;
                    }
                }
                if (bestLag !== -1) {
                    const pitch = audioContextRef.current.sampleRate / bestLag;
                    if (pitch > 50 && pitch < 600) { // Filter for typical human voice range
                         const time = (Date.now() - recordingStartTimeRef.current) / 1000;
                         setPitchData(prev => [...prev, { time: time.toFixed(1), pitch: Math.round(pitch) }]);
                         updateStats(pitch);
                    }
                }
            }
            animationFrameRef.current = requestAnimationFrame(analyzePitch);
        }
    }, [updateStats]);
    
    const handleToggleRecording = async () => {
        if (!isRecording) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
                analyserRef.current = audioContextRef.current.createAnalyser();
                analyserRef.current.fftSize = 2048;
                sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
                sourceRef.current.connect(analyserRef.current);
                
                dataBufferRef.current = new Float32Array(analyserRef.current.fftSize);
                
                setPitchData([]);
                setStats({ min: 0, max: 0, avg: 0 });
                setIsRecording(true);
                recordingStartTimeRef.current = Date.now();
                animationFrameRef.current = requestAnimationFrame(analyzePitch);
            } catch (error) {
                console.error("Error accessing microphone:", error);
                alert("Could not access microphone. Please check permissions.");
            }
        } else {
            cancelAnimationFrame(animationFrameRef.current);
            if (sourceRef.current && sourceRef.current.mediaStream) {
                sourceRef.current.mediaStream.getTracks().forEach(track => track.stop());
            }
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
            setIsRecording(false);
        }
    };

    useEffect(() => {
        return () => { // Cleanup on unmount
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            if (sourceRef.current && sourceRef.current.mediaStream) {
                sourceRef.current.mediaStream.getTracks().forEach(track => track.stop());
            }
            if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
                audioContextRef.current.close();
            }
        };
    }, []);

    const currentPitch = pitchData.length > 0 ? pitchData[pitchData.length - 1].pitch : 0;

    return (
        <div className="p-6 space-y-6">
            <div className="text-center">
                <h1 className="text-4xl font-medium bg-gradient-to-r from-slate-900 via-teal-800 to-emerald-600 bg-clip-text text-transparent mb-2">Vocal Pitch Analyzer</h1>
                <p className="text-lg text-slate-600">Analyze your vocal pitch in real-time. Use this tool to practice inflection and vocal control.</p>
            </div>

            <Card>
                <CardContent className="p-6 flex flex-col md:flex-row items-center justify-center gap-6">
                    <Button onClick={handleToggleRecording} size="lg" className="w-full md:w-auto">
                        {isRecording ? (
                            <>
                                <Square className="w-5 h-5 mr-2" /> Stop Analysis
                            </>
                        ) : (
                            <>
                                <Mic className="w-5 h-5 mr-2" /> Start Analysis
                            </>
                        )}
                    </Button>
                    <div className="text-sm text-slate-500 text-center">
                        <p>Click "Start Analysis" and speak into your microphone.</p>
                        <p>The graph will display your pitch over time.</p>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Current Pitch</CardTitle>
                        <AudioWaveform className="w-4 h-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-medium">{Math.round(currentPitch)} Hz</div>
                        <p className="text-xs text-slate-500">Real-time fundamental frequency</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Average Pitch</CardTitle>
                        <BarChartHorizontal className="w-4 h-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-medium">{Math.round(stats.avg)} Hz</div>
                        <p className="text-xs text-slate-500">Mean pitch during session</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Highest Pitch</CardTitle>
                        <MoveUp className="w-4 h-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-medium">{Math.round(stats.max)} Hz</div>
                        <p className="text-xs text-slate-500">Maximum pitch reached</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Lowest Pitch</CardTitle>
                        <MoveDown className="w-4 h-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-medium">{Math.round(stats.min)} Hz</div>
                        <p className="text-xs text-slate-500">Minimum pitch reached</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><LineChartIcon className="w-5 h-5" /> Pitch Over Time</CardTitle>
                </CardHeader>
                <CardContent className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={pitchData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" unit="s" />
                            <YAxis domain={[50, 500]} label={{ value: 'Pitch (Hz)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(5px)' }}
                                labelFormatter={(value) => `${value}s`}
                                formatter={(value) => [`${value} Hz`, 'Pitch']}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="pitch" stroke="#14b8a6" strokeWidth={2} dot={false} isAnimationActive={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Understanding Pitch</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600 space-y-2">
                    <p>Pitch is the perceived highness or lowness of a sound, determined by its frequency (measured in Hertz, or Hz). Varying your pitch is key to creating an engaging and expressive vocal delivery.</p>
                    <div className="flex flex-wrap gap-4">
                        <div><Badge>Typical Male Range:</Badge> 85-180 Hz</div>
                        <div><Badge>Typical Female Range:</Badge> 165-255 Hz</div>
                    </div>
                    <p>Use the graph to see your vocal patterns. A flat line indicates a monotone delivery, while varied peaks and valleys show more inflection.</p>
                </CardContent>
            </Card>
        </div>
    );
}
