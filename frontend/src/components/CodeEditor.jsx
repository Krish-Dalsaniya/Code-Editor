import React, { useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import { BookOpen } from 'lucide-react';
import './CodeEditor.css';
import axios from 'axios';

export default function CodeEditor({ file, onChange, onLogDecision, setActivePanel }) {
  const editorRef = useRef(null);
  const [selectedText, setSelectedText] = useState('');
  const [isLogging, setIsLogging] = useState(false);

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor;

    editor.onDidChangeCursorSelection((e) => {
      const selection = editor.getModel().getValueInRange(e.selection);
      setSelectedText(selection);
    });
  }

  const handleLogDecision = async () => {
    if (!selectedText) return;
    
    setIsLogging(true);
    setActivePanel('decisions'); // switch to decisions panel

    try {
      const fileContext = editorRef.current.getValue();
      const res = await axios.post('http://localhost:5000/api/decision', {
        highlightedCode: selectedText,
        fileContext,
        language: file.language
      });

      onLogDecision({
        codeSnippet: selectedText,
        explanation: res.data.reply,
        file: file.name
      });
    } catch (error) {
      console.error("Failed to log decision:", error);
    } finally {
      setIsLogging(false);
    }
  };

  return (
    <div className="code-editor-container">
      {selectedText && selectedText.trim().length > 0 && (
        <div className="floating-action-bar">
          <button 
            className="btn-log-decision" 
            onClick={handleLogDecision}
            disabled={isLogging}
          >
            <BookOpen size={14} style={{ marginRight: '6px' }} />
            {isLogging ? 'Logging...' : 'Log Decision'}
          </button>
        </div>
      )}
      <Editor
        height="100%"
        width="100%"
        theme="vs-dark"
        language={file.language}
        value={file.content}
        onChange={onChange}
        onMount={handleEditorDidMount}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: 'var(--font-mono)',
          padding: { top: 16 },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
        }}
      />
    </div>
  );
}
