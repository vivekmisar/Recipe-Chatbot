
import React from 'react';
import Scene from './components/Scene';
import ChatInterface from './components/ChatInterface';
import './styles/App.css';

function App() {
  return (
    <div className="app-container">
      <div className="scene-wrapper">
        <Scene />
      </div>
      <div className="chat-wrapper">
        <ChatInterface />
      </div>
    </div>
  );
}

export default App;
