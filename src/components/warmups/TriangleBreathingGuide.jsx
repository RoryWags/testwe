
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const phaseNames = ['Inhale...', 'Hold...', 'Exhale...'];
const phaseDurations = [4, 4, 6]; // In seconds

export default function TriangleBreathingGuide({ isRunning, timeLeft, totalTime }) {
  const [phase, setPhase] = useState(0); // 0: inhale, 1: hold, 2: exhale
  const [countdown, setCountdown] = useState(4);
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (!isRunning) {
        setPhase(0);
        setCountdown(phaseDurations[0]);
        return;
    };

    let phaseTimeout;
    let countdownInterval;
    let currentPhase = 0; // Initialize currentPhase for the first run

    const runCycle = () => {
      setPhase(currentPhase);
      const duration = phaseDurations[currentPhase];
      setCountdown(duration);

      let count = duration;
      // Clear any previous interval before setting a new one
      if (countdownInterval) clearInterval(countdownInterval); 
      countdownInterval = setInterval(() => {
        count--;
        if (count >= 0) { // Ensure countdown doesn't go negative before stopping
          setCountdown(count);
        }
      }, 1000);
      
      // Clear any previous timeout before setting a new one
      if (phaseTimeout) clearTimeout(phaseTimeout);
      phaseTimeout = setTimeout(() => {
        clearInterval(countdownInterval);
        currentPhase = (currentPhase + 1) % phaseDurations.length;
        runCycle(); // Recursively call runCycle for the next phase
      }, duration * 1000);
    };

    runCycle(); // Start the first cycle

    return () => {
        // Cleanup on component unmount or isRunning becomes false
        clearTimeout(phaseTimeout);
        clearInterval(countdownInterval);
    };
  }, [isRunning]); // Depend only on isRunning

  const totalCycleTime = phaseDurations.reduce((a, b) => a + b, 0);

  const variants = {
    // Triangle points: [bottom-left, top, bottom-right]
    // X, Y coordinates for the dot
    animate: {
      cx: [100, 200, 300, 100],
      cy: [250, 100, 250, 250],
      transition: {
        duration: totalCycleTime,
        ease: "linear",
        repeat: Infinity,
        times: [0, 4/14, 8/14, 1] // Inhale: 4s, Hold: 4s, Exhale: 6s (total 14s)
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-white text-center">
      {/* Overall Timer */}
      <div className="text-center">
        <div className="text-5xl font-medium font-mono tracking-tighter mb-2">
          {formatTime(timeLeft)}
        </div>
        <p className="text-emerald-200 text-sm">Time Remaining</p>
      </div>

      <h3 className="text-3xl font-medium">
        {isRunning ? phaseNames[phase] : "Ready?"}
      </h3>
      <p className="text-lg text-emerald-200">
        Follow the dot and breathe.
      </p>
      
      <div className="relative w-full h-80">
        <svg width="400" height="300" viewBox="0 0 400 300" className="mx-auto">
          {/* Triangle Path */}
          <path
            d="M 100 250 L 200 100 L 300 250 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="3"
          />

           {/* Countdown Text */}
          <text
            x="200"
            y="210"
            textAnchor="middle"
            alignmentBaseline="middle"
            fill="#f97316"
            fillOpacity="0.5"
            fontSize="64"
            fontWeight="500"
            fontFamily="monospace"
          >
            {isRunning ? countdown : ''}
          </text>

          {/* Moving Dot */}
          {isRunning && (
            <motion.circle
              r="12"
              fill="#34d399"
              variants={variants}
              animate="animate"
            />
          )}
        </svg>
      </div>
      <div className="text-sm text-emerald-300">
        Inhale ({phaseDurations[0]}s) &rarr; Hold ({phaseDurations[1]}s) &rarr; Exhale ({phaseDurations[2]}s)
      </div>
    </div>
  );
}
