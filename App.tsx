
import React from 'react';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 font-sans flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-3xl flex flex-col h-[90vh] bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700">
        <header className="p-6 border-b border-gray-200 dark:border-slate-700">
          <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
            LongevityAI
          </h1>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-1">
            Your evidence-based guide to longevity claims and supplements.
          </p>
        </header>
        <ChatInterface />
        <footer className="p-4 text-center text-xs text-gray-400 dark:text-gray-500 border-t border-gray-200 dark:border-slate-700">
          <p>Disclaimer: LongevityAI provides information based on scientific literature and is not a substitute for professional medical advice. Always consult a healthcare provider.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
