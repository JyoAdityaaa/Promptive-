import React, { useState } from 'react';
import { Button } from './Button';
import { ArrowRight, Sparkles, Zap, Code2, Layout, Sun, Moon, Check, Globe, Coffee, Moon as MoonIcon, XCircle, CheckCircle2, ArrowRightLeft, MessageSquare, Image as ImageIcon } from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp, isDark, toggleTheme }) => {
  const [activeSolution, setActiveSolution] = useState<'communication' | 'coding' | 'creative'>('communication');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const solutionsData = {
    communication: {
      title: "Professional Communication",
      before: "send files pls",
      after: "Hi Team, could you please share the updated project files at your earliest convenience? Thank you!",
      icon: <MessageSquare size={20} />,
      color: "blue"
    },
    coding: {
      title: "Code Generation",
      before: "make a button in react",
      after: "Create a reusable, responsive React Button component using Tailwind CSS. Include variants for 'primary', 'secondary', and 'ghost', and handle loading states.",
      icon: <Code2 size={20} />,
      color: "purple"
    },
    creative: {
      title: "Image Generation",
      before: "cat picture",
      after: "Cinematic portrait of a fluffy Maine Coon cat sitting on a vintage velvet armchair, soft golden hour lighting, 85mm lens, photorealistic, 8k resolution.",
      icon: <ImageIcon size={20} />,
      color: "pink"
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-navy-950 font-sans overflow-x-hidden transition-colors duration-500 selection:bg-brand-500 selection:text-white">
      
      {/* Cinematic Navigation */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-cream-50/80 dark:bg-navy-950/80 backdrop-blur-xl border-b border-cream-200/50 dark:border-navy-700/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-brand-500/30">
              <Sparkles size={18} fill="currentColor" />
            </div>
            <span className="text-xl font-bold font-heading tracking-tight text-slate-900 dark:text-white">Promptive</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <button onClick={() => scrollToSection('solutions')} className="hover:text-brand-500 transition-colors">Solutions</button>
            <button onClick={() => scrollToSection('features')} className="hover:text-brand-500 transition-colors">Features</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-brand-500 transition-colors">Pricing</button>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
               onClick={toggleTheme}
               className="p-2.5 rounded-full hover:bg-cream-200 dark:hover:bg-navy-800 text-slate-500 dark:text-slate-400 transition-colors"
               aria-label="Toggle Theme"
             >
               {isDark ? <Sun size={20} /> : <MoonIcon size={20} />}
             </button>
            <Button size="sm" onClick={onEnterApp} className="hidden sm:inline-flex shadow-glow">
              Sign In
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Split Layout & Float Animation */}
      <div className="relative pt-32 pb-12 lg:pt-40 lg:pb-24 overflow-hidden">
        {/* Background Mesh - Cream/Warm Light Mode, Deep Navy Dark Mode */}
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-300/20 dark:bg-brand-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-40 animate-float"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-orange-200/20 dark:bg-blue-600/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-40 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Content */}
            <div className="text-left flex flex-col items-start order-2 lg:order-1">
              {/* "Hi" Animation Badge */}
              <div className="mb-8 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream-100 dark:bg-navy-800/50 text-brand-600 dark:text-brand-300 text-xs font-medium border border-cream-200 dark:border-navy-700 animate-hi-pulse">
                 <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                  </span>
                  Welcome to Promptive 2.0
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-slate-900 dark:text-white tracking-tight leading-[1.15] mb-6">
                Refine your ideas. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-400 dark:from-brand-400 dark:to-purple-300">
                  Perfect your prompts.
                </span>
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-300 font-light max-w-lg leading-relaxed mb-8">
                The high-performance workspace for prompt engineering. Built for creators who demand precision, elegance, and structure.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button size="lg" onClick={onEnterApp} className="h-12 px-8 text-sm shadow-stripe-hover hover:-translate-y-1">
                  Start Prompting <ArrowRight size={16} className="ml-2" />
                </Button>
                <Button size="lg" variant="secondary" onClick={() => scrollToSection('solutions')} className="h-12 px-8 text-sm bg-white/60 dark:bg-navy-800/60 backdrop-blur-sm border-cream-200 dark:border-navy-700">
                  See Transformation
                </Button>
              </div>
            </div>

            {/* Right Floating Image */}
            <div className="order-1 lg:order-2 perspective-1000">
               <div className="relative bg-white dark:bg-navy-800 rounded-2xl shadow-soft dark:shadow-dark-glow border border-cream-200 dark:border-navy-700 overflow-hidden transform rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-0 transition-all duration-1000 ease-out animate-float group max-w-lg mx-auto lg:mr-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-cream-50/50 to-brand-50/50 dark:from-navy-900/50 dark:to-brand-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  
                  {/* Mock UI Header */}
                  <div className="h-10 border-b border-cream-100 dark:border-navy-700 flex items-center px-4 gap-2 bg-cream-50/50 dark:bg-navy-900/50">
                     <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400/80"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400/80"></div>
                     </div>
                     <div className="ml-3 h-4 w-32 bg-cream-200 dark:bg-navy-700 rounded-md opacity-50"></div>
                  </div>
                  
                  {/* Mock UI Body */}
                  <div className="p-6 grid gap-5">
                     <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-lg bg-brand-100 dark:bg-brand-900/50 shrink-0 border border-brand-200 dark:border-brand-800/30"></div>
                        <div className="space-y-2 w-full">
                           <div className="h-3 w-3/4 bg-cream-200 dark:bg-navy-700 rounded"></div>
                           <div className="h-3 w-1/2 bg-cream-100 dark:bg-navy-800 rounded"></div>
                        </div>
                     </div>
                     <div className="h-32 bg-cream-50 dark:bg-navy-900/50 rounded-xl border border-cream-100 dark:border-navy-700 p-4 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
                        <div className="space-y-2.5 relative z-10">
                           <div className="h-2 w-full bg-cream-200 dark:bg-navy-700 rounded"></div>
                           <div className="h-2 w-5/6 bg-cream-200 dark:bg-navy-700 rounded"></div>
                           <div className="h-2 w-4/6 bg-cream-200 dark:bg-navy-700 rounded"></div>
                        </div>
                     </div>
                      <div className="flex justify-end gap-2">
                         <div className="h-8 w-20 bg-cream-100 dark:bg-navy-700 rounded-lg"></div>
                         <div className="h-8 w-24 bg-brand-500 rounded-lg opacity-90"></div>
                      </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </div>

      {/* Solutions Section - Before & After */}
      <section id="solutions" className="py-24 bg-cream-100/50 dark:bg-navy-900/50 border-t border-cream-200 dark:border-navy-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-3">Solutions</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              Transform Chaos into Clarity
            </h3>
            <p className="text-slate-600 dark:text-slate-400 font-light">
              See how Promptive elevates raw input into professional, structured outputs instantly.
            </p>
          </div>

          {/* Interactive Tabs */}
          <div className="flex justify-center gap-2 mb-10 flex-wrap">
            {(Object.keys(solutionsData) as Array<keyof typeof solutionsData>).map((key) => (
              <button
                key={key}
                onClick={() => setActiveSolution(key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeSolution === key
                    ? 'bg-white dark:bg-navy-800 text-brand-600 dark:text-brand-400 shadow-soft dark:shadow-none ring-1 ring-cream-200 dark:ring-navy-700'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-navy-800/50'
                }`}
              >
                {solutionsData[key].icon}
                {solutionsData[key].title}
              </button>
            ))}
          </div>

          {/* Before / After Cards */}
          <div className="grid md:grid-cols-2 gap-8 items-stretch relative">
             {/* Arrow Icon */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-12 h-12 bg-white dark:bg-navy-800 rounded-full shadow-lg border border-cream-200 dark:border-navy-700 text-slate-400">
              <ArrowRight size={20} />
            </div>

            {/* Before Card */}
            <div className="bg-white dark:bg-navy-800 rounded-2xl p-8 border border-red-100 dark:border-red-900/30 shadow-sm relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
               <div className="flex items-center gap-2 mb-4 text-red-500 dark:text-red-400 font-semibold text-sm uppercase tracking-wide">
                  <XCircle size={16} /> Before
               </div>
               <div className="font-mono text-slate-500 dark:text-slate-400 bg-red-50/50 dark:bg-red-900/10 p-6 rounded-xl border border-dashed border-red-200 dark:border-red-800/50 min-h-[160px]">
                 "{solutionsData[activeSolution].before}"
               </div>
               <p className="mt-4 text-sm text-slate-400 dark:text-slate-500 italic">
                 Vague, unprofessional, lacks context.
               </p>
            </div>

            {/* After Card */}
            <div className="bg-white dark:bg-navy-800 rounded-2xl p-8 border border-brand-100 dark:border-brand-900/30 shadow-stripe dark:shadow-dark-glow relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-1 h-full bg-brand-500"></div>
               {/* Shine effect */}
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-glow-sweep pointer-events-none"></div>
               
               <div className="flex items-center gap-2 mb-4 text-brand-600 dark:text-brand-400 font-semibold text-sm uppercase tracking-wide">
                  <CheckCircle2 size={16} /> After
               </div>
               <div className="font-mono text-slate-700 dark:text-slate-200 bg-brand-50/50 dark:bg-brand-900/10 p-6 rounded-xl border border-brand-200 dark:border-brand-800/50 min-h-[160px] shadow-inner">
                 "{solutionsData[activeSolution].after}"
               </div>
                <p className="mt-4 text-sm text-brand-600/70 dark:text-brand-400/70 italic">
                 Structured, actionable, highly effective.
               </p>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section - Bento Grid */}
      <section id="features" className="py-24 bg-cream-50 dark:bg-navy-950 relative">
        <div className="max-w-7xl mx-auto px-6">
           <div className="mb-16 text-center max-w-3xl mx-auto">
             <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-3">Workflow</h2>
             <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
               Precision tools for prompt engineers.
             </h3>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Feature 1 */}
             <div className="md:col-span-2 bg-white dark:bg-navy-800 rounded-3xl p-8 border border-cream-200 dark:border-navy-700 hover:shadow-soft transition-all duration-300 group">
               <div className="flex justify-between items-start mb-6">
                 <div className="p-3 bg-brand-50 dark:bg-brand-900/30 text-brand-600 rounded-xl group-hover:scale-110 transition-transform">
                    <Layout size={24} />
                 </div>
               </div>
               <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Centralized Library</h4>
               <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg">
                 Organize your prompts by category, tag, and use case. The diagonal glow interface ensures you can scan your collection effortlessly.
               </p>
             </div>

             {/* Feature 2 */}
             <div className="bg-gradient-to-br from-brand-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg shadow-brand-500/20 transform hover:-translate-y-1 transition-transform">
               <Sparkles size={32} className="mb-4 text-brand-200" />
               <h4 className="text-xl font-bold mb-2">AI Refiner</h4>
               <p className="text-brand-100 text-sm leading-relaxed">
                 Uses Gemini 2.5 to optimize your rough drafts into structured, high-fidelity prompts instantly.
               </p>
             </div>

             {/* Feature 3 */}
             <div className="bg-white dark:bg-navy-800 rounded-3xl p-8 border border-cream-200 dark:border-navy-700 hover:shadow-soft transition-all duration-300">
               <div className="p-3 bg-teal-50 dark:bg-teal-900/30 text-teal-600 rounded-xl w-fit mb-6">
                 <Code2 size={24} />
               </div>
               <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Developer Ready</h4>
               <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                 Copy formatted code snippets with one click. Ideal for React, SQL, and Python workflows.
               </p>
             </div>

             {/* Feature 4 */}
             <div className="md:col-span-2 bg-white dark:bg-navy-800 rounded-3xl p-8 border border-cream-200 dark:border-navy-700 flex flex-col sm:flex-row items-center gap-8 hover:shadow-soft transition-all duration-300">
               <div className="flex-1">
                 <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Global Accessibility</h4>
                 <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                   Your library travels with you. Responsive design optimized for desktop and mobile, with a persistent dark mode for late-night sessions.
                 </p>
               </div>
               <div className="flex -space-x-4">
                  <div className="w-12 h-12 rounded-full bg-cream-200 dark:bg-navy-700 border-2 border-white dark:border-navy-800 flex items-center justify-center">
                    <Globe size={20} className="text-slate-500" />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-cream-300 dark:bg-navy-600 border-2 border-white dark:border-navy-800 flex items-center justify-center">
                    <Zap size={20} className="text-slate-600" />
                  </div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Pricing / Call to Action */}
      <section id="pricing" className="py-32 bg-cream-100 dark:bg-navy-900 border-t border-cream-200 dark:border-navy-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-500/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
           <h2 className="text-5xl md:text-6xl font-heading font-bold text-slate-900 dark:text-white tracking-tight mb-8">
             Start for free. <br />
             Scale your creativity.
           </h2>
           
           <p className="text-xl text-slate-600 dark:text-slate-300 font-light mb-12">
             No credit card required. Just sign in and start building your personal prompt library today.
           </p>

           <div className="flex flex-col items-center gap-6">
             <Button size="lg" onClick={onEnterApp} className="h-16 px-12 text-lg shadow-glow hover:scale-105 transition-transform">
               Get Started
             </Button>
             <div className="flex gap-8 text-sm text-slate-500 dark:text-slate-400 mt-4">
               <span className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Free Forever</span>
               <span className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Unlimited Prompts</span>
             </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-navy-900 pt-16 pb-12 border-t border-cream-200 dark:border-navy-800">
         <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center text-slate-500 dark:text-slate-400 text-sm font-light">
               <div className="mb-4 md:mb-0 flex items-center gap-2">
                 <div className="w-6 h-6 bg-cream-200 dark:bg-navy-800 rounded flex items-center justify-center">
                    <Sparkles size={12} />
                 </div>
                 &copy; 2025 Promptive Inc. Built with React.
               </div>
               <div className="flex gap-8">
                 <a href="#" className="hover:text-brand-500 transition-colors">Privacy</a>
                 <a href="#" className="hover:text-brand-500 transition-colors">Terms</a>
                 <a href="#" className="hover:text-brand-500 transition-colors">Twitter</a>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
};