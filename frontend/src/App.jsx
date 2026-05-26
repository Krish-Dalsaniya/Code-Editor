import React, { useState } from 'react';
import './App.css';
import { useIDEState } from './hooks/useIDEState';
import FileTree from './components/FileTree';
import FileTabs from './components/FileTabs';
import CodeEditor from './components/CodeEditor';
import ChatPanel from './components/ChatPanel';
import DecisionLog from './components/DecisionLog';
import IntentMode from './components/IntentMode';

function App() {
  const ideState = useIDEState();
  const [activePanel, setActivePanel] = useState('chat'); // 'chat' or 'decisions'

  return (
    <div className="ide-container">
      {/* Left Sidebar - File Tree */}
      <div className="sidebar-left">
        <div className="sidebar-header">EXPLORER</div>
        <FileTree 
          files={ideState.files} 
          activeFileId={ideState.activeFileId} 
          onSelectFile={ideState.setActiveFileId} 
        />
      </div>

      {/* Main Editor Area */}
      <div className="main-editor-area">
        <FileTabs 
          files={ideState.files} 
          activeFileId={ideState.activeFileId} 
          onSelectFile={ideState.setActiveFileId} 
        />
        <div className="editor-content-wrapper">
          {ideState.activeFile ? (
            <CodeEditor 
              file={ideState.activeFile} 
              onChange={(val) => ideState.updateFileContent(ideState.activeFileId, val)}
              onLogDecision={ideState.addDecision}
              setActivePanel={setActivePanel}
            />
          ) : (
            <div className="empty-editor">Select a file to start coding</div>
          )}
        </div>
        
        {/* Footer / Intent Mode Bar */}
        <div className="footer-bar">
          <IntentMode activeFile={ideState.activeFile} />
        </div>
      </div>

      {/* Right Sidebar - AI Tools */}
      <div className="sidebar-right">
        <div className="panel-tabs">
          <button 
            className={`panel-tab ${activePanel === 'chat' ? 'active' : ''}`}
            onClick={() => setActivePanel('chat')}
          >
            AI Chat
          </button>
          <button 
            className={`panel-tab ${activePanel === 'decisions' ? 'active' : ''}`}
            onClick={() => setActivePanel('decisions')}
          >
            Decision Log
          </button>
        </div>
        
        <div className="panel-content">
          {activePanel === 'chat' && (
            <ChatPanel 
              activeFile={ideState.activeFile} 
              chatHistory={ideState.chatHistory}
              addChatMessage={ideState.addChatMessage}
            />
          )}
          {activePanel === 'decisions' && (
            <DecisionLog decisions={ideState.decisions} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
