import React, { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const TutorialStep = ({ step, onNext, onSkip }) => {
  const [position, setPosition] = useState({ top: -9999, left: -9999, width: 0, height: 0 });
  const [targetExists, setTargetExists] = useState(false);
  const popoverRef = useRef(null);

  useEffect(() => {
    const targetSelector = step.targetSelector;
    let intervalId = null;

    const findElement = () => {
      const targetElement = document.querySelector(targetSelector);
      if (targetElement) {
        const rect = targetElement.getBoundingClientRect();
        setPosition({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        });
        setTargetExists(true);
        targetElement.style.zIndex = '1001';
        clearInterval(intervalId); // Stop polling once found
      }
    };

    // Poll for the element every 200ms
    intervalId = setInterval(findElement, 200);
    findElement(); // Attempt immediately

    // Cleanup function
    return () => {
      clearInterval(intervalId);
      const targetElement = document.querySelector(targetSelector);
      if (targetElement) {
        targetElement.style.zIndex = ''; // Reset z-index on cleanup
      }
    };
  }, [step.targetSelector]);

  const getPopoverPosition = () => {
    if (!popoverRef.current || !targetExists) return {};
    
    const popoverRect = popoverRef.current.getBoundingClientRect();
    const targetCenterY = position.top + position.height / 2;
    
    let top = targetCenterY - popoverRect.height / 2;
    let left = position.left + position.width + 20; // Default to right

    // Adjust if it overflows the screen
    if (left + popoverRect.width > window.innerWidth) {
      left = position.left - popoverRect.width - 20; // Move to the left
    }
    if (top < 10) top = 10;
    if (top + popoverRect.height > window.innerHeight) {
        top = window.innerHeight - popoverRect.height - 10;
    }

    return { top, left };
  };

  const popoverStyle = getPopoverPosition();

  if (!targetExists) {
    // If the target element isn't found yet, don't render anything.
    // The polling will cause a re-render once it's found.
    return null; 
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-[1000]"
        onClick={onSkip}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="fixed rounded-lg bg-white z-[1002] transition-all duration-300 ease-in-out shadow-2xl pointer-events-none"
        style={{
          top: position.top - 8,
          left: position.left - 8,
          width: position.width + 16,
          height: position.height + 16,
          boxShadow: '0 0 0 9999px rgba(0,0,0,0.6)',
        }}
      />
      
      <motion.div
        ref={popoverRef}
        key={step.title}
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="fixed z-[1003] w-80 pointer-events-auto"
        style={popoverStyle}
      >
        <Card>
          <CardHeader>
            <CardTitle>{step.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 mb-4">{step.content}</p>
            <div className="flex justify-between items-center">
              <Button variant="ghost" onClick={onSkip}>Skip</Button>
              <Button onClick={onNext}>Next</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

export default TutorialStep;