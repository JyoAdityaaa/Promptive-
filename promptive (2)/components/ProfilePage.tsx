import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { Button } from './Button';
import { ArrowLeft, User as UserIcon, Mail, Phone, Calendar, Shield, Save, X, LogOut } from 'lucide-react';

interface ProfilePageProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
  onLogout: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onBack, onUpdateUser, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<User>(user);

  useEffect(() => {
    setFormData(user);
  }, [user]);

  const handleSave = () => {
    onUpdateUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  const handleChange = (field: keyof User, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const totalPrompts = user.stats?.totalPrompts || 0;
  const totalUsage = user.stats?.totalUsage || 0;
  const mostUsed = user.stats?.mostUsedCategory || 'None';

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-navy-950 p-6 md:p-12 transition-colors duration-300">
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
           <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-white hover:shadow-md transition-all"
           >
             <ArrowLeft size={18} />
             <span className="font-heading font-medium">Back to Library</span>
           </button>
           <Button variant="danger" size="sm" onClick={onLogout} className="md:hidden">
              <LogOut size={16} />
           </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Profile Card */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white dark:bg-navy-800 rounded-2xl p-8 shadow-soft dark:shadow-none dark:border dark:border-navy-700 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-brand-500 to-purple-600"></div>
               
               <div className="relative flex flex-col sm:flex-row items-center sm:items-end gap-6 mb-8 mt-8">
                  <div className="w-24 h-24 rounded-full bg-white p-1 shadow-lg shrink-0">
                    <div className="w-full h-full rounded-full bg-brand-100 dark:bg-navy-700 flex items-center justify-center text-brand-600 dark:text-brand-300 font-bold text-4xl">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <div className="text-center sm:text-left mb-2 w-full">
                     {isEditing ? (
                        <div className="space-y-2 max-w-xs mx-auto sm:mx-0">
                            <input 
                              type="text" 
                              value={formData.name}
                              onChange={(e) => handleChange('name', e.target.value)}
                              className="w-full px-2 py-1 text-2xl font-bold text-slate-900 dark:text-white bg-cream-100 dark:bg-navy-700 rounded border border-transparent focus:border-brand-500 focus:ring-0"
                              placeholder="Your Name"
                            />
                             <input 
                              type="text" 
                              value={formData.role || ''}
                              onChange={(e) => handleChange('role', e.target.value)}
                              className="w-full px-2 py-1 text-slate-500 dark:text-slate-400 bg-cream-100 dark:bg-navy-700 rounded border border-transparent focus:border-brand-500 focus:ring-0"
                              placeholder="Your Role"
                            />
                        </div>
                     ) : (
                       <>
                         <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
                         <p className="text-slate-500 dark:text-slate-400">{user.role || 'Prompt Engineer'}</p>
                       </>
                     )}
                  </div>
                  <div className="sm:ml-auto mb-2 flex gap-2">
                     {isEditing ? (
                       <>
                          <Button size="sm" variant="secondary" onClick={handleCancel} className="text-red-600 hover:text-red-700">
                             <X size={16} />
                          </Button>
                          <Button size="sm" onClick={handleSave}>
                             <Save size={16} className="mr-1" /> Save
                          </Button>
                       </>
                     ) : (
                       <Button size="sm" variant="secondary" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                     )}
                  </div>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-cream-100 dark:border-navy-700">
                  <div className="space-y-1">
                     <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Mail size={12} /> Email
                     </label>
                     {isEditing ? (
                        <input 
                          type="email" 
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="w-full px-2 py-1 font-medium text-slate-900 dark:text-slate-200 bg-cream-100 dark:bg-navy-700 rounded border border-transparent focus:border-brand-500 focus:ring-0"
                        />
                     ) : (
                        <p className="text-slate-900 dark:text-slate-200 font-medium break-all">{user.email}</p>
                     )}
                  </div>
                  <div className="space-y-1">
                     <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Phone size={12} /> Phone
                     </label>
                     {isEditing ? (
                        <input 
                          type="tel" 
                          value={formData.phone || ''}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className="w-full px-2 py-1 font-medium text-slate-900 dark:text-slate-200 bg-cream-100 dark:bg-navy-700 rounded border border-transparent focus:border-brand-500 focus:ring-0"
                          placeholder="+1 (555) 000-0000"
                        />
                     ) : (
                        <p className="text-slate-900 dark:text-slate-200 font-medium">{user.phone || 'Not added'}</p>
                     )}
                  </div>
                  <div className="space-y-1">
                     <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Calendar size={12} /> Joined
                     </label>
                     <p className="text-slate-900 dark:text-slate-200 font-medium">{user.joinedDate || 'Jan 2024'}</p>
                  </div>
                  <div className="space-y-1">
                     <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Shield size={12} /> Role
                     </label>
                     <p className="text-slate-900 dark:text-slate-200 font-medium">{user.role || 'Member'}</p>
                  </div>
               </div>
            </div>

            {/* Logout Button (Desktop) */}
            <div className="hidden md:flex justify-end">
                <Button variant="danger" onClick={onLogout}>
                    <LogOut size={18} className="mr-2" /> Sign Out
                </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
             <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 shadow-soft dark:shadow-none dark:border dark:border-navy-700">
                <h3 className="text-sm font-heading font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Usage Stats</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1 text-slate-600 dark:text-slate-300">
                      <span>Total Prompts</span>
                      <span className="font-semibold">{totalPrompts}</span>
                    </div>
                    <div className="h-2 bg-cream-100 dark:bg-navy-700 rounded-full overflow-hidden">
                       <div className="h-full bg-brand-500 rounded-full" style={{ width: `${Math.min(totalPrompts * 2, 100)}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1 text-slate-600 dark:text-slate-300">
                      <span>Total Usage</span>
                      <span className="font-semibold">{totalUsage}</span>
                    </div>
                     <div className="h-2 bg-cream-100 dark:bg-navy-700 rounded-full overflow-hidden">
                       <div className="h-full bg-purple-500 rounded-full" style={{ width: `${Math.min(totalUsage * 1, 100)}%` }}></div>
                    </div>
                  </div>
                  <div className="pt-2">
                     <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Top Category</div>
                     <div className="font-semibold text-brand-600 dark:text-brand-400">{mostUsed}</div>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};