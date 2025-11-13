import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App'; // garante que App.js exporta o componente corretamente

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);