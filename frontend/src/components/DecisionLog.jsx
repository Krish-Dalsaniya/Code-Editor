import React from 'react';
import { BookOpen } from 'lucide-react';
import './DecisionLog.css';

export default function DecisionLog({ decisions }) {
  if (decisions.length === 0) {
    return (
      <div className="decision-log empty">
        <BookOpen size={32} color="var(--text-muted)" style={{ marginBottom: '10px' }} />
        <p>Highlight code in the editor and click "Log Decision" to save explanations here.</p>
      </div>
    );
  }

  return (
    <div className="decision-log">
      {decisions.map((decision) => (
        <div key={decision.id} className="decision-card">
          <div className="decision-header">
            <span className="file-badge">{decision.file}</span>
            <span className="timestamp">
              {new Date(decision.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <div className="decision-code">
            <pre><code>{decision.codeSnippet}</code></pre>
          </div>
          <div className="decision-explanation">
            {decision.explanation}
          </div>
        </div>
      ))}
    </div>
  );
}
