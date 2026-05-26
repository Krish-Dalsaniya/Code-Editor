import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const initialFiles = [
  {
    id: uuidv4(),
    name: 'main.js',
    language: 'javascript',
    content: '// Welcome to the AI Code Editor\n\nfunction greet(name) {\n  console.log(`Hello, ${name}!`);\n}\n\ngreet("World");\n'
  },
  {
    id: uuidv4(),
    name: 'utils.py',
    language: 'python',
    content: 'def add(a, b):\n    return a + b\n\nprint(add(2, 3))\n'
  }
];

export function useIDEState() {
  const [files, setFiles] = useState(initialFiles);
  const [activeFileId, setActiveFileId] = useState(initialFiles[0].id);
  const [chatHistory, setChatHistory] = useState([]);
  const [decisions, setDecisions] = useState([]);

  const activeFile = files.find(f => f.id === activeFileId);

  const updateFileContent = (id, newContent) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, content: newContent } : f));
  };

  const addDecision = (decision) => {
    setDecisions(prev => [{ ...decision, id: uuidv4(), timestamp: new Date() }, ...prev]);
  };

  const addChatMessage = (message) => {
    setChatHistory(prev => [...prev, message]);
  };

  return {
    files,
    activeFileId,
    setActiveFileId,
    activeFile,
    updateFileContent,
    chatHistory,
    addChatMessage,
    decisions,
    addDecision
  };
}
