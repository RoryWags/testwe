
import React, { useState, useEffect, useRef } from 'react';
import { PracticeText } from '@/api/entities';
import { UploadFile as CoreUploadFile, ExtractDataFromUploadedFile } from '@/api/integrations';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mic, Play, Pause, Square, Rewind, Upload, ArrowLeft, Loader2, Clock } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const ReaderView = ({ activeText, onBack, onTextUpload }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      setAudioUrl(null);

      mediaRecorderRef.current.ondataavailable = (event) => audioChunksRef.current.push(event.data);
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      timerRef.current = setInterval(() => setRecordingTime(prev => prev + 1), 1000);
    } catch (error) {
      console.error("Error starting recording:", error);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };
  
  const resetRecording = () => {
      stopRecording();
      setRecordingTime(0);
      setAudioUrl(null);
      setIsPlaying(false);
  }

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const acceptedTextTypes = ['text/plain', 'text/markdown'];
    const isPdf = file.type === 'application/pdf';
    const isDocx = file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || file.name.endsWith('.docx');

    // Clear the file input value to allow re-uploading the same file
    if(event.target) event.target.value = '';

    if (acceptedTextTypes.includes(file.type)) {
      // Handle simple text files locally
      const reader = new FileReader();
      reader.onload = (e) => {
        onTextUpload({
          title: file.name,
          content: e.target.result,
          genre: 'Uploaded',
          difficulty: 'Custom'
        });
      };
      reader.readAsText(file);
    } else if (isPdf) {
      // Handle PDF with AI text extraction
      setIsUploading(true);
      try {
        const { file_url } = await CoreUploadFile({ file });
        const result = await ExtractDataFromUploadedFile({
          file_url: file_url,
          json_schema: {
            type: "object",
            properties: {
              content: { 
                type: "string", 
                description: "The full extracted text from the document. Preserve all original paragraph breaks as newline characters."
              }
            },
            required: ["content"]
          }
        });

        if (result.status === 'success' && result.output && result.output.content) {
          onTextUpload({
            title: file.name,
            content: result.output.content,
            genre: 'Uploaded',
            difficulty: 'Custom'
          });
        } else {
          console.error("Extraction failed:", result.details);
          alert(`Sorry, there was an error extracting text from your PDF. Details: ${result.details || 'Unknown error'}`);
        }
      } catch (error) {
        console.error("Error processing PDF document:", error);
        alert("Sorry, there was an error processing your PDF. Please try again.");
      } finally {
        setIsUploading(false);
      }
    } else if (isDocx) {
      alert("Sorry, .docx files are not supported at this time. Please try a .pdf, .txt, or .md file instead.");
    }
    else {
      alert('Please upload a .pdf, .txt, or .md file.');
    }
  };

  const formatTextWithParagraphs = (text) => {
    // Split by multiple newlines to handle paragraph breaks
    // Filter out empty strings that might result from multiple newlines
    return text.split(/\n\s*\n/).filter(paragraph => paragraph.trim().length > 0);
  };

  const renderTextContent = () => {
    const paragraphs = formatTextWithParagraphs(activeText.content);
    
    return paragraphs.map((paragraph, index) => (
      <p key={index} className="mb-4 leading-relaxed text-lg">
        {paragraph}
      </p>
    ));
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Button onClick={onBack} variant="outline" className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Library
      </Button>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl">{activeText.title}</CardTitle>
                  <div className="flex gap-2 pt-2">
                    <Badge>{activeText.genre}</Badge>
                    <Badge variant="secondary">{activeText.difficulty}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-[60vh] overflow-y-auto p-6 bg-slate-50 rounded-b-md">
              <div className="prose max-w-none">
                {renderTextContent()}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Mic className="w-5 h-5"/> Recording Controls</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="text-4xl font-mono">{new Date(recordingTime * 1000).toISOString().substr(14, 5)}</div>
              {!isRecording ? (
                <Button onClick={startRecording} size="lg" className="w-full bg-red-600 hover:bg-red-700">
                  <Mic className="w-5 h-5 mr-2" /> Start Recording
                </Button>
              ) : (
                <Button onClick={stopRecording} size="lg" className="w-full" variant="outline">
                  <Square className="w-5 h-5 mr-2" /> Stop Recording
                </Button>
              )}
            </CardContent>
          </Card>

          <AnimatePresence>
            {audioUrl && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Play className="w-5 h-5"/> Playback</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center justify-center gap-4">
                    <Button onClick={handlePlayPause} size="lg">
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </Button>
                     <Button onClick={resetRecording} size="lg" variant="outline">
                      <Rewind className="w-5 h-5" />
                    </Button>
                    <audio ref={audioRef} src={audioUrl} onEnded={() => setIsPlaying(false)} />
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
          
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
               <Button onClick={() => fileInputRef.current.click()} className="w-full" disabled={isUploading}>
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Extracting Text...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Different Script
                  </>
                )}
              </Button>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".txt,.md,.pdf" />
              <p className="text-xs text-slate-500 mt-2">Accepts .txt, .md, and .pdf</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

const LibraryView = ({ onSelectText, onTextUpload }) => {
  const [texts, setTexts] = useState([]);
  const [filteredTexts, setFilteredTexts] = useState([]);
  const [genres, setGenres] = useState([]);
  const [activeGenre, setActiveGenre] = useState('All');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const loadTexts = async () => {
      const allTexts = await PracticeText.list();
      setTexts(allTexts);
      setFilteredTexts(allTexts);
      const uniqueGenres = ['All', ...new Set(allTexts.map(t => t.genre))];
      setGenres(uniqueGenres);
    };
    loadTexts();
  }, []);
  
  const filterByGenre = (genre) => {
    setActiveGenre(genre);
    if (genre === 'All') {
      setFilteredTexts(texts);
    } else {
      setFilteredTexts(texts.filter(t => t.genre === genre));
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const acceptedTextTypes = ['text/plain', 'text/markdown'];
    const isPdf = file.type === 'application/pdf';
    const isDocx = file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || file.name.endsWith('.docx');

    // Clear the file input value to allow re-uploading the same file
    if(event.target) event.target.value = '';

    if (acceptedTextTypes.includes(file.type)) {
      // Handle simple text files locally
      const reader = new FileReader();
      reader.onload = (e) => {
        onTextUpload({
          title: file.name,
          content: e.target.result,
          genre: 'Uploaded',
          difficulty: 'Custom'
        });
      };
      reader.readAsText(file);
    } else if (isPdf) {
      // Handle PDF with AI text extraction
      setIsUploading(true);
      try {
        const { file_url } = await CoreUploadFile({ file });
        const result = await ExtractDataFromUploadedFile({
          file_url: file_url,
          json_schema: {
            type: "object",
            properties: {
              content: { 
                type: "string", 
                description: "The full extracted text from the document. Preserve all original paragraph breaks as newline characters."
              }
            },
            required: ["content"]
          }
        });

        if (result.status === 'success' && result.output && result.output.content) {
          onTextUpload({
            title: file.name,
            content: result.output.content,
            genre: 'Uploaded',
            difficulty: 'Custom'
          });
        } else {
          console.error("Extraction failed:", result.details);
          alert(`Sorry, there was an error extracting text from your PDF. Details: ${result.details || 'Unknown error'}`);
        }
      } catch (error) {
        console.error("Error processing PDF document:", error);
        alert("Sorry, there was an error processing your PDF. Please try again.");
      } finally {
        setIsUploading(false);
      }
    } else if (isDocx) {
      alert("Sorry, .docx files are not supported at this time. Please try a .pdf, .txt, or .md file instead.");
    }
    else {
      alert('Please upload a .pdf, .txt, or .md file.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-medium bg-gradient-to-r from-slate-900 via-teal-800 to-emerald-600 bg-clip-text text-transparent mb-4">Practice Studio</h1>
        <p className="text-xl text-slate-600">Hone your skills with long-form reading practice. Select a text from our library or upload your own.</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap gap-2">
              {genres.map(genre => (
                <Button key={genre} variant={activeGenre === genre ? 'default' : 'outline'} onClick={() => filterByGenre(genre)}>
                  {genre}
                </Button>
              ))}
            </div>
            <div>
              <Button onClick={() => fileInputRef.current.click()} disabled={isUploading}>
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Your Own Script
                  </>
                )}
              </Button>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".txt,.md,.pdf" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredTexts.map(text => (
            <motion.div key={text.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 cursor-pointer" onClick={() => onSelectText(text)}>
                <CardHeader>
                  <CardTitle>{text.title}</CardTitle>
                  <div className="flex gap-2 pt-1">
                    <Badge>{text.genre}</Badge>
                    <Badge variant="secondary">{text.difficulty}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-slate-600 line-clamp-4">{text.content}</p>
                </CardContent>
                <div className="p-6 pt-0 text-sm text-slate-500 flex justify-between items-center">
                   <div className="flex items-center gap-2">
                     <Clock className="w-4 h-4"/>
                     <span>{text.estimated_read_time_minutes} min read</span>
                   </div>
                   <Button variant="link" className="p-0 h-auto">Read & Record &rarr;</Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};


export default function PracticeStudioPage() {
    const [activeText, setActiveText] = useState(null);

    return (
        <div className="p-6 min-h-screen">
            <AnimatePresence mode="wait">
                {activeText ? (
                    <ReaderView
                        key="reader"
                        activeText={activeText}
                        onBack={() => setActiveText(null)}
                        onTextUpload={setActiveText}
                    />
                ) : (
                    <LibraryView
                        key="library"
                        onSelectText={setActiveText}
                        onTextUpload={setActiveText}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
