import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { User } from '@/api/entities';
import { useLocation, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const TutorialContext = createContext();

const tutorialSteps = [
  {
    targetSelector: '#sidebar-header',
    title: 'Welcome to VoiceCraft!',
    content: 'This is your navigation panel. Let\'s quickly walk through the main sections of the app.',
    page: 'Warmups',
  },
  {
    targetSelector: '#sidebar-warmups',
    title: 'Warm-ups Section',
    content: 'Start here to prepare your voice. You can do single exercises or follow a full routine.',
    page: 'Warmups',
  },
  {
    targetSelector: '#sidebar-practice-hub',
    title: 'The Practice Hub',
    content: 'This is the core of your training. Choose a skill like Pace, Tone, or Emotion to work on.',
    page: 'Warmups',
  },
  {
    targetSelector: '#studio-entry-point',
    title: 'Entering the Studio',
    content: 'Now, let\'s jump into a practice exercise to see how the studio works. We\'ll select one for you.',
    page: 'PracticeHub',
  },
  {
    targetSelector: '#exercise-display-card',
    title: 'The Exercise Script',
    content: 'This card shows your current exercise, including the script to read and any instructions.',
    page: 'Studio',
    requiresExercise: true,
  },
  {
    targetSelector: '#recording-controls',
    title: 'Recording Controls',
    content: 'For non-game exercises, use these controls to record your performance. Click the mic to start.',
    page: 'Studio',
    requiresExercise: true,
  },
  {
    targetSelector: '#game-navigation-card',
    title: 'Keep Training',
    content: 'Use this panel to jump to the next random exercise or go back to the category page.',
    page: 'Studio',
    requiresExercise: true,
  },
];

export const TutorialProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasBeenCompletedThisSession, setHasBeenCompletedThisSession] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await User.me();
        setUser(currentUser);
      } catch (e) {
        // User is not logged in, do nothing.
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    // Condition to start the tutorial
    if (user && !user.hasCompletedTutorial && !isActive && !hasBeenCompletedThisSession) {
      startTutorial();
    }
  }, [user, isActive, hasBeenCompletedThisSession]);

  const startTutorial = () => {
    setCurrentStep(0);
    setIsActive(true);
    handleNavigation(0);
  };

  const handleNavigation = useCallback((stepIndex) => {
    const step = tutorialSteps[stepIndex];
    const targetPath = createPageUrl(step.page);

    if (step.page === 'Studio' && step.requiresExercise) {
      const exerciseId = 'beginner-descriptive-1'; // A predictable exercise for the tutorial
      navigate(`${targetPath}?exercise=${exerciseId}`);
    } else if (location.pathname !== targetPath) {
      navigate(targetPath);
    }
  }, [location.pathname, navigate]);

  const nextStep = async () => {
    if (currentStep < tutorialSteps.length - 1) {
      const nextStepIndex = currentStep + 1;
      handleNavigation(nextStepIndex);
      setCurrentStep(nextStepIndex);
    } else {
      await completeTutorial();
    }
  };

  const skipTutorial = async () => {
    setIsActive(false);
    setHasBeenCompletedThisSession(true); // Set the session flag immediately
    if (user) {
      await User.updateMyUserData({ hasCompletedTutorial: true });
    }
  };
  
  const completeTutorial = async () => {
     await skipTutorial();
  };

  const value = {
    isActive,
    currentStep,
    steps: tutorialSteps,
    nextStep,
    skipTutorial,
  };

  return (
    <TutorialContext.Provider value={value}>
      {children}
    </TutorialContext.Provider>
  );
};

export const useTutorial = () => useContext(TutorialContext);