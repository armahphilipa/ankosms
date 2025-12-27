
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  CheckCircle, 
  XCircle, 
  Clock,
  UserPlus,
  Edit,
  Trash,
  CreditCard,
  X
} from 'lucide-react';
import { UserRole, Member, MemberStatus, Branch, PaymentStatus } from '../types';

interface MemberManagementProps {
  role: UserRole;
  members: Member[];
  branches: Branch[];
  currentBranchId: string;
  onApprove: (id: string) => void;
  onAddMember: (member: any) => void;
  onUpdateMember: (member: Member) => void;
  onUpdatePayment: (memberId: string, amount: number, status: PaymentStatus) => void;
}

const MemberManagement: React.FC<MemberManagementProps> = ({ role, members, branches, currentBranchId, onApprove, onAddMember, onUpdateMember, onUpdatePayment }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(PaymentStatus.HALF);

  const isAdmin = role === UserRole.ADMIN;
  
  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || m.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || m.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', dressSize: 'M',
    paymentStatus: PaymentStatus.UNPAID, paymentAmount: 0, branchId: currentBranchId
  });

  const handleOpenModal = (member?: Member) => {
    if (member) {
      setFormData({
        name: member.name, email: member.email, phone: member.phone, dressSize: member.dressSize,
        paymentStatus: member.paymentStatus, paymentAmount: member.paymentAmount, branchId: member.branchId
      });
    } else {
      setFormData({
        name: '', email: '', phone: '', dressSize: 'M',
        paymentStatus: PaymentStatus.UNPAID, paymentAmount: 0, branchId: currentBranchId
      });
    }
    setIsModalOpen(true);
  };

  const handleOpenPaymentModal = (member: Member) => {
    setSelectedMember(member);
    setPaymentAmount(0);
    setIsPaymentModalOpen(true);
  };

  const submitPayment = () => {
    if (selectedMember) {
      onUpdatePayment(selectedMember.id, paymentAmount, paymentStatus);
      setIsPaymentModalOpen(false);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1">
          <div className="relative group flex-1 w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Filter roster..." 
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 pl-12 pr-6 text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-600 dark:focus:border-indigo-400 shadow-sm transition-all text-slate-900 dark:text-white" 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
          </div>
          <select 
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-3 text-[10px] sm:text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest outline-none shadow-sm hover:border-indigo-600 dark:hover:border-indigo-400" 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value={MemberStatus.PENDING}>Pending Only</option>
            <option value={MemberStatus.APPROVED}>Approved Active</option>
          </select>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-indigo-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-[22px] text-[10px] sm:text-xs font-black flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 uppercase tracking-widest">
          <UserPlus size={18} strokeWidth={2.5} /> Register
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[48px] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <th className="px-6 sm:px-10 py-5 sm:py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Member Profile</th>
                <th className="px-6 sm:px-10 py-5 sm:py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Financials</th>
                <th className="px-6 sm:px-10 py-5 sm:py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Kit Size</th>
                <th className="px-6 sm:px-10 py-5 sm:py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">State</th>
                <th className="px-6 sm:px-10 py-5 sm:py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="group hover:bg-slate-50/30 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 sm:px-10 py-5 sm:py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-black text-xs sm:text-sm uppercase">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight truncate max-w-[120px] sm:max-w-none">{member.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{member.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 sm:px-10 py-5 sm:py-6">
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[8px] sm:text-[9px] font-black uppercase tracking-widest ${member.paymentStatus === PaymentStatus.FULL ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : member.paymentStatus === PaymentStatus.HALF ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400'}`}>
                        {member.paymentStatus}
                      </span>
                      <p className="text-xs font-black text-slate-900 dark:text-slate-100">₵{member.paymentAmount.toLocaleString()}</p>
                    </div>
                  </td>
                  <td className="px-6 sm:px-10 py-5 sm:py-6"><span className="text-[8px] sm:text-[9px] font-black px-2 py-1 sm:px-3 sm:py-1.5 bg-slate-900 dark:bg-slate-800 text-white rounded-xl uppercase tracking-widest">{member.dressSize}</span></td>
                  <td className="px-6 sm:px-10 py-5 sm:py-6">
                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl text-[8px] sm:text-[9px] font-black uppercase tracking-widest ${member.status === MemberStatus.APPROVED ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'}`}>
                      {member.status === MemberStatus.APPROVED ? <CheckCircle size={12} /> : <Clock size={12} />}
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 sm:px-10 py-5 sm:py-6 text-right">
                    <div className="flex items-center justify-end gap-1.5 sm:gap-2">
                      <button onClick={() => handleOpenPaymentModal(member)} className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white rounded-2xl transition-all shadow-sm"><CreditCard size={16} /></button>
                      {member.status === MemberStatus.PENDING && (
                        <button onClick={() => onApprove(member.id)} className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white rounded-2xl transition-all shadow-sm"><CheckCircle size={16} /></button>
                      )}
                      <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-rose-500 rounded-2xl transition-all shadow-sm"><Trash size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isPaymentModalOpen && selectedMember && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
           <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[48px] w-full max-w-lg shadow-2xl border border-white/20 dark:border-slate-800 overflow-hidden">
             <div className="px-8 py-6 sm:px-12 sm:py-10 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">Post Payment</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 truncate max-w-[200px]">{selectedMember.name}</p>
                </div>
                <button onClick={() => setIsPaymentModalOpen(false)} className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-2xl">
                  <X size={20} />
                </button>
             </div>
             <div className="px-8 py-8 sm:px-12 sm:py-12 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Amount Received (GHS)</label>
                  <input type="number" className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl font-black text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-all text-sm" value={paymentAmount} onChange={(e) => setPaymentAmount(Number(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Updated Status</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setPaymentStatus(PaymentStatus.HALF)} className={`py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${paymentStatus === PaymentStatus.HALF ? 'bg-amber-600 text-white shadow-lg' : 'bg-slate-50 dark:bg-slate-800 text-slate-400'}`}>Partial</button>
                    <button onClick={() => setPaymentStatus(PaymentStatus.FULL)} className={`py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${paymentStatus === PaymentStatus.FULL ? 'bg-emerald-600 text-white shadow-lg' : 'bg-slate-50 dark:bg-slate-800 text-slate-400'}`}>Cleared</button>
                  </div>
                </div>
                <button onClick={submitPayment} className="w-full py-5 bg-indigo-600 text-white rounded-[28px] text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all mt-4 active:scale-95">Confirm Receipt</button>
             </div>
           </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[48px] w-full max-w-lg shadow-2xl border border-white/20 dark:border-slate-800 overflow-hidden">
            <div className="px-8 py-6 sm:px-12 sm:py-10 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">Register Member</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Add new participant to branch</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-2xl">
                <X size={20} />
              </button>
            </div>
            <div className="px-8 py-8 sm:px-12 sm:py-12 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Form implementation for adding member (similar to payment modal inputs) */}
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 block mb-1">Full Name</label>
                  <input type="text" placeholder="Member name" className="w-full px-6 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl font-bold text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-all text-sm" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 block mb-1">Email Address</label>
                  <input type="email" placeholder="email@example.com" className="w-full px-6 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl font-bold text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-all text-sm" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 block mb-1">Phone</label>
                    <input type="text" placeholder="024XXXXXXX" className="w-full px-6 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl font-bold text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-all text-sm" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 block mb-1">Dress Size</label>
                    <select className="w-full px-6 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl font-bold text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-all text-sm appearance-none" value={formData.dressSize} onChange={(e) => setFormData({...formData, dressSize: e.target.value})}>
                      <option value="S">Small (S)</option>
                      <option value="M">Medium (M)</option>
                      <option value="L">Large (L)</option>
                      <option value="XL">Extra Large (XL)</option>
                    </select>
                  </div>
                </div>
              </div>
              <button onClick={() => { onAddMember(formData); setIsModalOpen(false); }} className="w-full py-5 bg-indigo-600 text-white rounded-[28px] text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all active:scale-95">Complete Registration</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberManagement;
