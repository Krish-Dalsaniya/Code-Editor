import React, { useState } from 'react';
import { Lightbulb, X } from 'lucide-react';
import './IntentMode.css';
import axios from 'axios';

export default function IntentMode({ activeFile }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState('');

  const handleAnalyze = async () => {
    if (!activeFile) return;
    
    setIsOpen(true);
    setIsAnalyzing(true);
    setResult('');

    try {
      const res = await axios.post('http://localhost:5000/api/intent', {
        code: activeFile.content,
        language: activeFile.language
      });
      setResult(res.data.reply);
    } catch (error) {
      console.error("Intent Analysis Error:", error);
      setResult("**Error**: Failed to analyze intent.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <>
      <button 
        className="intent-trigger-btn"
        onClick={handleAnalyze}
        disabled={!activeFile || isAnalyzing}
      >
        <Lightbulb size={14} style={{ marginRight: '6px' }} />
        {isAnalyzing ? 'Analyzing...' : 'Analyze Intent & Optimize'}
      </button>

      {isOpen && (
        <div className="intent-modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="intent-modal" onClick={e => e.stopPropagation()}>
            <div className="intent-modal-header">
              <div className="title">
                <Lightbulb size={16} color="var(--accent-color)" />
                Intent Analysis & Optimizations
              </div>
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="intent-modal-content">
              {isAnalyzing ? (
                <div className="loading-state">
                  <div className="spinner"></div>
                  <p>Analyzing code intent...</p>
                </div>
              ) : (
                <div className="markdown-body">
                  {result}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
