import React, { useState } from 'react';

const EDUCATION_TOPICS = [
  {
    title: 'The Stress Response System',
    icon: '⚡',
    content: `Your stress response involves three key brain structures:

**Amygdala:** Your alarm system. Detects threats and triggers the fight-or-flight response in milliseconds - faster than conscious thought.

**Hypothalamus:** Activates your sympathetic nervous system, releasing adrenaline and cortisol (stress hormones).

**Prefrontal Cortex:** Your rational mind. Can override the amygdala's response, but only when you engage it consciously.

When stressed, blood flow shifts from the prefrontal cortex to the amygdala - this is why it's hard to think clearly when anxious!`,
  },
  {
    title: 'Neuroplasticity & Healing',
    icon: '🧠',
    content: `Your brain is constantly changing based on your experiences - this is neuroplasticity.

**Good news:** You can rewire stress responses!

- Each time you practice a new coping skill, you strengthen new neural pathways
- With repetition, healthier responses become automatic
- The brain doesn't distinguish between physical and mental practice
- Meditation can actually increase gray matter in the prefrontal cortex

**Timeline:** New habits start forming neural connections in 3-4 weeks, and become automatic in 2-3 months.`,
  },
  {
    title: 'The Vagus Nerve',
    icon: '🌊',
    content: `The vagus nerve is your body's "reset button" for stress.

**What it does:**
- Connects your brain to your heart, lungs, and digestive system
- Activates the parasympathetic ("rest and digest") nervous system
- Counteracts the stress response

**How to activate it:**
- Deep, slow breathing (especially long exhales)
- Cold water on your face
- Humming or singing
- Social connection and laughter

High vagal tone = better stress resilience and emotional regulation.`,
  },
  {
    title: 'Why Emotions Are Physical',
    icon: '💓',
    content: `Emotions aren't just "in your head" - they're embodied experiences.

**The Process:**
1. Your brain detects a stimulus (conscious or unconscious)
2. The amygdala triggers physiological changes
3. Your body changes: heart rate, breathing, muscle tension, hormones
4. Your brain interprets these bodily changes as "emotion"

**This explains why:**
- Anxiety feels like a racing heart
- Sadness feels heavy
- Anger feels hot and tense

**The upside:** Changing your body (breathing, movement, posture) can change your emotional state!`,
  },
  {
    title: 'The Window of Tolerance',
    icon: '🎯',
    content: `Your "window of tolerance" is the zone where you can function optimally.

**Hyperarousal (above the window):**
- Anxiety, panic, racing thoughts
- Fight-or-flight activated
- Can't calm down

**Hypoarousal (below the window):**
- Shutdown, numbness, dissociation
- Freeze response
- Can't engage

**In the window:**
- Present and grounded
- Can think clearly
- Emotions are manageable

**Goal:** Expand your window through practice. Techniques like breathing exercises and mindfulness physically expand your capacity to handle stress.`,
  },
  {
    title: 'Cortisol vs. Growth',
    icon: '⚖️',
    content: `Chronic stress keeps cortisol elevated, which affects your brain:

**High Cortisol Effects:**
- Shrinks the hippocampus (memory center)
- Enlarges the amygdala (fear center)
- Weakens prefrontal cortex connections
- Impairs learning and memory

**Recovery:**
- Exercise reduces cortisol and increases BDNF (brain growth factor)
- Sleep consolidates new neural pathways
- Social connection releases oxytocin (counteracts cortisol)
- Mindfulness reduces amygdala activation

Even 20 minutes of stress-relief daily can start reversing these effects!`,
  },
];

export const NeuroEducation: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);

  return (
    <div className="neuro-education">
      <h2>Understanding Your Brain & Stress</h2>
      <p className="subtitle">Knowledge is power - understanding the neuroscience helps you heal</p>

      <div className="topics-grid">
        {EDUCATION_TOPICS.map((topic, idx) => (
          <div
            key={idx}
            className={`topic-card ${selectedTopic === idx ? 'expanded' : ''}`}
            onClick={() => setSelectedTopic(selectedTopic === idx ? null : idx)}
          >
            <div className="topic-header">
              <span className="topic-icon">{topic.icon}</span>
              <h3>{topic.title}</h3>
            </div>

            {selectedTopic === idx && (
              <div className="topic-content">
                {topic.content.split('\n\n').map((paragraph, pIdx) => {
                  // Check if paragraph starts with **
                  if (paragraph.trim().startsWith('**')) {
                    const parts = paragraph.split('**');
                    return (
                      <p key={pIdx}>
                        <strong>{parts[1]}</strong>
                        {parts[2]}
                      </p>
                    );
                  }
                  return <p key={pIdx}>{paragraph}</p>;
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bottom-note">
        <p>
          <strong>Remember:</strong> This app provides educational information and coping tools,
          but is not a replacement for professional mental health care. If you're struggling with
          severe or persistent stress, anxiety, or depression, please reach out to a mental health
          professional.
        </p>
      </div>
    </div>
  );
};
