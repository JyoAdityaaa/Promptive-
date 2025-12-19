import React, { useState, useRef, useEffect } from 'react';
import { LayoutGrid, Sparkles, MessageSquare, Sun, Moon, ArrowLeft, LogOut, User as UserIcon, Bookmark } from 'lucide-react';
import { NavItem, User } from '../types';

interface HeaderProps {
  activeTab: string;
  onTabChange: (id: string) => void;
  isDark: boolean;
  toggleTheme: () => void;
  onGoHome: () => void;
  user?: User;
  onLogout?: () => void;
  onProfileClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  activeTab, 
  onTabChange, 
  isDark, 
  toggleTheme, 
  onGoHome,
  user,
  onLogout,
  onProfileClick
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navItems: NavItem[] = [
    { id: 'library', label: 'Library', icon: <LayoutGrid size={18} /> },
    { id: 'my-prompts', label: 'My Prompts', icon: <Bookmark size={18} /> },
    { id: 'generator', label: 'AI Generator', icon: <Sparkles size={18} /> },
    { id: 'feedback', label: 'Feedback', icon: <MessageSquare size={18} /> },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-cream-50/80 dark:bg-navy-950/80 backdrop-blur-lg border-b border-cream-200/50 dark:border-navy-700/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20"> 
          {/* Back Button instead of Logo */}
          <button 
            onClick={onGoHome}
            className="flex items-center gap-2 group cursor-pointer text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-white dark:bg-navy-800 flex items-center justify-center border border-cream-200 dark:border-navy-700 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <ArrowLeft size={18} />
            </div>
            <span className="text-lg font-heading font-semibold tracking-tight">Home</span>
          </button>

          <nav className="hidden md:flex items-center bg-white/60 dark:bg-navy-900/60 p-1.5 rounded-full border border-cream-200/60 dark:border-navy-700/60 shadow-sm backdrop-blur-sm transition-colors duration-300">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-heading font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-500 text-white shadow-md'
                      : 'text-slate-500 dark:text-slate-400 hover:text-brand-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-navy-800/80'
                  }`}
                >
                  {React.cloneElement(item.icon as React.ReactElement<any>, { size: 16, className: isActive ? 'text-white' : 'text-current' })}
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
             <button 
               onClick={toggleTheme}
               className="p-2.5 rounded-full text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-navy-800 hover:text-brand-600 dark:hover:text-brand-400 border border-transparent hover:border-cream-200 dark:hover:border-navy-700 transition-all duration-200"
               aria-label="Toggle Theme"
             >
               {isDark ? <Sun size={20} /> : <Moon size={20} />}
             </button>

             {/* User Profile Dropdown */}
             {user && (
               <div className="relative" ref={dropdownRef}>
                 <button 
                   onClick={() => setIsProfileOpen(!isProfileOpen)}
                   className="flex items-center gap-2 p-1 pl-2 pr-1 rounded-full bg-white dark:bg-navy-800 border border-cream-200 dark:border-navy-700 hover:border-brand-300 dark:hover:border-navy-600 transition-all group"
                 >
                   <span className="text-xs font-medium text-slate-700 dark:text-slate-300 hidden sm:block">{user.name}</span>
                   <div className="w-8 h-8 rounded-full bg-brand-600 dark:bg-brand-500 flex items-center justify-center overflow-hidden shadow-md group-hover:scale-105 transition-transform">
                      <span className="text-white font-bold text-xs">{user.name.charAt(0).toUpperCase()}</span>
                   </div>
                 </button>

                 {isProfileOpen && (
                   <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-navy-800 rounded-xl shadow-soft dark:shadow-dark-glow border border-cream-100 dark:border-navy-700 py-2 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                     <div className="px-4 py-3 border-b border-cream-100 dark:border-navy-700 mb-2">
                       <p className="text-sm font-medium text-slate-900 dark:text-white">{user.name}</p>
                       <p className="text-xs text-slate-500 truncate">{user.email}</p>
                     </div>
                     <button 
                       onClick={() => {
                         setIsProfileOpen(false);
                         if(onProfileClick) onProfileClick();
                       }}
                       className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-cream-50 dark:hover:bg-navy-700 flex items-center gap-2"
                     >
                       <UserIcon size={16} /> My Profile
                     </button>
                     <div className="h-px bg-cream-100 dark:bg-navy-700 my-2"></div>
                     <button 
                       onClick={() => {
                         setIsProfileOpen(false);
                         if(onLogout) onLogout();
                       }}
                       className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                     >
                       <LogOut size={16} /> Sign Out
                     </button>
                   </div>
                 )}
               </div>
             )}
             
             {/* Mobile Menu Icon */}
             <button className="md:hidden p-2 text-slate-500 dark:text-slate-400 hover:text-brand-900 dark:hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
             </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Nav Bar (Bottom) */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 bg-white/90 dark:bg-navy-800/90 backdrop-blur-xl border border-cream-200 dark:border-navy-700 rounded-2xl shadow-stripe px-6 py-4 flex justify-around items-center z-50">
         {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex flex-col items-center gap-1 transition-all duration-200 ${
                    isActive ? 'text-brand-500 scale-110' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {React.cloneElement(item.icon as React.ReactElement<any>, { size: 24, strokeWidth: isActive ? 2.5 : 2 })}
                </button>
              );
            })}
      </div>
    </header>
  );
};
