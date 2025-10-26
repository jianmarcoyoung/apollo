import { useState } from 'react';
import './App.css';
import type { Emotion } from './types';
import { EmotionBreakdown } from './components/EmotionBreakdown';
import { BreathingExercises } from './components/BreathingExercises';
import { CognitiveReframe } from './components/CognitiveReframe';
import { EmotionJournal } from './components/EmotionJournal';
import { NeuroEducation } from './components/NeuroEducation';

type Tab = 'breakdown' | 'breathing' | 'reframe' | 'journal' | 'education';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('breakdown');
  const [emotions, setEmotions] = useState<Emotion[]>([]);

  const handleEmotionCreated = (emotion: Emotion) => {
    setEmotions(prev => [...prev, emotion]);
    setActiveTab('journal');
  };

  const handleClearJournal = () => {
    if (confirm('Are you sure you want to clear your emotion journal?')) {
      setEmotions([]);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Apollo</h1>
        <p className="app-subtitle">Neuroscience-Based Stress Management</p>
      </header>

      <nav className="tab-nav">
        <button
          className={`tab-btn ${activeTab === 'breakdown' ? 'active' : ''}`}
          onClick={() => setActiveTab('breakdown')}
        >
          <span className="tab-icon">🎯</span>
          <span>Feelings</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'breathing' ? 'active' : ''}`}
          onClick={() => setActiveTab('breathing')}
        >
          <span className="tab-icon">🫁</span>
          <span>Breathe</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'reframe' ? 'active' : ''}`}
          onClick={() => setActiveTab('reframe')}
        >
          <span className="tab-icon">💭</span>
          <span>Reframe</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'journal' ? 'active' : ''}`}
          onClick={() => setActiveTab('journal')}
        >
          <span className="tab-icon">📔</span>
          <span>Journal</span>
          {emotions.length > 0 && (
            <span className="badge">{emotions.length}</span>
          )}
        </button>
        <button
          className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
          onClick={() => setActiveTab('education')}
        >
          <span className="tab-icon">🧠</span>
          <span>Learn</span>
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'breakdown' && (
          <EmotionBreakdown onEmotionCreated={handleEmotionCreated} />
        )}
        {activeTab === 'breathing' && <BreathingExercises />}
        {activeTab === 'reframe' && <CognitiveReframe />}
        {activeTab === 'journal' && (
          <EmotionJournal emotions={emotions} onClear={handleClearJournal} />
        )}
        {activeTab === 'education' && <NeuroEducation />}
      </main>

      <footer className="app-footer">
        <p>
          This app provides educational tools for stress management. Not a replacement for
          professional mental health care.
        </p>
      </footer>
    </div>
  );
}

export default App;
