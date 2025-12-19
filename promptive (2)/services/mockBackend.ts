import { User, Prompt } from '../types';
import { INITIAL_PROMPTS } from '../constants';

// --- MOCK DATABASE KEYS ---
const DB_KEYS = {
  USERS: 'promptive_users',
  SESSION: 'promptive_session'
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const AuthService = {
  async login(email: string, password: string): Promise<User> {
    await delay(500);

    const usersStr = localStorage.getItem(DB_KEYS.USERS);
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];
    
    // Find user by email
    let user = users.find((u: User) => u.email === email);

    // If user exists, check password
    if (user) {
      if (user.password !== password) {
         throw new Error('Invalid password.');
      }
    } else {
       // Requirement: "Accept credentials like test@test.com" if not signed up, 
       // but strictly we should require signup per issue description "Users created during signup cannot log in".
       // However, to keep it "mock auth" friendly for a demo, if the user doesn't exist 
       // AND the credentials look like a demo/test (e.g. standard email format), we might auto-create OR fail.
       // The issue says "Login shows User not found even with correct credentials". This implies signup happened but login failed.
       // So we MUST fail if not found.
       throw new Error('User not found. Please sign up first.');
    }

    const sessionToken = `jwt_${Date.now()}_${user.id}`;
    localStorage.setItem(DB_KEYS.SESSION, JSON.stringify({ token: sessionToken, userId: user.id, email: user.email, name: user.name }));

    return user;
  },

  async register(name: string, email: string, password: string): Promise<User> {
    await delay(800);
    const usersStr = localStorage.getItem(DB_KEYS.USERS);
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];

    if (users.find((u) => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      password, // Store password for mock auth check
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      preferences: { theme: 'light' },
      stats: { totalPrompts: 0, totalUsage: 0, mostUsedCategory: 'None' }
    };

    users.push(newUser);
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));

    const sessionToken = `jwt_${Date.now()}_${newUser.id}`;
    localStorage.setItem(DB_KEYS.SESSION, JSON.stringify({ token: sessionToken, userId: newUser.id, email: newUser.email, name: newUser.name }));

    return newUser;
  },

  async getCurrentUser(): Promise<User | null> {
    const sessionStr = localStorage.getItem(DB_KEYS.SESSION);
    if (!sessionStr) return null;

    const { userId } = JSON.parse(sessionStr);
    const usersStr = localStorage.getItem(DB_KEYS.USERS);
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];
    
    const user = users.find((u) => u.id === userId);
    return user || null;
  },

  async updateUser(updatedUser: User): Promise<User> {
    await delay(300);
    const usersStr = localStorage.getItem(DB_KEYS.USERS);
    let users: User[] = usersStr ? JSON.parse(usersStr) : [];
    
    users = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
    
    return updatedUser;
  },

  async logout(): Promise<void> {
    localStorage.removeItem(DB_KEYS.SESSION);
  }
};

export const PromptService = {
  // SYSTEM PROMPTS (Read-Only, from Constants, Source: System)
  getSystemPrompts(): Prompt[] {
    // Ensure we only return items that are explicitly system sourced
    return INITIAL_PROMPTS.filter(p => p.source === 'system');
  },

  // USER PROMPTS (Mutable, from LocalStorage, Source: User)
  getUserPrompts(userId: string): Prompt[] {
    const key = `promptive_user_${userId}_prompts`;
    const data = localStorage.getItem(key);
    const prompts: Prompt[] = data ? JSON.parse(data) : [];
    // Strict filter to ensure no system prompts leak here
    return prompts.filter(p => p.source === 'user');
  },

  async saveUserPrompt(userId: string, promptData: Partial<Prompt>): Promise<Prompt> {
    await delay(400);
    const key = `promptive_user_${userId}_prompts`;
    const currentStr = localStorage.getItem(key);
    const currentPrompts: Prompt[] = currentStr ? JSON.parse(currentStr) : [];

    const newPrompt: Prompt = {
      id: `u_prompt_${Date.now()}`,
      title: promptData.title || 'Untitled',
      description: promptData.description || 'No description',
      content: promptData.content || '',
      category: promptData.category || 'Other',
      subcategory: promptData.subcategory,
      tags: promptData.tags || [],
      createdAt: Date.now(),
      usageCount: 0,
      isFavorite: false,
      isSystem: false,
      source: 'user', // Force source user
      authorId: userId,
      ...promptData
    } as Prompt;

    // Add to top
    currentPrompts.unshift(newPrompt);
    localStorage.setItem(key, JSON.stringify(currentPrompts));
    
    // Update User Stats
    await this._updateUserStats(userId, currentPrompts);

    return newPrompt;
  },

  async deleteUserPrompt(userId: string, promptId: string): Promise<void> {
    await delay(300);
    const key = `promptive_user_${userId}_prompts`;
    const currentStr = localStorage.getItem(key);
    if (!currentStr) return;

    let currentPrompts: Prompt[] = JSON.parse(currentStr);
    // Remove by ID
    currentPrompts = currentPrompts.filter(p => p.id !== promptId);
    
    localStorage.setItem(key, JSON.stringify(currentPrompts));
    await this._updateUserStats(userId, currentPrompts);
  },

  async toggleUserFavorite(userId: string, promptId: string): Promise<void> {
     const key = `promptive_user_${userId}_prompts`;
     const currentStr = localStorage.getItem(key);
     if (!currentStr) return;
 
     const currentPrompts: Prompt[] = JSON.parse(currentStr);
     const index = currentPrompts.findIndex(p => p.id === promptId);
     
     if (index !== -1) {
       currentPrompts[index].isFavorite = !currentPrompts[index].isFavorite;
       localStorage.setItem(key, JSON.stringify(currentPrompts));
     }
  },

  async incrementUserUsage(userId: string, promptId: string): Promise<void> {
    const key = `promptive_user_${userId}_prompts`;
    const currentStr = localStorage.getItem(key);
    if (!currentStr) return;

    const currentPrompts: Prompt[] = JSON.parse(currentStr);
    const index = currentPrompts.findIndex(p => p.id === promptId);
    
    if (index !== -1) {
      currentPrompts[index].usageCount = (currentPrompts[index].usageCount || 0) + 1;
      currentPrompts[index].lastUsed = Date.now();
      localStorage.setItem(key, JSON.stringify(currentPrompts));
      await this._updateUserStats(userId, currentPrompts);
    }
  },

  // Helper to update user stats
  async _updateUserStats(userId: string, prompts: Prompt[]) {
    const usersStr = localStorage.getItem(DB_KEYS.USERS);
    if (!usersStr) return;
    
    let users: User[] = JSON.parse(usersStr);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
        const totalUsage = prompts.reduce((acc, curr) => acc + (curr.usageCount || 0), 0);
        
        // Calculate most used category
        const catCounts: Record<string, number> = {};
        prompts.forEach(p => {
            catCounts[p.category] = (catCounts[p.category] || 0) + 1;
        });
        
        let mostUsed = 'None';
        let maxCount = 0;
        Object.entries(catCounts).forEach(([cat, count]) => {
            if (count > maxCount) {
            maxCount = count;
            mostUsed = cat;
            }
        });

        users[userIndex].stats = {
            totalPrompts: prompts.length,
            totalUsage,
            mostUsedCategory: mostUsed as any
        };
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
    }
  }
};