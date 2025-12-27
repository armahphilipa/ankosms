
import React from 'react';
import { 
  Package, 
  ShoppingBag, 
  AlertTriangle, 
  Layers, 
  History, 
  ArrowUpRight, 
  ArrowDownRight, 
  RotateCcw,
  Search,
  ChevronDown,
  BrainCircuit,
  Sparkles
} from 'lucide-react';
import { UserRole, GlobalStats, Branch, MovementType } from '../types';
import { INITIAL_STOCK_MOVEMENTS } from '../lib/mockData';

interface InventoryManagementProps {
  role: UserRole;
  stats: GlobalStats;
  branches: Branch[];
  onAIInsights?: () => void;
}

const InventoryManagement: React.FC<InventoryManagementProps> = ({ role, stats, branches, onAIInsights }) => {
  const isAdmin = role === UserRole.ADMIN;
  const movements = INITIAL_STOCK_MOVEMENTS;

  return (
    <div className="space-y-8">
      {/* AI Stock Intelligence Integration */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-8 rounded-[40px] shadow-2xl shadow-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-white/10 transition-all"></div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl flex items-center justify-center text-white shadow-inner">
            <BrainCircuit size={32} />
          </div>
          <div>
            <h3 className="text-xl font-black text-white tracking-tight">AI Stock Intelligence</h3>
            <p className="text-indigo-100/60 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Predictive rebalancing & size velocity analysis</p>
          </div>
        </div>
        <button 
          onClick={onAIInsights}
          className="relative z-10 px-8 py-4 bg-white text-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
        >
          <Sparkles size={16} />
          Synthesize Insights
        </button>
      </div>

      {/* Global Stock Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl">
              <Package size={24} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Inventory</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white">{isAdmin ? stats.totalDresses : branches[0].allocatedDresses}</p>
            </div>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-1000" 
              style={{ width: `${(isAdmin ? stats.allocatedDresses : branches[0].soldDresses) / (isAdmin ? stats.totalDresses : branches[0].allocatedDresses) * 100}%` }}
            ></div>
          </div>
          <p className="mt-3 text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-tight">
            {isAdmin ? `${stats.allocatedDresses} UNITS IN BRANCHES` : `${branches[0].soldDresses} UNITS LIQUIDATED`}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl">
              <ShoppingBag size={24} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Net Available</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white">{isAdmin ? stats.remainingDresses : branches[0].allocatedDresses - branches[0].soldDresses - branches[0].reservedDresses}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">Live Warehouse Floor</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-2xl">
              <AlertTriangle size={24} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">On Hold</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white">{isAdmin ? branches.reduce((acc, b) => acc + b.reservedDresses, 0) : branches[0].reservedDresses}</p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">Awaiting Approval</p>
        </div>
      </div>

      {/* Enhanced Branch Inventory Table */}
      {isAdmin && (
        <div className="bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                <Layers size={22} className="text-indigo-600 dark:text-indigo-400" />
                Branch Stock Distribution
              </h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Granular size-level breakdown across branches</p>
            </div>
            <button className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 px-5 py-2.5 rounded-2xl transition-all uppercase tracking-widest">
              Rebalance Stock
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-50 dark:border-slate-800">
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Branch Profile</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Allocated</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest min-w-[300px]">Size Granularity</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Sales (Vol)</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Health Index</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {branches.map((branch) => (
                  <tr key={branch.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-10 py-6">
                      <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{branch.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Loc: {branch.id}</p>
                    </td>
                    <td className="px-10 py-6">
                      <span className="text-sm font-black text-slate-700 dark:text-slate-300">{branch.allocatedDresses} Units</span>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex gap-2">
                        {branch.sizeAllocation && Object.entries(branch.sizeAllocation).map(([size, count]) => (
                          <div key={size} className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-2 rounded-xl text-center group hover:border-indigo-200 dark:hover:border-indigo-500 transition-all">
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter mb-1">{size}</p>
                            <p className="text-xs font-black text-slate-900 dark:text-white">{count}</p>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-10 py-6 text-sm font-black text-emerald-600 dark:text-emerald-400">
                      <div className="flex items-center gap-2">
                        {branch.soldDresses}
                        <ArrowUpRight size={14} />
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-4">
                        <div className="flex-1 bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden min-w-[80px]">
                          <div 
                            className={`h-full transition-all duration-700 ${ (branch.soldDresses / branch.allocatedDresses) > 0.7 ? 'bg-rose-500' : 'bg-indigo-500'}`} 
                            style={{ width: `${(branch.soldDresses / branch.allocatedDresses) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-[10px] font-black text-slate-900 dark:text-slate-300">
                          {Math.round((branch.soldDresses / branch.allocatedDresses) * 100)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Stock Movement History Section */}
      <div className="bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-10 py-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
              <History size={22} className="text-indigo-600 dark:text-indigo-400" />
              Stock Movement History
            </h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Audit log of all inventory transfers and sales</p>
          </div>
          <div className="flex gap-2">
             <div className="relative group">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-500" size={14} />
               <input type="text" placeholder="Filter log..." className="bg-slate-50 dark:bg-slate-800 border border-transparent dark:border-slate-700 rounded-xl py-2 pl-9 pr-4 text-[10px] font-bold outline-none focus:border-indigo-100 dark:focus:border-indigo-500 w-40 transition-all text-slate-900 dark:text-white" />
             </div>
             <button className="p-2.5 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-xl hover:text-slate-600 dark:hover:text-white transition-all">
               <ChevronDown size={14} />
             </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50 dark:border-slate-800">
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Timestamp</th>
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Movement Type</th>
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Entity / Branch</th>
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Volume (Qty)</th>
                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Activity Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50/50 dark:divide-slate-800/50">
              {movements.map((move) => (
                <tr key={move.id} className="group hover:bg-slate-50/30 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-10 py-6">
                    <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500">{move.date}</p>
                  </td>
                  <td className="px-10 py-6">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest
                      ${move.type === MovementType.ALLOCATION ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' : 
                        move.type === MovementType.SALE ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400'}
                    `}>
                      {move.type === MovementType.ALLOCATION && <ArrowDownRight size={10} />}
                      {move.type === MovementType.SALE && <ArrowUpRight size={10} />}
                      {move.type === MovementType.RETURN && <RotateCcw size={10} />}
                      {move.type}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
                      {branches.find(b => b.id === move.branchId)?.name || 'Central Warehouse'}
                    </p>
                  </td>
                  <td className="px-10 py-6">
                    <p className="text-sm font-black text-slate-900 dark:text-white">
                      {move.type === MovementType.RETURN ? '-' : '+'}{move.quantity} <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest ml-1">{move.size ? `SIZE ${move.size}` : 'UNITS'}</span>
                    </p>
                  </td>
                  <td className="px-10 py-6">
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400 italic max-w-xs truncate">"{move.notes}"</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className="bg-rose-50 dark:bg-rose-500/5 border border-rose-100 dark:border-rose-500/20 p-8 rounded-[40px] flex items-center gap-6 animate-in slide-in-from-bottom-2 duration-500">
        <div className="w-16 h-16 bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 rounded-3xl flex items-center justify-center shrink-0">
          <AlertTriangle size={32} strokeWidth={2.5} />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-black text-rose-900 dark:text-rose-400 tracking-tight">Supply Chain Alert</h4>
          <p className="text-sm text-rose-700 dark:text-rose-300/70 font-medium leading-relaxed mt-1">
            {isAdmin 
              ? "Global remaining inventory is below 20%. Consider placing a new order for bespoke masquerade ensembles to maintain operational continuity."
              : "Branch inventory is critical. Please initiate an 'Allocation Request' to the primary hub to replenish your showroom stock."}
          </p>
        </div>
        <button className="px-8 py-4 bg-white dark:bg-slate-900 text-xs font-black text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30 rounded-[22px] shadow-xl shadow-rose-100 dark:shadow-rose-900/20 hover:bg-rose-100 dark:hover:bg-slate-800 transition-all uppercase tracking-widest whitespace-nowrap">
          Order New Batch
        </button>
      </div>
    </div>
  );
};

export default InventoryManagement;
