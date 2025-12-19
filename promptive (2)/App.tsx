import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Library } from './components/Library';
import { MyPrompts } from './components/MyPrompts';
import { AIGenerator } from './components/AIGenerator';
import { FeedbackForm } from './components/FeedbackForm';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { ProfilePage } from './components/ProfilePage';
import { Prompt, User } from './types';
import { AuthService, PromptService } from './services/mockBackend';

const App: React.FC = () => {
  // View state management: 'landing' | 'login' | 'app' | 'profile'
  const [view, setView] = useState<'landing' | 'login' | 'app' | 'profile'>('landing');
  const [activeTab, setActiveTab] = useState('library');
  
  // State
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
             (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  const [user, setUser] = useState<User | null>(null);
  const [systemPrompts, setSystemPrompts] = useState<Prompt[]>([]);
  const [userPrompts, setUserPrompts] = useState<Prompt[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Init Check
  useEffect(() => {
    const initApp = async () => {
      try {
        // Load System Prompts (Always available)
        const sysPrompts = PromptService.getSystemPrompts();
        setSystemPrompts(sysPrompts);

        // Check Auth
        const currentUser = await AuthService.getCurrentUser();
        if (currentUser) {
          setUser(currentUser);
          setView('app');
          loadUserPrompts(currentUser.id);
        } else {
          setView('landing');
        }
      } catch (e) {
        console.error("Initialization failed", e);
      } finally {
        setIsLoading(false);
      }
    };
    initApp();
  }, []);

  const loadUserPrompts = async (userId: string) => {
    const myPrompts = PromptService.getUserPrompts(userId);
    setUserPrompts(myPrompts);
  };

  // Theme effect
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const handleLoginSuccess = async (email: string) => {
    const currentUser = await AuthService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      await loadUserPrompts(currentUser.id);
      setView('app');
    }
  };

  // Save to My Prompts ONLY (Req 6)
  const handleAddPrompt = async (newPromptData: Omit<Prompt, 'id'>) => {
    if (!user) return;
    await PromptService.saveUserPrompt(user.id, newPromptData);
    await loadUserPrompts(user.id);
    setActiveTab('my-prompts'); // Auto-navigate to My Prompts
  };

  const handleDeletePrompt = async (id: string) => {
    if (!user) return;
    await PromptService.deleteUserPrompt(user.id, id);
    await loadUserPrompts(user.id);
  };

  const handleLogout = async () => {
    await AuthService.logout();
    setUser(null);
    setUserPrompts([]); // Clear private data
    setView('landing');
  };

  const handleUpdateUser = async (updatedUser: User) => {
    const savedUser = await AuthService.updateUser(updatedUser);
    setUser(savedUser);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 dark:bg-navy-950">
        <div className="animate-spin w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (view === 'landing') {
    return <LandingPage onEnterApp={() => setView('login')} isDark={isDark} toggleTheme={toggleTheme} />;
  }

  if (view === 'login') {
    return <LoginPage onLogin={handleLoginSuccess} onBack={() => setView('landing')} />;
  }

  if (view === 'profile' && user) {
    return <ProfilePage user={user} onBack={() => setView('app')} onUpdateUser={handleUpdateUser} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans animate-in fade-in duration-500 bg-cream-50 dark:bg-navy-950 transition-colors duration-300">
      <Header 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        isDark={isDark} 
        toggleTheme={toggleTheme}
        onGoHome={() => setView('landing')}
        user={user || undefined}
        onLogout={handleLogout}
        onProfileClick={() => setView('profile')}
      />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 mb-16 md:mb-0">
        {activeTab === 'library' && (
          <Library 
            prompts={systemPrompts} 
            // System prompts are read-only, no user actions except copy which is handled internally
          />
        )}
        {activeTab === 'my-prompts' && (
           <MyPrompts 
             prompts={userPrompts} 
             onDelete={handleDeletePrompt} 
           />
        )}
        {activeTab === 'generator' && <AIGenerator onSave={handleAddPrompt} />}
        {activeTab === 'feedback' && <FeedbackForm />}
      </main>

      <footer className="bg-white dark:bg-navy-900 border-t border-cream-200 dark:border-navy-800 py-8 mt-auto hidden md:block transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 dark:text-slate-500 text-sm font-light">
          <p>&copy; {new Date().getFullYear()} Promptive Inc. Built with React.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
