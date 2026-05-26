import React from 'react';
import './FileTree.css';
import { File, FileJson, FileCode2 } from 'lucide-react';

function getFileIcon(filename) {
  if (filename.endsWith('.js') || filename.endsWith('.jsx')) return <FileCode2 size={16} color="#e3c43b" />;
  if (filename.endsWith('.py')) return <FileCode2 size={16} color="#3572A5" />;
  if (filename.endsWith('.json')) return <FileJson size={16} color="#cb3837" />;
  return <File size={16} color="#858585" />;
}

export default function FileTree({ files, activeFileId, onSelectFile }) {
  return (
    <div className="file-tree">
      {files.map(file => (
        <div 
          key={file.id} 
          className={`file-tree-item ${file.id === activeFileId ? 'active' : ''}`}
          onClick={() => onSelectFile(file.id)}
        >
          <span className="file-icon">{getFileIcon(file.name)}</span>
          <span className="file-name">{file.name}</span>
        </div>
      ))}
    </div>
  );
}
