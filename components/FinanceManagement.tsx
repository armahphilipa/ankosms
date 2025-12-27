
import React from 'react';
import { 
  BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts';
import { Download, Wallet, ArrowUpRight, ArrowDownRight, FileText, CheckCircle2 } from 'lucide-react';
import { GlobalStats, Transaction, Branch, UserRole } from '../types';

interface FinanceManagementProps {
  role: UserRole;
  stats: GlobalStats;
  transactions: Transaction[];
  branches: Branch[];
  onExportCSV: () => void;
  onAuditReport: () => void;
}

const FinanceManagement: React.FC<FinanceManagementProps> = ({ role, stats, transactions, branches, onExportCSV, onAuditReport }) => {
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#10b981'];
  const isAdmin = role === UserRole.ADMIN;

  const branchRevenueData = branches.map(b => ({
    name: b.name.split(' ')[0],
    revenue: b.revenue
  }));

  const revenueTypeData = [
    { name: 'Membership Fees', value: transactions.filter(t => t.category === 'Membership').reduce((acc, t) => acc + t.amount, 0) },
    { name: 'Sponsorship', value: 2000 },
    { name: 'Merchandise', value: 1500 },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Finance Ledger</h3>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">
            {isAdmin ? 'Corporate Financial Audit Log' : 'Branch Revenue Performance Summary'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={onExportCSV}
            className="flex items-center gap-3 px-6 py-3.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-[10px] font-black text-slate-600 dark:text-slate-400 hover:border-indigo-200 dark:hover:border-indigo-500 transition-all shadow-sm uppercase tracking-widest"
          >
            <Download size={16} className="text-indigo-500 dark:text-indigo-400" /> Export CSV
          </button>
          <button 
            onClick={onAuditReport}
            className="flex items-center gap-3 px-6 py-3.5 bg-indigo-600 text-white rounded-2xl text-[10px] font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 dark:shadow-indigo-900/20 uppercase tracking-widest"
          >
            <FileText size={16} /> Audit Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-10 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 dark:bg-indigo-500/5 rounded-bl-[100%]"></div>
          <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-10">Revenue Velocity</h4>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={branchRevenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94A3B8', fontWeight: 800}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94A3B8', fontWeight: 800}} />
                <Tooltip cursor={{fill: 'rgba(148, 163, 184, 0.05)'}} contentStyle={{ backgroundColor: '#0f172a', borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', color: '#f8fafc' }} />
                <Bar dataKey="revenue" fill="#6366f1" radius={[12, 12, 0, 0]} barSize={40} />
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-10 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col">
          <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-10 text-center">Inflow Mix</h4>
          <div className="h-56 relative mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={revenueTypeData} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="value">
                  {revenueTypeData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />)}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#0f172a', border: 'none', borderRadius: '20px', color: '#f8fafc'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 mt-auto">
            {revenueTypeData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-50 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                  <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">{item.name}</span>
                </div>
                <span className="text-xs font-black text-slate-900 dark:text-white">₵{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-10 py-8 bg-slate-50/30 dark:bg-slate-900/50 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
          <h4 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-[0.2em]">Transaction Registry</h4>
          <span className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black rounded-xl uppercase tracking-widest flex items-center gap-2"><CheckCircle2 size={12} /> Sync Complete</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50 dark:border-slate-800">
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</th>
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Channel</th>
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount (GHS)</th>
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50/50 dark:divide-slate-800/50">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/30 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-10 py-6 text-[11px] font-black text-slate-400 dark:text-slate-500">{tx.date}</td>
                  <td className="px-10 py-6">
                    <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{tx.description}</p>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">ID: {tx.id.slice(-8)}</p>
                  </td>
                  <td className="px-10 py-6"><span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest">{tx.category}</span></td>
                  <td className="px-10 py-6">
                    <div className={`flex items-center gap-1.5 font-black text-sm ${tx.type === 'INCOME' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                      {tx.type === 'INCOME' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      ₵{tx.amount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <span className="inline-flex items-center px-4 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-black uppercase tracking-widest">Cleared</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FinanceManagement;
