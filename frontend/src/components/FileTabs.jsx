import React from 'react';
import './FileTabs.css';

export default function FileTabs({ files, activeFileId, onSelectFile }) {
  return (
    <div className="file-tabs">
      {files.map(file => (
        <div 
          key={file.id}
          className={`file-tab ${file.id === activeFileId ? 'active' : ''}`}
          onClick={() => onSelectFile(file.id)}
        >
          {file.name}
        </div>
      ))}
    </div>
  );
}
