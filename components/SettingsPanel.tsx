
import React, { useState } from 'react';
import { 
  X, 
  User, 
  Bell, 
  Globe, 
  Shield, 
  Moon, 
  CreditCard, 
  ChevronRight,
  CheckCircle2,
  Lock,
  Mail,
  Smartphone,
  Info,
  Package,
  Volume2,
  Play,
  Building2,
  DollarSign,
  Activity,
  History,
  SmartphoneNfc,
  // Fix: Added missing Plus icon import
  Plus
} from 'lucide-react';
import { UserRole, Branch } from '../types';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
  branch?: Branch;
}

const SOUND_OPTIONS = [
  'System Default',
  'Modern Chime',
  'Soft Bell',
  'Digital Alert',
  'Zen Pulse',
  'Mechanical Click'
];

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose, role, branch }) => {
  const [activeSection, setActiveSection] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [previewingSound, setPreviewingSound] = useState<string | null>(null);
  
  const [notificationSettings, setNotificationSettings] = useState({
    push: { enabled: true, sound: 'Modern Chime' },
    email: { enabled: false, sound: 'System Default' },
    inventory: { enabled: true, sound: 'Digital Alert' }
  });

  const isAdmin = role === UserRole.ADMIN;

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onClose();
    }, 1200);
  };

  const toggleNotification = (key: keyof typeof notificationSettings) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: { ...prev[key], enabled: !prev[key].enabled }
    }));
  };

  const updateSound = (key: keyof typeof notificationSettings, sound: string) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: { ...prev[key], sound }
    }));
  };

  const previewSound = (sound: string) => {
    setPreviewingSound(sound);
    setTimeout(() => setPreviewingSound(null), 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 ease-out border-l border-slate-100 dark:border-slate-800">
        <div className="px-8 py-10 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Workspace Settings</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Configure your environment and preferences</p>
          </div>
          <button onClick={onClose} className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-2xl transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Settings Sidebar */}
          <div className="w-24 lg:w-32 bg-slate-50/50 dark:bg-slate-950/20 border-r border-slate-50 dark:border-slate-800 py-8 flex flex-col items-center gap-6">
            <button 
              onClick={() => setActiveSection('profile')}
              title="Identity"
              className={`p-4 rounded-2xl transition-all ${activeSection === 'profile' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <User size={22} />
            </button>
            <button 
              onClick={() => setActiveSection('notifications')}
              title="Alerts"
              className={`p-4 rounded-2xl transition-all ${activeSection === 'notifications' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <Bell size={22} />
            </button>
            {isAdmin && (
              <button 
                onClick={() => setActiveSection('organization')}
                title="Organizational"
                className={`p-4 rounded-2xl transition-all ${activeSection === 'organization' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <Globe size={22} />
              </button>
            )}
            <button 
              onClick={() => setActiveSection('security')}
              title="Vault"
              className={`p-4 rounded-2xl transition-all ${activeSection === 'security' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <Shield size={22} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-10 space-y-10">
            {activeSection === 'profile' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-[32px] flex items-center justify-center relative group cursor-pointer border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-all">
                    <User size={40} className="text-slate-300 group-hover:text-indigo-400" />
                    <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/10 rounded-[32px] transition-all flex items-center justify-center">
                      <Plus size={20} className="text-white opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">Display Identity</h4>
                    <p className="text-xs text-slate-400 font-medium">PNG, JPG up to 10MB allowed</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Full Legal Name</label>
                    <input type="text" defaultValue={isAdmin ? "System Administrator" : branch?.managerName} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-200 dark:focus:border-indigo-500 transition-all outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Work Email Address</label>
                    <input type="email" defaultValue={isAdmin ? "admin@masquerade.club" : "manager@masquerade.club"} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-200 dark:focus:border-indigo-500 transition-all outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Bio / Description</label>
                    <textarea rows={3} defaultValue="Senior operations lead managing seasonal masquerade logistics." className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-200 dark:focus:border-indigo-500 transition-all outline-none resize-none" />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Delivery Channels</h4>
                  {[
                    { key: 'push' as const, label: 'Push Notifications', desc: 'Real-time alerts in this browser session', icon: SmartphoneNfc },
                    { key: 'email' as const, label: 'Email Summaries', desc: 'End-of-day digest of branch activity', icon: Mail },
                    { key: 'inventory' as const, label: 'Inventory Critical Alerts', desc: 'Immediate ping when stock hits < 15%', icon: Package },
                  ].map((item) => (
                    <div key={item.key} className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 flex items-center justify-between group">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-500 shadow-sm border border-slate-50 dark:border-slate-800 group-hover:text-indigo-600 transition-colors">
                          <item.icon size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900 dark:text-white">{item.label}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{item.desc}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleNotification(item.key)}
                        className={`w-12 h-6 rounded-full transition-all relative ${notificationSettings[item.key].enabled ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notificationSettings[item.key].enabled ? 'right-1' : 'left-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Audio Environment</h4>
                  <div className="space-y-4">
                    {Object.keys(notificationSettings).map((key) => {
                      const k = key as keyof typeof notificationSettings;
                      return (
                        <div key={key} className="flex items-center justify-between bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <span className="text-[10px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-widest">{key} Sound</span>
                          <div className="flex items-center gap-3">
                            <select 
                              value={notificationSettings[k].sound}
                              onChange={(e) => updateSound(k, e.target.value)}
                              className="bg-slate-50 dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2 outline-none focus:border-indigo-500"
                            >
                              {SOUND_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <button 
                              onClick={() => previewSound(notificationSettings[k].sound)}
                              className={`p-2 rounded-xl transition-all ${previewingSound === notificationSettings[k].sound ? 'bg-indigo-600 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-indigo-600'}`}
                            >
                              <Play size={14} fill={previewingSound === notificationSettings[k].sound ? "currentColor" : "none"} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'organization' && isAdmin && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="grid grid-cols-1 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Organization Label</label>
                    <div className="relative">
                      <Building2 className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input type="text" defaultValue="The Masquerade Collective" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-3xl py-5 pl-14 pr-8 text-sm font-black text-slate-900 dark:text-white focus:border-indigo-500 outline-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Default Membership Fee (₵)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input type="number" defaultValue={500} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-3xl py-5 pl-14 pr-8 text-sm font-black text-slate-900 dark:text-white focus:border-indigo-500 outline-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Fiscal Cycle End</label>
                    <input type="date" defaultValue="2024-12-31" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-3xl py-5 px-8 text-sm font-black text-slate-900 dark:text-white focus:border-indigo-500 outline-none" />
                  </div>
                </div>
                
                <div className="bg-indigo-50 dark:bg-indigo-500/10 p-8 rounded-[40px] border border-indigo-100 dark:border-indigo-500/20">
                  <h5 className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">Primary Branch Hub</h5>
                  <p className="text-xs text-indigo-900/60 dark:text-indigo-200/60 font-medium mb-4 leading-relaxed">Changes to this setting will propagate "Primary" status across all global audit reports.</p>
                  <select className="w-full bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-500/20 py-4 px-6 rounded-2xl text-sm font-black text-slate-900 dark:text-white outline-none">
                    <option>Accra Central (HQ)</option>
                    <option>Kumasi City Mall</option>
                    <option>Takoradi Harbour</option>
                  </select>
                </div>
              </div>
            )}

            {activeSection === 'security' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Credential Rotation</h4>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Current Key</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-4 px-6 text-sm font-black outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">New Security Token</label>
                      <input type="password" placeholder="Minimum 12 characters" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-4 px-6 text-sm font-black outline-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">System Access Policy</h4>
                  <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
                    <div>
                      <p className="text-sm font-black text-slate-900 dark:text-white">Session Persistence</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Auto logout after period of inactivity</p>
                    </div>
                    <select className="bg-white dark:bg-slate-900 text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2 outline-none">
                      <option>15 Minutes</option>
                      <option>1 Hour</option>
                      <option>8 Hours</option>
                      <option>Never</option>
                    </select>
                  </div>
                  <button className="w-full py-5 border-2 border-dashed border-rose-200 dark:border-rose-500/20 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/5 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] transition-all">
                    Sign Out All Active Sessions
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-8 border-t border-slate-50 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-950/20 flex gap-4">
          <button 
            onClick={onClose}
            className="flex-1 py-4 text-xs font-black text-slate-400 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-[22px] hover:text-slate-600 dark:hover:text-white transition-all uppercase tracking-widest"
          >
            Discard
          </button>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 py-4 text-xs font-black text-white bg-indigo-600 rounded-[22px] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 dark:shadow-indigo-500/20 uppercase tracking-widest flex items-center justify-center gap-2"
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <CheckCircle2 size={16} />
                Apply Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;