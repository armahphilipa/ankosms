
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell, PieChart, Pie 
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Package, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { UserRole, GlobalStats, Branch, Member, Transaction, MemberStatus } from '../types';

interface DashboardProps {
  role: UserRole;
  stats: GlobalStats;
  branches: Branch[];
  members: Member[];
  transactions: Transaction[];
  onAuditStream: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ role, stats, branches, members, transactions, onAuditStream }) => {
  const isAdmin = role === UserRole.ADMIN;

  const chartData = branches.map(b => ({
    name: b.name,
    revenue: b.revenue,
    stock: b.soldDresses
  }));

  const recentMembers = members
    .sort((a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime())
    .slice(0, 5);

  const statsCards = [
    { 
      label: 'Global Revenue', 
      value: `₵${stats.totalRevenue.toLocaleString()}`, 
      change: '+12.5%', 
      trend: 'up', 
      icon: DollarSign, 
      color: 'bg-indigo-600',
      description: 'Total membership inflows'
    },
    { 
      label: 'Kit Inventory', 
      value: `${stats.soldDresses}/${stats.allocatedDresses}`, 
      change: '+4.2%', 
      trend: 'up', 
      icon: Package, 
      color: 'bg-emerald-500',
      description: 'Distributed/Allocated units'
    },
    { 
      label: 'Active Roster', 
      value: members.length.toString(), 
      change: '+18.1%', 
      trend: 'up', 
      icon: Users, 
      color: 'bg-amber-500',
      description: 'Total registered participants'
    },
    { 
      label: 'Liquidity Gap', 
      value: `₵${stats.outstandingBalance.toLocaleString()}`, 
      change: '-2.4%', 
      trend: 'down', 
      icon: TrendingUp, 
      color: 'bg-rose-500',
      description: 'Pending member balances'
    }
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Quick Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Activity size={24} />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">System Status: Operational</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Real-time sync active across {branches.length} branches</p>
          </div>
        </div>
        <button 
          onClick={onAuditStream}
          className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-slate-900/10"
        >
          View Activity Stream
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm group hover:border-indigo-500/50 transition-all duration-300">
            <div className="flex items-start justify-between mb-6">
              <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-100 dark:shadow-none group-hover:scale-110 transition-transform duration-500`}>
                <stat.icon size={26} strokeWidth={2.5} />
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black ${stat.trend === 'up' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600' : 'bg-rose-50 dark:bg-rose-500/10 text-rose-600'}`}>
                {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
            <h4 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter mb-2">{stat.value}</h4>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-10 rounded-[48px] border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 dark:bg-indigo-500/5 rounded-bl-[100%]"></div>
          <div className="relative z-10 flex items-center justify-between mb-12">
            <div>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Revenue Velocity</h4>
              <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Branch Performance</p>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94A3B8', fontWeight: 800}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94A3B8', fontWeight: 800}} />
                <Tooltip 
                  cursor={{stroke: '#6366f1', strokeWidth: 2}}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '24px', border: 'none', padding: '16px', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.5)' }}
                  itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 900, textTransform: 'uppercase' }}
                  labelStyle={{ color: '#6366f1', marginBottom: '8px', fontSize: '10px', fontWeight: 900 }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-10 rounded-[48px] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Latest Roster</h4>
            <span className="bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest">Live Feed</span>
          </div>
          <div className="space-y-6">
            {recentMembers.map((member, i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl flex items-center justify-center font-black text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 dark:text-white truncate max-w-[120px]">{member.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{branches.find(b => b.id === member.branchId)?.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-slate-900 dark:text-white">₵{member.paymentAmount.toLocaleString()}</p>
                  <p className={`text-[9px] font-black uppercase tracking-widest ${member.status === MemberStatus.APPROVED ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {member.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-5 border-2 border-dashed border-slate-100 dark:border-slate-800 text-slate-400 hover:text-indigo-600 hover:border-indigo-200 dark:hover:border-indigo-900 rounded-[28px] text-[10px] font-black uppercase tracking-[0.2em] transition-all">
            View Global Roster
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
