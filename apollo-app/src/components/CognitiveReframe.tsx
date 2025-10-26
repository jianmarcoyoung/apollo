import React, { useState } from 'react';

const COGNITIVE_DISTORTIONS = [
  {
    name: 'Catastrophizing',
    description: 'Expecting the worst possible outcome',
    example: '"If I fail this test, my entire future is ruined"',
  },
  {
    name: 'All-or-Nothing Thinking',
    description: 'Seeing things in black and white categories',
    example: '"If I\'m not perfect, I\'m a total failure"',
  },
  {
    name: 'Overgeneralization',
    description: 'Drawing broad conclusions from single events',
    example: '"I didn\'t get the job, I\'ll never get hired"',
  },
  {
    name: 'Mind Reading',
    description: 'Assuming you know what others think',
    example: '"They definitely think I\'m incompetent"',
  },
  {
    name: 'Emotional Reasoning',
    description: 'Believing feelings equal facts',
    example: '"I feel anxious, so something bad must be happening"',
  },
];

const REFRAMING_QUESTIONS = [
  'What evidence supports this thought?',
  'What evidence contradicts this thought?',
  'What would I tell a friend thinking this?',
  'What\'s a more balanced way to view this?',
  'What\'s the worst that could realistically happen?',
  'How will I likely feel about this in 6 months?',
];

export const CognitiveReframe: React.FC = () => {
  const [originalThought, setOriginalThought] = useState('');
  const [selectedDistortion, setSelectedDistortion] = useState('');
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [reframedThought, setReframedThought] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleAnswerChange = (question: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [question]: answer }));
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const reset = () => {
    setOriginalThought('');
    setSelectedDistortion('');
    setAnswers({});
    setReframedThought('');
    setShowResults(false);
  };

  return (
    <div className="cognitive-reframe">
      <h2>Cognitive Reframing Tool</h2>
      <p className="subtitle">Challenge unhelpful thought patterns using CBT techniques</p>

      <div className="neuroscience-note">
        <strong>🧠 How this works:</strong> When you're stressed, your amygdala (emotional center)
        can hijack rational thinking. By engaging your prefrontal cortex through structured
        questioning, you can regain cognitive control and create new neural pathways.
      </div>

      {!showResults ? (
        <div className="reframe-form">
          <div className="thought-input">
            <label>What thought is bothering you?</label>
            <textarea
              value={originalThought}
              onChange={(e) => setOriginalThought(e.target.value)}
              placeholder="Write the automatic thought that's causing stress..."
              rows={3}
            />
          </div>

          <div className="distortions">
            <label>Does this match any common thinking patterns?</label>
            <div className="distortion-list">
              {COGNITIVE_DISTORTIONS.map(distortion => (
                <div
                  key={distortion.name}
                  className={`distortion-card ${selectedDistortion === distortion.name ? 'selected' : ''}`}
                  onClick={() => setSelectedDistortion(distortion.name)}
                >
                  <strong>{distortion.name}</strong>
                  <p>{distortion.description}</p>
                  <em>{distortion.example}</em>
                </div>
              ))}
            </div>
          </div>

          {originalThought && (
            <div className="reframe-questions">
              <h3>Let's examine this thought:</h3>
              {REFRAMING_QUESTIONS.map((question, idx) => (
                <div key={idx} className="question-block">
                  <label>{question}</label>
                  <textarea
                    value={answers[question] || ''}
                    onChange={(e) => handleAnswerChange(question, e.target.value)}
                    placeholder="Take your time to reflect..."
                    rows={2}
                  />
                </div>
              ))}
            </div>
          )}

          {originalThought && (
            <div className="reframed-input">
              <label>Based on your reflections, write a more balanced thought:</label>
              <textarea
                value={reframedThought}
                onChange={(e) => setReframedThought(e.target.value)}
                placeholder="A more realistic, balanced perspective might be..."
                rows={3}
              />
            </div>
          )}

          {reframedThought && (
            <button className="submit-btn" onClick={handleSubmit}>
              Complete Reframing
            </button>
          )}
        </div>
      ) : (
        <div className="reframe-results">
          <h3>Your Cognitive Reframe</h3>

          <div className="comparison">
            <div className="original">
              <strong>Original Thought:</strong>
              <p>{originalThought}</p>
              {selectedDistortion && (
                <span className="distortion-tag">Pattern: {selectedDistortion}</span>
              )}
            </div>

            <div className="arrow">→</div>

            <div className="reframed">
              <strong>Reframed Thought:</strong>
              <p>{reframedThought}</p>
            </div>
          </div>

          <div className="insights">
            <h4>Your Reflections:</h4>
            {Object.entries(answers).map(([question, answer]) => (
              answer && (
                <div key={question} className="insight">
                  <strong>{question}</strong>
                  <p>{answer}</p>
                </div>
              )
            ))}
          </div>

          <div className="actions">
            <button className="reset-btn" onClick={reset}>
              Reframe Another Thought
            </button>
          </div>

          <div className="practice-note">
            <strong>💡 Practice Tip:</strong> Neural plasticity means your brain can learn new
            thought patterns. The more you practice reframing, the more automatic it becomes.
            You're literally rewiring your neural pathways!
          </div>
        </div>
      )}
    </div>
  );
};
