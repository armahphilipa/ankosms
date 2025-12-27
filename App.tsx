
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Store, 
  Wallet, 
  Package, 
  Bell, 
  ShieldCheck, 
  LogOut, 
  UserCircle,
  Search,
  Settings as SettingsIcon,
  ChevronRight,
  Info,
  Calendar as CalendarIcon,
  X,
  ArrowRight,
  ArrowUpRight,
  Sun,
  Moon,
  Check,
  AlertCircle,
  AlertTriangle,
  Info as InfoIcon,
  Menu,
  FileText,
  Activity,
  Download,
  BrainCircuit,
  Sparkles
} from 'lucide-react';
import { UserRole, Member, Branch, GlobalStats, MemberStatus, Transaction, PaymentStatus, ClubEvent, ClubNotification, NotificationType, MovementType } from './types';
import { INITIAL_BRANCHES, INITIAL_MEMBERS, INITIAL_STATS, INITIAL_TRANSACTIONS, INITIAL_EVENTS, INITIAL_NOTIFICATIONS, INITIAL_STOCK_MOVEMENTS } from './lib/mockData';
import Dashboard from './components/Dashboard';
import MemberManagement from './components/MemberManagement';
import InventoryManagement from './components/InventoryManagement';
import FinanceManagement from './components/FinanceManagement';
import BranchManagement from './components/BranchManagement';
import AuthPage from './components/AuthPage';
import SettingsPanel from './components/SettingsPanel';
import EventCalendar from './components/EventCalendar';
import { GoogleGenAI } from "@google/genai";

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(UserRole.ADMIN);
  const [currentBranchId, setCurrentBranchId] = useState<string>('b1'); 
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Feature Modals & AI States
  const [activeAuditBranch, setActiveAuditBranch] = useState<Branch | null>(null);
  const [showFullActivityLog, setShowFullActivityLog] = useState(false);
  const [aiAuditReport, setAiAuditReport] = useState<string | null>(null);
  const [aiInventoryInsights, setAiInventoryInsights] = useState<string | null>(null);
  const [isGeneratingAudit, setIsGeneratingAudit] = useState(false);
  const [isGeneratingInventory, setIsGeneratingInventory] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved as 'light' | 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [branches, setBranches] = useState<Branch[]>(INITIAL_BRANCHES);
  const [stats, setStats] = useState<GlobalStats>(INITIAL_STATS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [events, setEvents] = useState<ClubEvent[]>(INITIAL_EVENTS);
  const [notifications, setNotifications] = useState<ClubNotification[]>(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState<{ id: string, title: string, message: string, type: NotificationType } | null>(null);

  const filteredMembers = useMemo(() => 
    currentUserRole === UserRole.ADMIN ? members : members.filter(m => m.branchId === currentBranchId),
    [members, currentUserRole, currentBranchId]
  );

  const filteredBranches = useMemo(() => 
    currentUserRole === UserRole.ADMIN ? branches : branches.filter(b => b.id === currentBranchId),
    [branches, currentUserRole, currentBranchId]
  );

  const filteredTransactions = useMemo(() => 
    currentUserRole === UserRole.ADMIN ? transactions : transactions.filter(t => t.branchId === currentBranchId),
    [transactions, currentUserRole, currentBranchId]
  );

  const filteredEvents = useMemo(() => 
    currentUserRole === UserRole.ADMIN ? events : events.filter(e => !e.branchId || e.branchId === currentBranchId),
    [events, currentUserRole, currentBranchId]
  );

  const pendingApprovalsCount = useMemo(() => 
    filteredMembers.filter(m => m.status === MemberStatus.PENDING).length, 
    [filteredMembers]
  );

  const unreadNotificationsCount = useMemo(() => 
    notifications.filter(n => !n.read).length,
    [notifications]
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return { members: [], branches: [], transactions: [] };
    const query = searchQuery.toLowerCase();
    return {
      members: members.filter(m => m.name.toLowerCase().includes(query) || m.email.toLowerCase().includes(query)).slice(0, 3),
      branches: branches.filter(b => b.name.toLowerCase().includes(query) || b.managerName.toLowerCase().includes(query)).slice(0, 3),
      transactions: transactions.filter(t => t.description.toLowerCase().includes(query)).slice(0, 3)
    };
  }, [searchQuery, members, branches, transactions]);

  const hasResults = searchResults.members.length > 0 || searchResults.branches.length > 0 || searchResults.transactions.length > 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const addNotification = (title: string, message: string, type: NotificationType) => {
    const id = `notif-${Date.now()}`;
    const newNotif: ClubNotification = {
      id,
      title,
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    setToast({ id, title, message, type });
    setTimeout(() => setToast(prev => prev?.id === id ? null : prev), 4000);
  };

  const handleLogin = (role: UserRole, branchId?: string) => {
    setCurrentUserRole(role);
    if (branchId) setCurrentBranchId(branchId);
    setIsAuthenticated(true);
    setActiveTab('dashboard');
    addNotification('Access Granted', 'Successfully logged into the Masquerade Enterprise Hub.', 'SUCCESS');
  };

  const handleUpdatePayment = (memberId: string, amount: number, status: PaymentStatus) => {
    const member = members.find(m => m.id === memberId);
    if (!member) return;

    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        const newTx: Transaction = {
          id: `tx-${Date.now()}`,
          type: 'INCOME',
          category: 'Membership',
          amount: amount,
          date: new Date().toISOString().split('T')[0],
          branchId: m.branchId,
          description: `Payment from ${m.name}`
        };
        setTransactions(prevTx => [...prevTx, newTx]);
        setBranches(prevB => prevB.map(b => b.id === m.branchId ? { ...b, revenue: b.revenue + amount } : b));
        setStats(prevS => ({ ...prevS, totalRevenue: prevS.totalRevenue + amount, outstandingBalance: Math.max(0, prevS.outstandingBalance - amount) }));
        
        addNotification(
          'Payment Processed', 
          `Received ₵${amount.toLocaleString()} from ${m.name}. Balance updated.`, 
          'SUCCESS'
        );
        
        return { ...m, paymentAmount: m.paymentAmount + amount, paymentStatus: status };
      }
      return m;
    }));
  };

  const handleApproveMember = (memberId: string) => {
    const member = members.find(m => m.id === memberId);
    if (!member) return;

    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        setBranches(prevBranches => prevBranches.map(b => b.id === m.branchId ? { ...b, soldDresses: b.soldDresses + 1, reservedDresses: Math.max(0, b.reservedDresses - 1) } : b));
        
        addNotification(
          'Member Approved', 
          `${m.name}'s membership has been activated and kit reserved.`, 
          'SUCCESS'
        );
        
        return { ...m, status: MemberStatus.APPROVED };
      }
      return m;
    }));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Functional Logic for specific buttons
  const exportTransactionsToCSV = () => {
    const headers = ['ID', 'Date', 'Type', 'Category', 'Description', 'Amount', 'Branch'];
    const rows = filteredTransactions.map(tx => [
      tx.id,
      tx.date,
      tx.type,
      tx.category,
      `"${tx.description}"`,
      tx.amount,
      branches.find(b => b.id === tx.branchId)?.name || 'N/A'
    ]);
    
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `masquerade_ledger_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    addNotification('Export Successful', 'Financial ledger has been downloaded as CSV.', 'SUCCESS');
  };

  const generateAIAuditReport = async () => {
    setIsGeneratingAudit(true);
    setAiAuditReport(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Act as a senior financial auditor for a luxury cultural organization called 'The Masquerade Collective'. 
      Analyze these organizational statistics and provide a professional, concise executive summary with 3 key recommendations focusing on revenue recovery and liquidity.
      
      STATS:
      - Total Revenue: GH₵${stats.totalRevenue}
      - Total Expenses: GH₵${stats.totalExpenses}
      - Outstanding Balance (Uncollected): GH₵${stats.outstandingBalance}
      - Revenue Target Attainment: ${Math.round((stats.totalRevenue / (stats.totalRevenue + stats.outstandingBalance)) * 100)}%
      - Total Active Branches: ${branches.length}
      
      Format your response with professional headings. Use a confident, corporate tone.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });

      setAiAuditReport(response.text);
      addNotification('Audit Generated', 'AI-powered financial assessment is ready.', 'SUCCESS');
    } catch (error) {
      console.error('Audit Error:', error);
      addNotification('Audit Failed', 'Cloud analysis unavailable.', 'DANGER');
    } finally {
      setIsGeneratingAudit(false);
    }
  };

  const generateAIInventoryInsights = async () => {
    setIsGeneratingInventory(true);
    setAiInventoryInsights(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const branchData = branches.map(b => ({
        name: b.name,
        allocated: b.allocatedDresses,
        sold: b.soldDresses,
        reserved: b.reservedDresses,
        sizes: b.sizeAllocation
      }));

      const prompt = `Act as a Supply Chain Consultant for 'The Masquerade Collective'.
      Analyze the following branch inventory data and provide:
      1. A Stock Health Score (0-100) for the whole organization.
      2. Specific rebalancing advice (e.g., 'Move 5 Large kits from Branch A to Branch B' based on sales velocity).
      3. Size-level bottleneck predictions for the upcoming festival season.
      
      DATA:
      ${JSON.stringify(branchData, null, 2)}
      
      Be concise, actionable, and use a bulleted list for recommendations.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });

      setAiInventoryInsights(response.text);
      addNotification('Intelligence Synced', 'Inventory rebalancing strategy is ready.', 'SUCCESS');
    } catch (error) {
      console.error('AI Error:', error);
      addNotification('Intelligence Error', 'Could not sync with AI core.', 'DANGER');
    } finally {
      setIsGeneratingInventory(false);
    }
  };

  const navigation = [
    { name: 'Dashboard', id: 'dashboard', icon: LayoutDashboard },
    { name: 'Calendar', id: 'calendar', icon: CalendarIcon },
    { name: 'Members', id: 'members', icon: Users, badge: pendingApprovalsCount },
    { name: 'Inventory', id: 'inventory', icon: Package },
    { name: 'Finances', id: 'finances', icon: Wallet },
    ...(currentUserRole === UserRole.ADMIN ? [{ name: 'Branches', id: 'branches', icon: Store }] : [])
  ];

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const getNotifIcon = (type: NotificationType) => {
    switch (type) {
      case 'SUCCESS': return { icon: Check, color: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600' };
      case 'WARNING': return { icon: AlertTriangle, color: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600' };
      case 'DANGER': return { icon: AlertCircle, color: 'bg-rose-50 dark:bg-rose-500/10 text-rose-600' };
      default: return { icon: InfoIcon, color: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600' };
    }
  };

  if (!isAuthenticated) return <AuthPage onLogin={handleLogin} />;

  return (
    <div className="min-h-screen flex bg-[#F8F9FC] dark:bg-[#020617] transition-colors duration-300">
      
      {/* Universal AI Result Modal */}
      {(isGeneratingAudit || isGeneratingInventory || aiAuditReport || aiInventoryInsights) && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[48px] w-full max-w-3xl shadow-2xl border border-white/20 dark:border-slate-800 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-8 py-6 sm:px-12 sm:py-10 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-indigo-50/20 dark:bg-indigo-500/5 shrink-0">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center">
                   <BrainCircuit size={24} />
                 </div>
                 <div>
                   <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
                     {aiInventoryInsights ? 'Supply Chain Intelligence' : 'Enterprise Audit Intelligence'}
                   </h3>
                   <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest mt-2">
                     Cognitive Analysis via Gemini 3
                   </p>
                 </div>
               </div>
               <button onClick={() => { setAiAuditReport(null); setAiInventoryInsights(null); setIsGeneratingAudit(false); setIsGeneratingInventory(false); }} className="p-3 bg-white dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                 <X size={20} />
               </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 sm:p-12">
               {(isGeneratingAudit || isGeneratingInventory) ? (
                 <div className="flex flex-col items-center justify-center py-20 space-y-6">
                    <div className="w-16 h-16 border-4 border-indigo-100 dark:border-indigo-900/30 border-t-indigo-600 rounded-full animate-spin"></div>
                    <div className="text-center">
                      <p className="text-lg font-black text-slate-900 dark:text-white">Synthesizing Real-time Data...</p>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">Cross-referencing {aiInventoryInsights ? 'stock velocity' : 'financial liquidity'} across nodes</p>
                    </div>
                 </div>
               ) : (
                 <div className="prose prose-slate dark:prose-invert max-w-none">
                    <div className="whitespace-pre-wrap text-slate-600 dark:text-slate-300 font-medium leading-relaxed font-inter">
                      {aiAuditReport || aiInventoryInsights}
                    </div>
                 </div>
               )}
            </div>
            <div className="px-12 py-8 bg-slate-50 dark:bg-slate-950/30 border-t border-slate-100 dark:border-slate-800 flex justify-end shrink-0">
              <button onClick={() => { setAiAuditReport(null); setAiInventoryInsights(null); setIsGeneratingAudit(false); setIsGeneratingInventory(false); }} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all">Dismiss Analysis</button>
            </div>
          </div>
        </div>
      )}

      {/* Other Modals (Audit Stream, Detailed Branch) remain as defined previously */}
      {showFullActivityLog && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[48px] w-full max-w-2xl shadow-2xl border border-white/20 dark:border-slate-800 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-8 py-6 sm:px-12 sm:py-10 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between shrink-0">
               <div>
                 <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">Global Activity Audit</h3>
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Historical stream of organizational events</p>
               </div>
               <button onClick={() => setShowFullActivityLog(false)} className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-2xl transition-all">
                 <X size={20} />
               </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 sm:p-12 space-y-6">
               <div className="space-y-4">
                  {[...INITIAL_STOCK_MOVEMENTS].reverse().map((move, i) => (
                    <div key={i} className="flex gap-4 items-start border-l-2 border-slate-100 dark:border-slate-800 pl-6 pb-6 last:pb-0 relative">
                      <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-indigo-500"></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{move.type}</p>
                          <span className="text-[9px] font-bold text-slate-400 uppercase">{move.date}</span>
                        </div>
                        <p className="text-sm font-black text-slate-900 dark:text-white">Distribution: {branches.find(b => b.id === move.branchId)?.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium italic mt-1">"{move.notes}"</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      )}

      {activeAuditBranch && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[48px] w-full max-w-4xl shadow-2xl border border-white/20 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-8 py-6 sm:px-12 sm:py-10 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between shrink-0">
               <div className="flex items-center gap-6">
                 <div className="w-14 h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl flex items-center justify-center font-black text-xl">
                    {activeAuditBranch.name.charAt(0)}
                 </div>
                 <div>
                   <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">{activeAuditBranch.name} Branch Overview</h3>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Manager: {activeAuditBranch.managerName} • ID: {activeAuditBranch.id}</p>
                 </div>
               </div>
               <button onClick={() => setActiveAuditBranch(null)} className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-2xl transition-all">
                 <X size={20} />
               </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 sm:p-12 space-y-10">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Branch Revenue</p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">₵{activeAuditBranch.revenue.toLocaleString()}</p>
                    <div className="mt-4 flex items-center gap-2 text-emerald-500 font-black text-[10px] uppercase">
                      <ArrowUpRight size={14} /> +12% from last month
                    </div>
                 </div>
                 <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Member Count</p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">{members.filter(m => m.branchId === activeAuditBranch.id).length}</p>
                    <div className="mt-4 flex items-center gap-2 text-indigo-500 font-black text-[10px] uppercase">
                      <Users size={14} /> 100% Active approved
                    </div>
                 </div>
                 <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Stock Utilization</p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">{Math.round((activeAuditBranch.soldDresses / activeAuditBranch.allocatedDresses) * 100)}%</p>
                    <div className="mt-4 flex items-center gap-2 text-amber-500 font-black text-[10px] uppercase">
                      <Package size={14} /> {activeAuditBranch.allocatedDresses - activeAuditBranch.soldDresses} Kits remaining
                    </div>
                 </div>
               </div>

               <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Size Allocation Matrix</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {activeAuditBranch.sizeAllocation && Object.entries(activeAuditBranch.sizeAllocation).map(([size, count]) => (
                      <div key={size} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm text-center">
                        <p className="text-xs font-black text-slate-400 uppercase mb-2">{size}</p>
                        <p className="text-2xl font-black text-slate-900 dark:text-white">{count}</p>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
            <div className="px-12 py-8 bg-slate-50 dark:bg-slate-950/30 border-t border-slate-100 dark:border-slate-800 flex justify-end shrink-0">
               <button onClick={() => { setActiveAuditBranch(null); setActiveTab('finances'); }} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all">Financial Details</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification Container */}
      {toast && (
        <div className="fixed top-4 right-4 md:top-8 md:right-8 z-[200] animate-in slide-in-from-right-10 duration-500">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl rounded-[32px] p-4 md:p-6 flex items-center gap-4 md:gap-6 max-w-[calc(100vw-2rem)] md:min-w-[320px] backdrop-blur-xl">
            <div className={`w-10 h-10 md:w-14 md:h-14 rounded-2xl flex items-center justify-center shrink-0 ${getNotifIcon(toast.type).color}`}>
              {React.createElement(getNotifIcon(toast.type).icon, { size: 20 })}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-black text-slate-900 dark:text-white mb-0.5 truncate">{toast.title}</p>
              <p className="text-[10px] md:text-xs text-slate-400 font-medium leading-relaxed line-clamp-2">{toast.message}</p>
            </div>
            <button onClick={() => setToast(null)} className="text-slate-300 hover:text-slate-500 shrink-0">
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Sidebar Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 w-[280px] bg-white dark:bg-slate-950 border-r border-slate-100 dark:border-slate-900 transition-all duration-300 transform lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-8">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                  <ShieldCheck size={26} strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-slate-900 dark:text-white font-black text-xl tracking-tight leading-none">ClubHub</h1>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Management Pro</p>
                </div>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400">
                <X size={20} />
              </button>
            </div>
            <nav className="space-y-2">
              <p className="text-slate-400 dark:text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4 ml-2">Main Menu</p>
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full group flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
                >
                  <div className="flex items-center gap-4">
                    <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'group-hover:text-indigo-600 dark:group-hover:text-indigo-400'} />
                    <span className="text-sm font-bold">{item.name}</span>
                  </div>
                  {item.badge > 0 && <span className={`text-[10px] px-2 py-0.5 rounded-lg font-black ${activeTab === item.id ? 'bg-white text-indigo-600' : 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'}`}>{item.badge}</span>}
                </button>
              ))}
            </nav>
          </div>
          <div className="mt-auto p-6 space-y-4">
            <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-3xl border border-slate-100 dark:border-slate-800">
              <div className="flex flex-col gap-2">
                <button onClick={() => setCurrentUserRole(UserRole.ADMIN)} className={`text-[10px] font-black py-2.5 rounded-xl transition-all ${currentUserRole === UserRole.ADMIN ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg' : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>Admin View</button>
                <button onClick={() => setCurrentUserRole(UserRole.BRANCH_MANAGER)} className={`text-[10px] font-black py-2.5 rounded-xl transition-all ${currentUserRole === UserRole.BRANCH_MANAGER ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg' : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}>Branch Lead</button>
              </div>
            </div>
            <div className="flex items-center gap-4 p-2">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400"><UserCircle size={24} /></div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-black text-slate-900 dark:text-white truncate">{currentUserRole === UserRole.ADMIN ? 'Global Admin' : (branches.find(b => b.id === currentBranchId)?.managerName || 'Manager')}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase truncate">{currentUserRole === UserRole.ADMIN ? 'HQ Control' : filteredBranches[0]?.name || 'Branch'}</p>
              </div>
              <button onClick={() => setIsAuthenticated(false)} className="text-slate-400 hover:text-rose-500 transition-colors"><LogOut size={18} /></button>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 lg:ml-[280px] p-4 sm:p-6 lg:p-10 relative overflow-x-hidden">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 lg:mb-12">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 hover:text-indigo-600 transition-all shadow-sm"
            >
              <Menu size={20} />
            </button>
            <div>
              <h2 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">{navigation.find(n => n.id === activeTab)?.name}</h2>
              <div className="flex items-center gap-2 text-slate-400 text-[10px] sm:text-sm font-bold mt-1">
                <span>Workspace</span><ChevronRight size={14} /><span className="text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 rounded-lg">{currentUserRole === UserRole.ADMIN ? 'Global' : filteredBranches[0]?.name}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 ml-auto md:ml-0">
             <div className="relative group hidden sm:block" ref={searchRef}>
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
               <input 
                  type="text" 
                  placeholder="Global search..." 
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 pl-12 pr-10 text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-600 dark:focus:border-indigo-400 shadow-sm w-[200px] lg:w-[300px] transition-all text-slate-900 dark:text-white" 
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setShowSearchResults(true); }}
                  onFocus={() => setShowSearchResults(true)}
               />
               {searchQuery && (
                 <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500"><X size={14} /></button>
               )}
               {showSearchResults && searchQuery.trim() !== '' && (
                 <div className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-[100] animate-in fade-in slide-in-from-top-2">
                    {!hasResults ? (
                      <div className="p-8 text-center"><p className="text-sm font-bold text-slate-400">No records found.</p></div>
                    ) : (
                      <div className="max-h-[400px] overflow-y-auto">
                        {searchResults.members.length > 0 && (
                          <div className="p-4 border-b border-slate-50 dark:border-slate-800">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Members</h4>
                            <div className="space-y-1">
                              {searchResults.members.map(m => (
                                <button key={m.id} onClick={() => { setActiveTab('members'); setSearchQuery(''); setShowSearchResults(false); }} className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 text-left group">
                                  <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center text-[10px] font-black">{m.name.charAt(0)}</div>
                                    <div><p className="text-xs font-black text-slate-900 dark:text-white">{m.name}</p><p className="text-[9px] text-slate-400">{m.email}</p></div>
                                  </div>
                                  <ArrowRight size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                 </div>
               )}
             </div>
             <button onClick={toggleTheme} className="p-2.5 sm:p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all">
               {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
             </button>
             
             {/* Notification Center */}
             <div className="relative" ref={notificationRef}>
               <button 
                 onClick={() => setShowNotifications(!showNotifications)} 
                 className={`p-2.5 sm:p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm relative transition-all ${showNotifications ? 'text-indigo-600 ring-2 ring-indigo-600/20' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 <Bell size={18} />
                 {unreadNotificationsCount > 0 && (
                   <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border border-white dark:border-slate-900"></span>
                 )}
               </button>

               {showNotifications && (
                 <div className="absolute top-full right-0 mt-3 w-[300px] sm:w-[380px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[32px] shadow-2xl z-[100] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 backdrop-blur-xl">
                   <div className="px-6 py-4 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/20">
                     <h4 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">Recent Activity</h4>
                     <button onClick={markAllRead} className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest hover:underline">Mark Read</button>
                   </div>
                   <div className="max-h-[350px] overflow-y-auto">
                     {notifications.length === 0 ? (
                       <div className="p-10 text-center">
                         <Info size={32} className="mx-auto text-slate-200 mb-4" />
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No updates</p>
                       </div>
                     ) : (
                       notifications.map((item) => {
                         const style = getNotifIcon(item.type);
                         return (
                           <div key={item.id} className={`px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-50 last:border-0 dark:border-slate-800 ${!item.read ? 'bg-indigo-50/20 dark:bg-indigo-500/5' : ''}`}>
                             <div className="flex gap-4">
                               <div className={`w-8 h-8 rounded-xl ${style.color} flex items-center justify-center shrink-0`}>
                                 <style.icon size={16} />
                               </div>
                               <div className="flex-1 min-w-0">
                                 <div className="flex items-center justify-between mb-0.5">
                                   <p className="text-[11px] font-black text-slate-900 dark:text-white">{item.title}</p>
                                   <span className="text-[8px] font-bold text-slate-400">
                                     {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                   </span>
                                 </div>
                                 <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-2">{item.message}</p>
                               </div>
                             </div>
                           </div>
                         );
                       })
                     )}
                   </div>
                   <div className="p-4 bg-slate-50 dark:bg-slate-950/20 text-center border-t border-slate-100 dark:border-slate-800">
                     <button onClick={() => setShowFullActivityLog(true)} className="text-[10px] font-black text-slate-400 hover:text-slate-600 dark:hover:text-white uppercase tracking-widest">Full Activity Audit</button>
                   </div>
                 </div>
               )}
             </div>

             <button onClick={() => setShowSettings(true)} className="p-2.5 sm:p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm text-slate-400 hover:text-indigo-600 transition-all">
               <SettingsIcon size={18} />
             </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
          {activeTab === 'dashboard' && <Dashboard role={currentUserRole} stats={stats} branches={filteredBranches} members={filteredMembers} transactions={filteredTransactions} onAuditStream={() => setShowFullActivityLog(true)} />}
          {activeTab === 'calendar' && <EventCalendar role={currentUserRole} events={filteredEvents} branches={branches} currentBranchId={currentBranchId} onAddEvent={(e) => {
            setEvents([...events, { ...e, id: `e${Date.now()}` }]);
            addNotification('Event Created', `"${e.title}" has been added to the master itinerary.`, 'INFO');
          }} onEditEvent={(e) => setEvents(events.map(ev => ev.id === e.id ? e : ev))} onDeleteEvent={(id) => setEvents(events.filter(e => e.id !== id))} />}
          {activeTab === 'members' && <MemberManagement role={currentUserRole} members={filteredMembers} branches={branches} onApprove={handleApproveMember} onAddMember={(m) => {
            setMembers([...members, { ...m, id: `m${Date.now()}`, status: MemberStatus.PENDING, registeredAt: new Date().toISOString() }]);
            addNotification('New Registration', `${m.name} has registered and is awaiting approval.`, 'INFO');
          }} onUpdateMember={(m) => setMembers(members.map(mem => mem.id === m.id ? m : mem))} onUpdatePayment={handleUpdatePayment} currentBranchId={currentBranchId} />}
          {activeTab === 'inventory' && <InventoryManagement role={currentUserRole} stats={stats} branches={filteredBranches} onAIInsights={generateAIInventoryInsights} />}
          {activeTab === 'branches' && currentUserRole === UserRole.ADMIN && <BranchManagement branches={branches} members={members} onAddBranch={(b) => {
            setBranches([...branches, { ...b, id: `b${Date.now()}`, soldDresses: 0, reservedDresses: 0, revenue: 0 }]);
            addNotification('Branch Launched', `New branch "${b.name}" is now online.`, 'SUCCESS');
          }} onUpdateBranch={(b) => setBranches(branches.map(br => br.id === b.id ? b : br))} onViewDetailedReport={(branch) => setActiveAuditBranch(branch)} />}
          {activeTab === 'finances' && <FinanceManagement role={currentUserRole} stats={stats} transactions={filteredTransactions} branches={filteredBranches} onExportCSV={exportTransactionsToCSV} onAuditReport={generateAIAuditReport} />}
        </div>
      </main>

      <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} role={currentUserRole} branch={filteredBranches[0]} />
    </div>
  );
};

export default App;
