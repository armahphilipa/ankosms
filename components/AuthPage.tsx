
import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, User, ArrowRight, Github, Chrome, Eye, EyeOff, Store, Shield } from 'lucide-react';
import { UserRole } from '../types';
import { INITIAL_BRANCHES } from '../lib/mockData';

interface AuthPageProps {
  onLogin: (role: UserRole, branchId?: string) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // RBAC Selection States
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.ADMIN);
  const [selectedBranch, setSelectedBranch] = useState<string>(INITIAL_BRANCHES[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLogin(selectedRole, selectedRole === UserRole.BRANCH_MANAGER ? selectedBranch : undefined);
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full flex bg-[#020617] overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]"></div>
      
      {/* Left Side - Visual/Marketing (Hidden on Mobile) */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between p-20 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-500/20">
            <ShieldCheck size={28} strokeWidth={2.5} />
          </div>
          <span className="text-white text-2xl font-black tracking-tight">ClubHub</span>
        </div>

        <div>
          <h2 className="text-6xl font-black text-white leading-tight mb-8 tracking-tighter">
            Manage your <span className="text-indigo-400">Masquerade</span> enterprise with precision.
          </h2>
          <p className="text-slate-400 text-xl font-medium max-w-md leading-relaxed">
            The all-in-one suite for modern clubs to track inventory, handle memberships, and scale operations globally.
          </p>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex -space-x-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-950 bg-slate-800 flex items-center justify-center overflow-hidden">
                <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="User" />
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-sm font-bold">
            Joined by <span className="text-white">2.4k+</span> managers this month.
          </p>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-[520px] bg-white rounded-[48px] p-10 lg:p-14 shadow-2xl animate-in fade-in slide-in-from-right-8 duration-700">
          <div className="mb-8 text-center">
            <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              {isSignIn ? 'Welcome back' : 'Create an account'}
            </h3>
            <p className="text-slate-500 text-sm font-medium">
              Access the Masquerade Club Management System
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection Tabs */}
            <div className="p-1.5 bg-slate-50 rounded-2xl flex gap-2 mb-2">
              <button 
                type="button"
                onClick={() => setSelectedRole(UserRole.ADMIN)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${selectedRole === UserRole.ADMIN ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <Shield size={14} /> Global Admin
              </button>
              <button 
                type="button"
                onClick={() => setSelectedRole(UserRole.BRANCH_MANAGER)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${selectedRole === UserRole.BRANCH_MANAGER ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <Store size={14} /> Branch Manager
              </button>
            </div>

            {selectedRole === UserRole.BRANCH_MANAGER && (
              <div className="animate-in slide-in-from-top-2 duration-300">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Assigned Branch</label>
                <div className="relative group">
                  <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                  <select 
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-slate-900 outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 transition-all appearance-none"
                  >
                    {INITIAL_BRANCHES.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Identity Identifier</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                <input 
                  required 
                  type="email" 
                  defaultValue={selectedRole === UserRole.ADMIN ? "admin@masquerade.club" : "manager@masquerade.club"}
                  placeholder="name@company.com" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-slate-900 outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Access Key</label>
                <button type="button" className="text-[10px] font-black text-indigo-500 hover:text-indigo-600 uppercase tracking-widest">
                  Forgot?
                </button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                <input 
                  required 
                  type={showPassword ? 'text' : 'password'} 
                  defaultValue="password123"
                  placeholder="••••••••" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-12 text-sm font-bold text-slate-900 outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 transition-all"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-100 active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-4"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{isSignIn ? 'Enter Workspace' : 'Get Started'}</span>
                  <ArrowRight size={20} strokeWidth={2.5} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm font-medium">
              Enterprise Access Portal <span className="mx-2">•</span> <span className="text-slate-300">v2.4.0</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
