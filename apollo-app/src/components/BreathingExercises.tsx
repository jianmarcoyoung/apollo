import React, { useState, useEffect } from 'react';
import type { BreathingExercise } from '../types';

const EXERCISES: BreathingExercise[] = [
  {
    name: 'Box Breathing',
    description: 'Used by Navy SEALs to stay calm under pressure',
    steps: ['Inhale', 'Hold', 'Exhale', 'Hold'],
    duration: 4,
    benefits: [
      'Activates parasympathetic nervous system',
      'Reduces cortisol levels',
      'Improves focus and emotional regulation',
    ],
    neuroscienceBackground: 'Box breathing activates the vagus nerve, which signals your brain to shift from "fight or flight" (sympathetic) to "rest and digest" (parasympathetic) mode. This reduces amygdala activation and increases prefrontal cortex activity.'
  },
  {
    name: '4-7-8 Breathing',
    description: 'A natural tranquilizer for the nervous system',
    steps: ['Inhale (4s)', 'Hold (7s)', 'Exhale (8s)', 'Rest'],
    duration: 4,
    benefits: [
      'Promotes relaxation and sleep',
      'Lowers blood pressure',
      'Reduces anxiety responses',
    ],
    neuroscienceBackground: 'The extended exhale activates the parasympathetic nervous system more strongly than the inhale. This technique helps override the sympathetic "stress response" by forcing slower, deeper breathing.'
  },
  {
    name: 'Coherent Breathing',
    description: 'Breathe at your natural resonant frequency',
    steps: ['Inhale (5s)', 'Exhale (5s)'],
    duration: 5,
    benefits: [
      'Optimizes heart rate variability',
      'Balances autonomic nervous system',
      'Enhances emotional regulation',
    ],
    neuroscienceBackground: 'Breathing at 5-6 breaths per minute creates maximum heart rate variability, which is associated with better stress resilience and vagal tone.'
  },
];

export const BreathingExercises: React.FC = () => {
  const [selectedExercise, setSelectedExercise] = useState<BreathingExercise | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  useEffect(() => {
    if (!isActive || !selectedExercise) return;

    const timer = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          setCurrentStep(prevStep => {
            const nextStep = (prevStep + 1) % selectedExercise.steps.length;
            if (nextStep === 0) {
              setCyclesCompleted(c => c + 1);
            }
            return nextStep;
          });
          return selectedExercise.duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, selectedExercise]);

  const startExercise = (exercise: BreathingExercise) => {
    setSelectedExercise(exercise);
    setCurrentStep(0);
    setSecondsLeft(exercise.duration);
    setCyclesCompleted(0);
    setIsActive(true);
  };

  const stopExercise = () => {
    setIsActive(false);
    setSelectedExercise(null);
    setCyclesCompleted(0);
  };

  return (
    <div className="breathing-exercises">
      <h2>Guided Breathing Exercises</h2>
      <p className="subtitle">Breathwork directly influences your autonomic nervous system</p>

      {!isActive ? (
        <div className="exercise-list">
          {EXERCISES.map(exercise => (
            <div key={exercise.name} className="exercise-card">
              <h3>{exercise.name}</h3>
              <p className="description">{exercise.description}</p>

              <div className="benefits">
                <strong>Benefits:</strong>
                <ul>
                  {exercise.benefits.map((benefit, idx) => (
                    <li key={idx}>{benefit}</li>
                  ))}
                </ul>
              </div>

              <div className="neuroscience">
                <strong>🧠 Neuroscience:</strong>
                <p>{exercise.neuroscienceBackground}</p>
              </div>

              <button
                className="start-btn"
                onClick={() => startExercise(exercise)}
              >
                Start {exercise.name}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="exercise-active">
          <h3>{selectedExercise?.name}</h3>

          <div className="breathing-circle">
            <div className={`circle ${selectedExercise?.steps[currentStep].toLowerCase()}`}>
              <div className="step-text">
                {selectedExercise?.steps[currentStep]}
              </div>
              <div className="countdown">{secondsLeft}</div>
            </div>
          </div>

          <div className="progress">
            <p>Cycles completed: {cyclesCompleted}</p>
            <p className="tip">Continue for at least 5-10 cycles for best results</p>
          </div>

          <button className="stop-btn" onClick={stopExercise}>
            Stop Exercise
          </button>
        </div>
      )}
    </div>
  );
};
