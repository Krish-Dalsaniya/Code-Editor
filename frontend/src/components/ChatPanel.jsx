import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import './ChatPanel.css';
import axios from 'axios';

export default function ChatPanel({ activeFile, chatHistory, addChatMessage }) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || !activeFile) return;

    const userMessage = { role: 'user', content: input };
    addChatMessage(userMessage);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for API (excluding the current one we just added locally, wait, we need to pass it)
      const apiMessages = [...chatHistory.map(m => ({ role: m.role, content: m.content })), userMessage];
      
      const res = await axios.post('http://localhost:5000/api/chat', {
        messages: apiMessages,
        fileContext: activeFile.content,
        language: activeFile.language
      });

      addChatMessage({ role: 'assistant', content: res.data.reply });
    } catch (error) {
      console.error("Chat Error:", error);
      addChatMessage({ role: 'assistant', content: '**Error**: Failed to get a response from the AI.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-panel">
      <div className="chat-messages">
        {chatHistory.length === 0 && (
          <div className="chat-empty">
            <Bot size={32} color="var(--text-muted)" style={{ marginBottom: '10px' }}/>
            <p>Ask Groq a question about {activeFile?.name || 'your code'}.</p>
          </div>
        )}
        {chatHistory.map((msg, idx) => (
          <div key={idx} className={`chat-message ${msg.role}`}>
            <div className="msg-avatar">
              {msg.role === 'assistant' ? <Bot size={18} /> : <User size={18} />}
            </div>
            <div className="msg-content">
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="chat-message assistant">
            <div className="msg-avatar"><Bot size={18} /></div>
            <div className="msg-content typing-indicator">
              <span>.</span><span>.</span><span>.</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          placeholder="Ask something about the current file..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={!activeFile}
        />
        <button onClick={handleSend} disabled={isLoading || !input.trim() || !activeFile}>
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
