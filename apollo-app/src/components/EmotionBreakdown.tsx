import React, { useState } from 'react';
import type { Emotion, EmotionCategory } from '../types';

const EMOTION_CATEGORIES: { name: EmotionCategory; color: string; description: string }[] = [
  { name: 'anxiety', color: '#FFB366', description: 'Worry, nervousness, unease about future events' },
  { name: 'sadness', color: '#6B9BD1', description: 'Low mood, grief, disappointment' },
  { name: 'anger', color: '#E74C3C', description: 'Irritation, frustration, resentment' },
  { name: 'fear', color: '#9B59B6', description: 'Feeling threatened, scared, alarmed' },
  { name: 'joy', color: '#2ECC71', description: 'Happiness, contentment, excitement' },
  { name: 'overwhelm', color: '#E67E22', description: 'Too much to handle, buried, flooded' },
  { name: 'frustration', color: '#C0392B', description: 'Blocked, stuck, unable to make progress' },
  { name: 'loneliness', color: '#7F8C8D', description: 'Isolated, disconnected, alone' },
  { name: 'stress', color: '#F39C12', description: 'Pressure, tension, strain' },
];

const BODILY_SENSATIONS = [
  'Tight chest', 'Shallow breathing', 'Racing heart', 'Tense shoulders',
  'Clenched jaw', 'Sweaty palms', 'Butterfly stomach', 'Heavy limbs',
  'Tight throat', 'Headache', 'Muscle tension', 'Fatigue',
  'Restlessness', 'Trembling', 'Hot face', 'Cold hands'
];

interface Props {
  onEmotionCreated: (emotion: Emotion) => void;
}

export const EmotionBreakdown: React.FC<Props> = ({ onEmotionCreated }) => {
  const [selectedCategory, setSelectedCategory] = useState<EmotionCategory | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [selectedSensations, setSelectedSensations] = useState<string[]>([]);
  const [thoughts, setThoughts] = useState('');
  const [triggers, setTriggers] = useState('');

  const toggleSensation = (sensation: string) => {
    setSelectedSensations(prev =>
      prev.includes(sensation)
        ? prev.filter(s => s !== sensation)
        : [...prev, sensation]
    );
  };

  const handleSubmit = () => {
    if (!selectedCategory) return;

    const emotion: Emotion = {
      id: Date.now().toString(),
      name: selectedCategory,
      category: selectedCategory,
      intensity,
      timestamp: new Date(),
      bodilySensations: selectedSensations,
      thoughts: thoughts.split('\n').filter(t => t.trim()),
      triggers,
    };

    onEmotionCreated(emotion);

    // Reset form
    setSelectedCategory(null);
    setIntensity(5);
    setSelectedSensations([]);
    setThoughts('');
    setTriggers('');
  };

  return (
    <div className="emotion-breakdown">
      <h2>What are you feeling?</h2>
      <p className="subtitle">Breaking down emotions helps your brain process them more effectively</p>

      <div className="emotion-grid">
        {EMOTION_CATEGORIES.map(category => (
          <button
            key={category.name}
            className={`emotion-card ${selectedCategory === category.name ? 'selected' : ''}`}
            style={{ borderColor: category.color }}
            onClick={() => setSelectedCategory(category.name)}
          >
            <div className="emotion-name">{category.name}</div>
            <div className="emotion-description">{category.description}</div>
          </button>
        ))}
      </div>

      {selectedCategory && (
        <div className="emotion-details">
          <div className="intensity-section">
            <label>Intensity: {intensity}/10</label>
            <input
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="intensity-slider"
            />
          </div>

          <div className="sensations-section">
            <h3>Where do you feel this in your body?</h3>
            <p className="info">The amygdala creates physical sensations before conscious awareness</p>
            <div className="sensations-grid">
              {BODILY_SENSATIONS.map(sensation => (
                <button
                  key={sensation}
                  className={`sensation-chip ${selectedSensations.includes(sensation) ? 'selected' : ''}`}
                  onClick={() => toggleSensation(sensation)}
                >
                  {sensation}
                </button>
              ))}
            </div>
          </div>

          <div className="thoughts-section">
            <label>What thoughts are running through your mind?</label>
            <textarea
              value={thoughts}
              onChange={(e) => setThoughts(e.target.value)}
              placeholder="One thought per line..."
              rows={4}
            />
          </div>

          <div className="triggers-section">
            <label>What triggered this feeling? (optional)</label>
            <input
              type="text"
              value={triggers}
              onChange={(e) => setTriggers(e.target.value)}
              placeholder="e.g., work email, conversation, memory..."
            />
          </div>

          <button className="submit-btn" onClick={handleSubmit}>
            Complete Breakdown
          </button>
        </div>
      )}
    </div>
  );
};
