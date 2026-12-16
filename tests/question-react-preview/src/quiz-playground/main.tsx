import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './quiz-playground.css';
import { QuizPlaygroundApp } from './QuizPlaygroundApp';

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <QuizPlaygroundApp />
    </StrictMode>
  );
}
