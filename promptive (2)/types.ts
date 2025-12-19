import React from 'react';

// Industry-standard categories
export type Category = 
  | 'Software Development' 
  | 'System Design' 
  | 'DevOps & Cloud' 
  | 'AI & Machine Learning' 
  | 'AI Agents & Automation'
  | 'Data Science' 
  | 'Startup & Product' 
  | 'Resume & Career'
  | 'Marketing & SEO' 
  | 'Content Writing' 
  | 'Research & Analysis' 
  | 'Academic & Exam Prep'
  | 'Business Communication';

export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  category: Category;
  subcategory?: string; // Granular classification
  tags: string[];
  createdAt: number; // Unix timestamp for sorting
  lastUsed?: number; // For "Recently Used" suggestions
  usageCount: number; // For "Most Popular"
  isFavorite: boolean; // For quick access
  isSystem?: boolean; // If true, cannot be deleted (default library items)
  authorId?: string; // User isolation
  source: 'system' | 'user'; // Strict separation source
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Mock auth only - typically insecure but required for this demo
  avatar?: string;
  phone?: string;
  role?: string;
  joinedDate: string;
  preferences: {
    theme: 'light' | 'dark';
  };
  stats: {
    totalPrompts: number;
    totalUsage: number;
    mostUsedCategory: Category | 'None';
  };
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}