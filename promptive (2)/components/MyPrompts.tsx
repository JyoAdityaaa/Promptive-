import React, { useState, useMemo } from 'react';
import { Prompt, Category } from '../types';
import { CATEGORIES } from '../constants';
import { Copy, Check, Search, Trash2, BookDashed, X, ArrowLeft, Filter, Star, Clock } from 'lucide-react';
import { Button } from './Button';

interface MyPromptsProps {
  prompts: Prompt[];
  onDelete: (id: string) => void;
}

export const MyPrompts: React.FC<MyPromptsProps> = ({ prompts, onDelete }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [filterFavorites, setFilterFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'alpha'>('recent');
  
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [promptToDelete, setPromptToDelete] = useState<string | null>(null);

  // Filter & Sort Logic
  const filteredPrompts = useMemo(() => {
    let result = prompts.filter((p) => {
      // Defensive check for source (although prop should already be filtered)
      if (p.source !== 'user') return false;

      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === null || p.category === selectedCategory;
      const matchesFavorite = filterFavorites ? p.isFavorite : true;

      return matchesSearch && matchesCategory && matchesFavorite;
    });

    return result.sort((a, b) => {
        if (sortBy === 'popular') return b.usageCount - a.usageCount;
        if (sortBy === 'alpha') return a.title.localeCompare(b.title);
        return b.createdAt - a.createdAt; // recent
    });

  }, [prompts, selectedCategory, searchQuery, filterFavorites, sortBy]);

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const initiateDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setPromptToDelete(id);
  };

  const confirmDelete = () => {
    if (promptToDelete) {
        onDelete(promptToDelete);
        if (selectedPrompt?.id === promptToDelete) {
            setSelectedPrompt(null);
        }
        setPromptToDelete(null);
    }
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
                <h2 className="text-3xl font-heading font-semibold tracking-tight text-slate-900 dark:text-white">
                    My Prompts <span className="text-lg font-light text-slate-500 dark:text-slate-400 block sm:inline sm:ml-2">Created by You</span>
                </h2>
             </div>
             <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {filteredPrompts.length} personal prompts
            </div>
          </div>
          
           {/* Controls Bar */}
           <div className="flex flex-col md:flex-row gap-4">
            <button 
              onClick={() => setFilterFavorites(!filterFavorites)}
              className={`p-2.5 rounded-xl border transition-all ${filterFavorites ? 'bg-yellow-100 border-yellow-300 text-yellow-700' : 'bg-white dark:bg-navy-800 border-cream-200 dark:border-navy-700 text-slate-400'}`}
              title="Show Favorites Only"
            >
              <Star size={20} fill={filterFavorites ? "currentColor" : "none"} />
            </button>

            <div className="relative flex-grow">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <input
                type="text"
                placeholder="Search my prompts..."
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
                    <option value="popular">Most Used</option>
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
                        ? 'bg-purple-600 dark:bg-purple-500 text-white border-purple-600 dark:border-purple-500 shadow-md'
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

        {/* Grid - User Prompts */}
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
                  <div className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-800/50">
                    {prompt.category}
                  </div>
                  <div className="flex gap-2">
                    <button
                        onClick={(e) => initiateDelete(e, prompt.id)}
                        className="p-2 rounded-full text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200 cursor-pointer z-20"
                        title="Delete Prompt"
                        type="button"
                    >
                        <Trash2 size={16} />
                    </button>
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
                        <span className="flex items-center gap-1">
                            <Clock size={12} /> {new Date(prompt.createdAt).toLocaleDateString()}
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={(e) => {
                                e.stopPropagation();
                                handleCopy(prompt.content, prompt.id);
                                }}
                                className={`p-1.5 rounded-lg transition-all duration-200 z-20 ${
                                copiedId === prompt.id 
                                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                                    : 'text-slate-400 dark:text-slate-500 hover:bg-cream-50 dark:hover:bg-navy-700 hover:text-brand-600 dark:hover:text-brand-400'
                                }`}
                                type="button"
                            >
                                {copiedId === prompt.id ? <Check size={14} /> : <Copy size={14} />}
                            </button>
                        </div>
                   </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <div className="mx-auto w-16 h-16 bg-white dark:bg-navy-800 border border-cream-200 dark:border-navy-700 shadow-stripe rounded-2xl flex items-center justify-center mb-6 transform transition-colors duration-300">
                 <BookDashed className="text-slate-300 dark:text-slate-500" size={32} />
              </div>
              <h3 className="text-lg font-heading font-medium text-slate-900 dark:text-white">No prompts yet</h3>
              <p className="text-slate-500 dark:text-slate-400 mt-2 font-light max-w-sm mx-auto">
                Prompts generated in the AI Generator will appear here. Start creating to build your personal library.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {promptToDelete && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4" style={{ perspective: '1000px' }}>
          <div 
             className="absolute inset-0 bg-navy-900/40 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-300" 
             onClick={() => setPromptToDelete(null)}
          />
          <div className="relative w-full max-w-sm bg-white dark:bg-navy-800 rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200 border border-cream-200 dark:border-navy-700">
            <h3 className="text-xl font-heading font-semibold text-slate-900 dark:text-white mb-2">Delete Prompt?</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm leading-relaxed">
                Are you sure you want to delete this prompt? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setPromptToDelete(null)}>Cancel</Button>
                <Button variant="danger" onClick={confirmDelete}>Delete</Button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal (My Prompts - Includes Delete) */}
      {selectedPrompt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" style={{ perspective: '1000px' }}>
          <div 
            className="absolute inset-0 bg-navy-900/40 dark:bg-black/80 backdrop-blur-md transition-opacity duration-300" 
            onClick={() => setSelectedPrompt(null)}
          />
          <div className="relative w-full md:w-[65%] max-w-4xl bg-white dark:bg-navy-800 rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-300 ease-out border border-cream-200 dark:border-navy-700">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-cream-100 dark:border-navy-700 shrink-0 bg-white/50 dark:bg-navy-800/50 backdrop-blur-sm rounded-t-2xl">
               <div className="flex items-center gap-4 overflow-hidden">
                 <Button 
                   variant="ghost" 
                   size="sm" 
                   onClick={() => setSelectedPrompt(null)}
                   className="hidden sm:flex dark:text-slate-300"
                 >
                   <ArrowLeft size={16} className="mr-2" />
                   Back
                 </Button>
                 <div className="h-6 w-px bg-cream-200 dark:bg-navy-700 hidden sm:block"></div>
                 <h3 className="text-2xl font-heading font-semibold text-slate-900 dark:text-white truncate pr-4">{selectedPrompt.title}</h3>
               </div>
               <div className="flex items-center gap-2">
                <button
                    onClick={(e) => initiateDelete(e, selectedPrompt.id)}
                    className="p-2 rounded-full text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200"
                    title="Delete Prompt"
                    type="button"
                >
                    <Trash2 size={20} />
                </button>
                <button 
                    onClick={() => setSelectedPrompt(null)}
                    className="p-2 rounded-full text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-700 transition-colors"
                    type="button"
                >
                    <X size={24} />
                </button>
               </div>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto p-8 space-y-8 custom-scrollbar">
              <div className="space-y-3">
                 <div className="flex gap-2">
                     <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-800/50">
                        {selectedPrompt.category}
                     </span>
                 </div>
                 <p className="text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                   {selectedPrompt.description}
                 </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-heading font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">Prompt</h4>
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

              <div className="flex items-center justify-between pt-6 border-t border-cream-100 dark:border-navy-700 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                     <Clock size={14} /> Created {new Date(selectedPrompt.createdAt).toLocaleDateString()}
                  </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};