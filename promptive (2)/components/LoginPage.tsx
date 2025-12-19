import React, { useState } from 'react';
import { Button } from './Button';
import { Sparkles, ArrowLeft, Mail, Lock, User as UserIcon, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { AuthService } from '../services/mockBackend';

interface LoginPageProps {
  onLogin: (email: string) => void;
  onBack: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = () => {
    // JS Validation Logic
    if (!email) return "Email is required.";
    if (!password) return "Password is required.";
    
    // Accept standard email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email address.";

    // Password >= 3 chars
    if (password.length < 3) return "Password must be at least 3 characters.";

    if (isRegistering && !name) return "Name is required for registration.";

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    
    setIsLoading(true);

    try {
      if (isRegistering) {
        await AuthService.register(name, email, password);
      } else {
        await AuthService.login(email, password);
      }
      onLogin(email);
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-navy-950 flex flex-col justify-center items-center p-4 transition-colors duration-300">
      
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-white transition-colors"
      >
        <ArrowLeft size={20} />
        <span className="font-heading font-medium">Back to Home</span>
      </button>

      <div className="w-full max-w-md bg-white dark:bg-navy-800 rounded-2xl shadow-soft dark:shadow-none dark:border dark:border-navy-700 p-8 md:p-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-brand-500 rounded-xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-brand-500/30">
            <Sparkles size={24} fill="currentColor" />
          </div>
          <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">{isRegistering ? 'Create Account' : 'Welcome back'}</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">{isRegistering ? 'Start building your library.' : 'Sign in to access your prompts.'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {isRegistering && (
             <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <UserIcon size={18} />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-cream-200 dark:border-navy-700 bg-cream-50 dark:bg-navy-900 focus:bg-white dark:focus:bg-navy-800 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all dark:text-white"
                    placeholder="Your Name"
                    autoComplete="name"
                  />
                </div>
              </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail size={18} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-cream-200 dark:border-navy-700 bg-cream-50 dark:bg-navy-900 focus:bg-white dark:focus:bg-navy-800 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all dark:text-white"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="space-y-2">
             <div className="flex justify-between items-center">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Password</label>
             </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 rounded-lg border border-cream-200 dark:border-navy-700 bg-cream-50 dark:bg-navy-900 focus:bg-white dark:focus:bg-navy-800 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all dark:text-white"
                placeholder="Min 3 chars"
                autoComplete="current-password"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          {error && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-800/30 text-sm animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={16} className="shrink-0" />
                <p>{error}</p>
            </div>
          )}

          <Button 
            type="submit" 
            size="lg" 
            className="w-full shadow-lg shadow-brand-500/20" 
            isLoading={isLoading}
          >
            {isRegistering ? 'Sign Up' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
          <button 
            onClick={() => { setIsRegistering(!isRegistering); setError(null); }} 
            className="text-brand-600 hover:underline font-semibold"
          >
             {isRegistering ? 'Sign in' : 'Sign up'}
          </button>
        </div>
      </div>
    </div>
  );
};