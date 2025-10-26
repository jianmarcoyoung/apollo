import React from 'react';
import type { Emotion } from '../types';

interface Props {
  emotions: Emotion[];
  onClear: () => void;
}

export const EmotionJournal: React.FC<Props> = ({ emotions, onClear }) => {
  const getEmotionColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      anxiety: '#FFB366',
      sadness: '#6B9BD1',
      anger: '#E74C3C',
      fear: '#9B59B6',
      joy: '#2ECC71',
      overwhelm: '#E67E22',
      frustration: '#C0392B',
      loneliness: '#7F8C8D',
      stress: '#F39C12',
    };
    return colors[category] || '#95a5a6';
  };

  const getEmotionStats = () => {
    if (emotions.length === 0) return null;

    const categoryCount: { [key: string]: number } = {};
    let totalIntensity = 0;

    emotions.forEach(emotion => {
      categoryCount[emotion.category] = (categoryCount[emotion.category] || 0) + 1;
      totalIntensity += emotion.intensity;
    });

    const mostCommon = Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0];
    const avgIntensity = (totalIntensity / emotions.length).toFixed(1);

    return {
      mostCommon: mostCommon[0],
      mostCommonCount: mostCommon[1],
      avgIntensity,
    };
  };

  const stats = getEmotionStats();

  return (
    <div className="emotion-journal">
      <h2>Your Emotion Journal</h2>
      <p className="subtitle">Tracking emotions helps create self-awareness and emotional regulation</p>

      {emotions.length === 0 ? (
        <div className="empty-state">
          <p>No emotions logged yet. Start by breaking down what you're feeling!</p>
        </div>
      ) : (
        <>
          <div className="journal-stats">
            <div className="stat-card">
              <div className="stat-value">{emotions.length}</div>
              <div className="stat-label">Emotions Tracked</div>
            </div>
            {stats && (
              <>
                <div className="stat-card">
                  <div className="stat-value" style={{ color: getEmotionColor(stats.mostCommon) }}>
                    {stats.mostCommon}
                  </div>
                  <div className="stat-label">Most Common ({stats.mostCommonCount}x)</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{stats.avgIntensity}/10</div>
                  <div className="stat-label">Average Intensity</div>
                </div>
              </>
            )}
          </div>

          <div className="neuroscience-insight">
            <strong>🧠 Neuroscience Insight:</strong> Naming emotions activates your prefrontal cortex
            and reduces amygdala activity - a process called "affect labeling." This is why journaling
            helps you feel calmer!
          </div>

          <div className="journal-entries">
            {emotions.slice().reverse().map(emotion => (
              <div key={emotion.id} className="journal-entry">
                <div className="entry-header">
                  <div
                    className="emotion-tag"
                    style={{ backgroundColor: getEmotionColor(emotion.category) }}
                  >
                    {emotion.name}
                  </div>
                  <div className="intensity-badge">
                    Intensity: {emotion.intensity}/10
                  </div>
                  <div className="timestamp">
                    {new Date(emotion.timestamp).toLocaleString()}
                  </div>
                </div>

                {emotion.triggers && (
                  <div className="entry-section">
                    <strong>Trigger:</strong> {emotion.triggers}
                  </div>
                )}

                {emotion.bodilySensations.length > 0 && (
                  <div className="entry-section">
                    <strong>Body sensations:</strong>
                    <div className="sensation-tags">
                      {emotion.bodilySensations.map((sensation, idx) => (
                        <span key={idx} className="tag">{sensation}</span>
                      ))}
                    </div>
                  </div>
                )}

                {emotion.thoughts.length > 0 && (
                  <div className="entry-section">
                    <strong>Thoughts:</strong>
                    <ul>
                      {emotion.thoughts.map((thought, idx) => (
                        <li key={idx}>{thought}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          <button className="clear-btn" onClick={onClear}>
            Clear Journal
          </button>
        </>
      )}
    </div>
  );
};
