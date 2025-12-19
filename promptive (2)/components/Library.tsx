import React, { useState, useMemo } from 'react';
import { Prompt, Category } from '../types';
import { CATEGORIES } from '../constants';
import { Copy, Check, Search, Filter, X, ArrowLeft, Star, Clock, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

interface LibraryProps {
  prompts: Prompt[];
}

export const Library: React.FC<LibraryProps> = ({ prompts }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'alpha'>('recent');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);

  // Filter Logic: Pure system prompts (enforced by prop but double checked here just in case)
  const filteredPrompts = useMemo(() => {
    let result = prompts.filter((p) => {
      // Defensive check for system source
      if (p.source !== 'system' && !p.isSystem) return false;

      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === null || p.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Sort Logic
    return result.sort((a, b) => {
        if (sortBy === 'popular') return b.usageCount - a.usageCount;
        if (sortBy === 'alpha') return a.title.localeCompare(b.title);
        return b.createdAt - a.createdAt; // recent
    });

  }, [prompts, selectedCategory, searchQuery, sortBy]);

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    // In a real app, you might trigger a global toast. Here, local feedback suffices.
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleCategory = (cat: Category) => {
      setSelectedCategory(prev => prev === cat ? null : cat);
  };

  return (
    <>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Header Section */}
        <div className="flex flex-col gap-6 pb-6 border-b border-cream-200 dark:border-navy-700 transition-colors duration-300">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
                <h2 className="text-3xl font-heading font-semibold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                    Library <span className="text-sm font-normal text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 px-3 py-1 rounded-full border border-brand-100 dark:border-brand-800/30 flex items-center gap-1"><ShieldCheck size={14}/> System Prompts</span>
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-lg font-light">
                Official, high-quality prompts curated for professionals.
                </p>
            </div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Showing {filteredPrompts.length} system prompts
            </div>
          </div>
          
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <input
                type="text"
                placeholder="Search titles, tags, content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-navy-800 border border-cream-200 dark:border-navy-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 dark:focus:ring-brand-500/20 focus:border-brand-500 dark:text-white transition-all shadow-sm text-sm"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-4 py-2.5 bg-white dark:bg-navy-800 border border-cream-200 dark:border-navy-700 rounded-xl text-sm text-slate-600 dark:text-slate-300 focus:ring-2 focus:ring-brand-500/20 outline-none cursor-pointer hover:border-brand-300 transition-colors"
                >
                    <option value="recent">Most Recent</option>
                    <option value="popular">Most Popular</option>
                    <option value="alpha">Alphabetical</option>
                </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mr-2 flex items-center gap-1 font-light py-1.5">
                <Filter size={12} /> Categories:
            </span>
            {CATEGORIES.map(cat => (
                <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${
                        selectedCategory === cat
                        ? 'bg-brand-600 dark:bg-brand-500 text-white border-brand-600 dark:border-brand-500 shadow-md'
                        : 'bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400 border-cream-200 dark:border-navy-700 hover:border-brand-300 dark:hover:border-navy-600'
                    }`}
                >
                    {cat}
                </button>
            ))}
             {selectedCategory && (
                <button onClick={() => setSelectedCategory(null)} className="px-3 py-1 text-xs text-red-500 hover:text-red-600 underline">
                    Clear
                </button>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrompts.length > 0 ? (
            filteredPrompts.map((prompt) => (
              <div 
                key={prompt.id} 
                onClick={() => setSelectedPrompt(prompt)}
                className="group relative bg-white dark:bg-navy-800 rounded-2xl border border-cream-200 dark:border-navy-700 shadow-soft dark:shadow-none hover:shadow-stripe-hover hover:-translate-y-1 transition-all duration-500 p-6 flex flex-col h-full overflow-hidden cursor-pointer isolate"
              >
                {/* Diagonal Glow Sweep Effect */}
                <div className="card-glow-wrapper">
                    <div className="card-glow-sweep"></div>
                </div>

                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="flex flex-wrap gap-2">
                    <div className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 border border-brand-100 dark:border-brand-800/30">
                      {prompt.category}
                    </div>
                  </div>
                  
                  {/* System Badge */}
                  <div className="text-slate-300 dark:text-slate-600" title="System Prompt">
                     <ShieldCheck size={18} />
                  </div>
                </div>

                <h3 className="text-lg font-heading font-semibold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {prompt.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 flex-grow leading-relaxed line-clamp-3 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                  {prompt.description}
                </p>

                <div className="pt-5 border-t border-cream-100 dark:border-navy-700 mt-auto space-y-4 relative z-10">
                   <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 mt-2">
                      <span className="flex items-center gap-1">Used {prompt.usageCount || 0} times</span>
                      <Button 
                         size="sm" 
                         variant="ghost"
                         className="h-7 px-2"
                         onClick={(e) => {
                             e.stopPropagation();
                             handleCopy(prompt.content, prompt.id);
                         }}
                      >
                         {copiedId === prompt.id ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                      </Button>
                   </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <div className="mx-auto w-16 h-16 bg-white dark:bg-navy-800 border border-cream-200 dark:border-navy-700 shadow-stripe rounded-2xl flex items-center justify-center mb-6 transform rotate-3 transition-colors duration-300">
                 <Search className="text-slate-300 dark:text-slate-500" size={32} />
              </div>
              <h3 className="text-lg font-heading font-medium text-slate-900 dark:text-white">No prompts found</h3>
              <p className="text-slate-500 dark:text-slate-400 mt-2 font-light">Adjust your search or filters to see more.</p>
              <Button 
                variant="secondary" 
                className="mt-6 dark:bg-navy-800 dark:text-white dark:border-navy-700"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* System Prompt Modal - READ ONLY (Copy Only) */}
      {selectedPrompt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" style={{ perspective: '1000px' }}>
          <div 
            className="absolute inset-0 bg-navy-900/40 dark:bg-black/80 backdrop-blur-md transition-opacity duration-300" 
            onClick={() => setSelectedPrompt(null)}
          />
          <div className="relative w-full md:w-[65%] max-w-4xl bg-white dark:bg-navy-800 rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-300 ease-out border border-cream-200 dark:border-navy-700">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-cream-100 dark:border-navy-700 shrink-0 bg-white/50 dark:bg-navy-800/50 backdrop-blur-sm rounded-t-2xl">
               <div className="flex items-center gap-3 overflow-hidden">
                 <div className="p-2 bg-brand-50 dark:bg-navy-700 rounded-lg text-brand-600 dark:text-brand-400">
                    <ShieldCheck size={20} />
                 </div>
                 <h3 className="text-2xl font-heading font-semibold text-slate-900 dark:text-white truncate pr-4">{selectedPrompt.title}</h3>
               </div>
              <button 
                onClick={() => setSelectedPrompt(null)}
                className="p-2 rounded-full text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-700 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto p-8 space-y-8 custom-scrollbar">
              
              <div className="space-y-3">
                 <div className="flex gap-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 border border-brand-100 dark:border-brand-800/30">
                        {selectedPrompt.category}
                    </span>
                    {selectedPrompt.subcategory && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-navy-600">
                            {selectedPrompt.subcategory}
                        </span>
                    )}
                 </div>
                 <p className="text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                   {selectedPrompt.description}
                 </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-heading font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">Prompt Content</h4>
                  <Button 
                    size="sm" 
                    variant="secondary"
                    onClick={() => handleCopy(selectedPrompt.content, 'modal-' + selectedPrompt.id)}
                    className="h-8 text-xs font-medium dark:bg-navy-700 dark:text-slate-200 dark:border-navy-600 dark:hover:bg-navy-600"
                  >
                    {copiedId === 'modal-' + selectedPrompt.id ? (
                       <span className="flex items-center text-green-600 dark:text-green-400"><Check size={14} className="mr-1.5" /> Copied to Clipboard</span>
                    ) : (
                       <span className="flex items-center"><Copy size={14} className="mr-1.5" /> Copy to Clipboard</span>
                    )}
                  </Button>
                </div>
                <div className="relative group rounded-xl border border-cream-200 dark:border-navy-700 bg-cream-50 dark:bg-navy-900/50 p-6 shadow-inner overflow-hidden">
                   <pre className="relative z-10 font-mono text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                     {selectedPrompt.content}
                   </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};