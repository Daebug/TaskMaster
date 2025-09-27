import React, { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TodoProvider } from './contexts/TodoContext';
import Layout from './components/Layout';
import TodoDashboard from './components/TodoDashboard';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Check for dark mode preference on initial load
  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true' || 
                   window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', String(newDarkMode));
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <TodoProvider>
      <div className={`min-h-screen flex flex-col ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
        <Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
          <TodoDashboard />
        </Layout>
        <Toaster />
      </div>
    </TodoProvider>
  );
};

export default App;