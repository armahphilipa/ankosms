
import React, { useState } from 'react';
import { Store, User, MapPin, ExternalLink, Shield, Plus, Search, Edit, XCircle } from 'lucide-react';
import { Branch, Member } from '../types';

interface BranchManagementProps {
  branches: Branch[];
  members: Member[];
  onAddBranch: (branch: any) => void;
  onUpdateBranch: (branch: Branch) => void;
  onViewDetailedReport: (branch: Branch) => void;
}

const BranchManagement: React.FC<BranchManagementProps> = ({ branches, members, onAddBranch, onUpdateBranch, onViewDetailedReport }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);

  const [formData, setFormData] = useState({
    name: '', managerName: '', allocatedDresses: 0
  });

  const filteredBranches = branches.filter(branch => 
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.managerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (branch?: Branch) => {
    if (branch) {
      setEditingBranch(branch);
      setFormData({ name: branch.name, managerName: branch.managerName, allocatedDresses: branch.allocatedDresses });
    } else {
      setEditingBranch(null);
      setFormData({ name: '', managerName: '', allocatedDresses: 0 });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBranch) {
      onUpdateBranch({ ...editingBranch, ...formData });
    } else {
      onAddBranch(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="relative group flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
          <input type="text" placeholder="Search branches or managers..." className="w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl py-3 pl-12 pr-6 text-sm outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 dark:focus:border-indigo-500 shadow-sm transition-all text-slate-900 dark:text-white" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <button onClick={() => handleOpenModal()} className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl text-sm font-black flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 dark:shadow-indigo-900/20">
          <Plus size={18} strokeWidth={2.5} /> New Branch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBranches.map((branch) => {
          const branchMembers = members.filter(m => m.branchId === branch.id);
          return (
            <div key={branch.id} className="bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden hover:border-indigo-300 dark:hover:border-indigo-500 transition-all group relative">
              <div className="p-8">
                <div className="flex items-start justify-between mb-8">
                  <div className="p-4 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-3xl group-hover:scale-110 transition-transform duration-300"><Store size={26} /></div>
                  <button onClick={() => handleOpenModal(branch)} className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-2xl transition-all"><Edit size={18} /></button>
                </div>
                <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight mb-1">{branch.name}</h4>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest mb-8"><User size={12} /><span>Lead: <span className="text-slate-900 dark:text-slate-200">{branch.managerName}</span></span></div>
                <div className="grid grid-cols-3 gap-3 mb-8">
                  <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-100 dark:border-slate-700"><p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-tighter mb-1">Roster</p><p className="text-sm font-black text-slate-900 dark:text-white">{branchMembers.length}</p></div>
                  <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-100 dark:border-slate-700"><p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-tighter mb-1">Stock</p><p className="text-sm font-black text-indigo-600 dark:text-indigo-400">{branch.allocatedDresses}</p></div>
                  <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-100 dark:border-slate-700"><p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-tighter mb-1">Revenue</p><p className="text-sm font-black text-emerald-600 dark:text-emerald-400">₵{branch.revenue.toLocaleString()}</p></div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest"><span className="text-slate-400 dark:text-slate-500">Utilization</span><span className="text-slate-900 dark:text-slate-300">{Math.round((branch.soldDresses / branch.allocatedDresses) * 100)}%</span></div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden"><div className="bg-indigo-500 h-full transition-all duration-700" style={{ width: `${(branch.soldDresses / branch.allocatedDresses) * 100}%` }}></div></div>
                </div>
              </div>
              <div className="px-8 py-5 bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button 
                  onClick={() => onViewDetailedReport(branch)}
                  className="text-[10px] font-black text-indigo-500 dark:text-indigo-400 hover:underline uppercase tracking-widest"
                >
                  View Detailed Report
                </button>
                <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-tighter"><Shield size={10} /> Active</div>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[40px] w-full max-w-lg shadow-2xl border border-white/20 dark:border-slate-800 animate-in zoom-in-95 duration-300 overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
              <div><h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{editingBranch ? 'Edit Branch' : 'Add New Branch'}</h3><p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Expansion planning and setup</p></div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-white rounded-2xl transition-all"><XCircle size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-6">
              <div className="space-y-4">
                <div><label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 block">Branch Name</label><input required type="text" className="w-full px-6 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 dark:focus:border-indigo-500 transition-all font-bold text-slate-700 dark:text-slate-200" placeholder="e.g. Cape Coast Plaza" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} /></div>
                <div><label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 block">Assigned Manager</label><input required type="text" className="w-full px-6 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 dark:focus:border-indigo-500 transition-all font-bold text-slate-700 dark:text-slate-200" placeholder="Manager Name" value={formData.managerName} onChange={(e) => setFormData({...formData, managerName: e.target.value})} /></div>
                <div><label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 block">Initial Stock Allocation</label><input required type="number" className="w-full px-6 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 dark:focus:border-indigo-500 transition-all font-bold text-slate-700 dark:text-slate-200" value={formData.allocatedDresses} onChange={(e) => setFormData({...formData, allocatedDresses: Number(e.target.value)})} /></div>
              </div>
              <div className="pt-6 flex gap-4"><button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-sm font-black text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-[22px] hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">Discard</button><button type="submit" className="flex-1 py-4 text-sm font-black text-white bg-indigo-600 rounded-[22px] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 dark:shadow-indigo-900/20">{editingBranch ? 'Update Branch' : 'Create Branch'}</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BranchManagement;
