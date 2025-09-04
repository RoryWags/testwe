
import React, { useState, useEffect } from "react";
import { Warmup } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Play } from "lucide-react";
import { motion } from "framer-motion";

import WarmupTimer from "../components/warmups/WarmupTimer";

export default function Warmups() {
  const [warmups, setWarmups] = useState([]);
  const [activeWarmup, setActiveWarmup] = useState(null);
  const [activeRoutine, setActiveRoutine] = useState(null);
  const [routineStep, setRoutineStep] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // The single, curated warm-up routine
  const essentialRoutine = {
    id: "essential_5_min",
    title: "Vocal & Physical Warm-up",
    description: "Get ready to perform with this guided interactive warm-up routine.",
    warmupTitles: [
      "Basic Breath Control",
      "Head Voice Humming", // Changed from "Unique New York"
      "Phonetic Vocal Patterns",
      "Vocal Sirens",
      "Red Leather Yellow Leather"
    ]
  };

  useEffect(() => {
    // We still need to load all warmups for the routine to use.
    const loadWarmups = async () => {
      const data = await Warmup.list();
      // Manually update warm-up content
      const updatedData = data.map(warmup => {
        if (warmup.title === "Head Voice Humming") {
          return {
            ...warmup,
            duration_minutes: 0.75, // Changed from 1 minute to 45 seconds
            instructions: "Our goal here is to find your head voice resonance, which adds clarity and brightness to your voice without strain.<br>Start a soft hum on the letter \"M,\" as if you're tasting something delicious (\"Mmmmm\").<br>Gently slide the pitch up until you feel a distinct buzzing vibration in the front of your face – around your nose, forehead, and cheekbones.<br>Hold that pitch. Keep the hum light, steady, and focused on that forward vibration for the full 45 seconds.",
            tips: [
              "Focus on the buzz: If you feel the vibration in your chest, you're too low. Aim the sound higher, as if it's coming out from between your eyes.",
              "Keep your jaw and throat relaxed: There should be no tension at all. Let your teeth be slightly apart.",
              "Don't force it: This is about ease, not volume. Think \"light and bright.\""
            ]
          };
        }
        if (warmup.title === "Phonetic Vocal Patterns") {
          return {
            ...warmup,
            instructions: "This is a comprehensive workout for your articulation. These patterns cover the vast range of the core phonetic movements in the English language. Mastering them builds the muscle memory and precision you need to pronounce any word with clarity and confidence.<br>Break each pattern down into three distinct sounds (e.g., ABT becomes AH-BUH-TUH). The goal is deliberate, precise control.",
            tips: [
              "Isolate each sound: Give the vowel, the first consonant, and the second consonant equal and distinct energy.",
              "Feel the movements: Pay attention to how your lips, tongue, and jaw work together to create the transitions.",
              "Crisp consonants: Make the consonants sharp and sudden.",
              "Rhythm over speed: Accuracy is far more important than how fast you can go."
            ]
          };
        }
        if (warmup.title === "Vocal Sirens") {
          return {
            ...warmup,
            instructions: "This exercise connects your vocal registers for a smooth, flexible sound.<br>Take a relaxed breath and make an \"NG\" sound, like the end of the word \"sing\".<br>On that sound, gently slide your voice up from a low to a high note, and then smoothly back down, like a siren.<br>Keep the sound unbroken and steady. With each new siren, try to gradually expand how high and low you go.",
            tips: [
              "Focus on ease, not force. Never strain for notes at the top or bottom. The goal is a smooth connection.",
              "Keep your jaw and throat relaxed. Any tension will block the sound.",
              "Aim for a consistent tone. The volume and quality of the \"NG\" sound should feel even throughout the slide."
            ]
          };
        }
        if (warmup.title === "Red Leather Yellow Leather") {
          return {
            ...warmup,
            instructions: "Time for the final polish. This tongue twister is a workout for your tongue's agility.<br>Your goal is perfect clarity, not speed. Repeat \"Red leather, yellow leather\" continuously, focusing on making every sound crisp and distinct.",
            tips: [
              "Clarity over speed. If you start to slur your words, slow down immediately.",
              "Over-articulate. Exaggerate the movements of your tongue and lips for each word.",
              "Feel the sounds. Notice how your tongue taps the roof of your mouth for \"L\" and curls back for \"R\"."
            ]
          };
        }
        return warmup;
      });
      setWarmups(updatedData);
    };
    loadWarmups();
  }, []);

  const startRoutine = (routine) => {
    const allWarmupsAvailable = routine.warmupTitles.every(title => 
      warmups.some(w => w.title === title)
    );

    if (warmups.length === 0 || !allWarmupsAvailable) {
      alert("Warm-up exercises are still loading, please wait a moment and try again.");
      return;
    }
    
    setActiveRoutine(routine);
    setRoutineStep(0);
    const firstWarmup = warmups.find(w => w.title === routine.warmupTitles[0]);
    setActiveWarmup(firstWarmup);
  };
  
  const handleRoutineStepComplete = () => {
    const nextStep = routineStep + 1;
    if (activeRoutine && nextStep < activeRoutine.warmupTitles.length) {
      setIsTransitioning(true);
      setActiveWarmup(null);

      const nextWarmupTitle = activeRoutine.warmupTitles[nextStep];
      const nextWarmup = warmups.find(w => w.title === nextWarmupTitle);

      if (!nextWarmup) {
        alert(`An exercise in the routine is missing. Looking for: "${nextWarmupTitle}". Cancelling routine.`);
        cancelRoutine();
        return;
      }

      // Transition screen duration
      setTimeout(() => {
        setRoutineStep(nextStep);
        setActiveWarmup(nextWarmup);
        setIsTransitioning(false);
      }, 2500); 
    } else {
      setActiveRoutine(null);
      setActiveWarmup(null);
      setRoutineStep(0);
      setIsTransitioning(false);
      alert("Workout Complete! Great job.");
    }
  };

  const cancelRoutine = () => {
    setActiveRoutine(null);
    setActiveWarmup(null);
    setRoutineStep(0);
    setIsTransitioning(false);
  };
  
  // Conditional rendering based on the app state
  if (activeRoutine && activeWarmup) {
    return (
      <WarmupTimer
        key={activeWarmup.id}
        warmup={activeWarmup}
        onComplete={handleRoutineStepComplete}
        onCancel={cancelRoutine}
        isInsideRoutine={true}
        routineTitle={activeRoutine.title}
        currentStep={routineStep + 1}
        totalSteps={activeRoutine.warmupTitles.length}
      />
    );
  }

  if (isTransitioning) {
    const nextWarmupTitle = activeRoutine?.warmupTitles[routineStep + 1]; // Corrected line
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-700 via-emerald-800 to-teal-900 p-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-center text-white"
        >
          <CheckCircle className="w-16 h-16 text-emerald-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-2">Great Job!</h2>
          <p className="text-lg text-emerald-200">Next up: <span className="font-bold">{nextWarmupTitle || 'Loading...'}</span></p>
        </motion.div>
      </div>
    );
  }

  // The main start screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-700 via-emerald-800 to-teal-900 p-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Card className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-3xl font-medium text-slate-900">
              {essentialRoutine.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-slate-600 text-lg">
              {essentialRoutine.description}
            </p>
            <Button 
              size="lg" 
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-lg py-6 shadow-lg"
              onClick={() => startRoutine(essentialRoutine)}
            >
              <Play className="w-5 h-5 mr-2" />
              Begin Warm-up
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
