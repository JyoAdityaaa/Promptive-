import React from 'react';
import { Button } from './Button';
import { Send, Star } from 'lucide-react';

export const FeedbackForm: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 py-6">
      <div className="bg-white dark:bg-navy-800 rounded-2xl shadow-soft dark:shadow-none dark:border dark:border-navy-700 p-8 md:p-12 transition-colors duration-300">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-heading font-semibold text-slate-900 dark:text-white">Share your thoughts</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-light">Help us shape the future of Promptive.</p>
        </div>

        {/* FormSubmit Configuration: Replace 'your@email.com' with your actual email */}
        <form action="https://formsubmit.co/your@email.com" method="POST" className="space-y-8">
          
          {/* Honeypot for spam */}
          <input type="text" name="_honey" style={{ display: 'none' }} />
          
          {/* Disable Captcha for smoother experience (optional) */}
          <input type="hidden" name="_captcha" value="false" />
          
          {/* Custom Subject Line */}
          <input type="hidden" name="_subject" value="New Promptive Feedback Submission!" />

          {/* 1. Overall Experience Rating */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wide">
               Overall Experience
            </label>
            <div className="flex gap-4 flex-wrap">
              {[1, 2, 3, 4, 5].map((rating) => (
                 <label key={rating} className="cursor-pointer">
                    <input type="radio" name="rating" value={rating} className="peer sr-only" required />
                    <div className="w-12 h-12 rounded-xl border border-cream-200 dark:border-navy-700 bg-cream-50 dark:bg-navy-900 peer-checked:bg-brand-500 peer-checked:text-white peer-checked:border-brand-500 hover:border-brand-300 transition-all flex items-center justify-center text-slate-500 dark:text-slate-400">
                       <span className="font-bold text-lg">{rating}</span>
                    </div>
                 </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 2. UI Improvement Suggestions */}
            <div className="space-y-2">
                <label htmlFor="ui_feedback" className="block text-sm font-semibold text-slate-900 dark:text-white">
                UI Improvement Suggestions
                </label>
                <textarea
                id="ui_feedback"
                name="ui_feedback"
                rows={4}
                maxLength={2000}
                className="w-full px-4 py-3 rounded-lg border border-cream-200 dark:border-navy-700 bg-white dark:bg-navy-900 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all resize-none placeholder:text-slate-300 dark:placeholder:text-slate-600 dark:text-white"
                placeholder="How can we make the interface better?"
                />
            </div>

            {/* 3. Prompt Suggestions */}
            <div className="space-y-2">
                <label htmlFor="prompt_suggestions" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Prompt Suggestions
                </label>
                <textarea
                id="prompt_suggestions"
                name="prompt_suggestions"
                rows={4}
                maxLength={2000}
                className="w-full px-4 py-3 rounded-lg border border-cream-200 dark:border-navy-700 bg-white dark:bg-navy-900 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all resize-none placeholder:text-slate-300 dark:placeholder:text-slate-600 dark:text-white"
                placeholder="Any specific prompts you'd like to see?"
                />
            </div>
          </div>

          {/* 4. Bug Reports */}
          <div className="space-y-2">
            <label htmlFor="bug_report" className="block text-sm font-semibold text-slate-900 dark:text-white">
              Bug Reports
            </label>
            <textarea
              id="bug_report"
              name="bug_report"
              rows={3}
              maxLength={3000}
              className="w-full px-4 py-3 rounded-lg border border-cream-200 dark:border-navy-700 bg-white dark:bg-navy-900 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all resize-none placeholder:text-slate-300 dark:placeholder:text-slate-600 dark:text-white"
              placeholder="Did you encounter any issues? Please describe them."
            />
          </div>

          {/* 5. Compulsory Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-semibold text-slate-900 dark:text-white">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              maxLength={100}
              className="w-full px-4 py-3 rounded-lg border border-cream-200 dark:border-navy-700 bg-white dark:bg-navy-900 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600 dark:text-white"
              placeholder="you@company.com"
              required
            />
          </div>

          <Button type="submit" size="lg" className="w-full shadow-lg shadow-brand-500/20">
            Submit Feedback <Send size={16} className="ml-2" />
          </Button>
          
          <p className="text-xs text-center text-slate-400 dark:text-slate-500 mt-4">
             Powered by FormSubmit.
          </p>
        </form>
      </div>
    </div>
  );
};