
import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Clock, 
  Plus, 
  Edit, 
  Trash, 
  X, 
  Info,
  Bell,
  Mail,
  Smartphone,
  ChevronDown,
  Eye,
  Tag,
  AlertTriangle
} from 'lucide-react';
import { ClubEvent, UserRole, Branch, EventCategory, ReminderTime, ReminderType } from '../types';

interface EventCalendarProps {
  role: UserRole;
  events: ClubEvent[];
  branches: Branch[];
  currentBranchId: string;
  onAddEvent: (event: Omit<ClubEvent, 'id'>) => void;
  onEditEvent: (event: ClubEvent) => void;
  onDeleteEvent: (id: string) => void;
}

const CATEGORY_STYLES: Record<EventCategory, { bg: string, text: string, border: string }> = {
  REHEARSAL: { bg: 'bg-indigo-50 dark:bg-indigo-500/10', text: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-100 dark:border-indigo-500/20' },
  FESTIVAL: { bg: 'bg-emerald-50 dark:bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-100 dark:border-emerald-500/20' },
  MEETING: { bg: 'bg-amber-50 dark:bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-100 dark:border-amber-500/20' },
  SOCIAL: { bg: 'bg-rose-50 dark:bg-rose-500/10', text: 'text-rose-600 dark:text-rose-400', border: 'border-rose-100 dark:border-rose-500/20' },
};

const REMINDER_TIMES: { value: ReminderTime; label: string }[] = [
  { value: 'NONE', label: 'No Reminder' },
  { value: '15_MIN', label: '15 min prior' },
  { value: '1_HOUR', label: '1 hour prior' },
  { value: '1_DAY', label: '1 day prior' },
  { value: '2_DAYS', label: '2 days prior' },
];

const EventCalendar: React.FC<EventCalendarProps> = ({ role, events, branches, currentBranchId, onAddEvent, onEditEvent, onDeleteEvent }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<ClubEvent | null>(null);
  const [formData, setFormData] = useState<Omit<ClubEvent, 'id'>>({
    title: '', date: new Date().toISOString().split('T')[0], time: '12:00', location: '', description: '', category: 'REHEARSAL',
    branchId: role === UserRole.ADMIN ? undefined : currentBranchId, reminderTime: 'NONE', reminderType: 'PUSH'
  });

  const isAdmin = role === UserRole.ADMIN;

  const conflict = useMemo(() => {
    if (!formData.date || !formData.time) return null;
    return events.find(e => 
      e.date === formData.date && 
      e.time === formData.time && 
      e.id !== editingEvent?.id
    );
  }, [formData.date, formData.time, events, editingEvent]);

  const handleOpenModal = (event?: ClubEvent) => {
    if (event) {
      setEditingEvent(event);
      setFormData({
        title: event.title, date: event.date, time: event.time, location: event.location, description: event.description,
        category: event.category, branchId: event.branchId, reminderTime: event.reminderTime || 'NONE', reminderType: event.reminderType || 'PUSH'
      });
    } else {
      setEditingEvent(null);
      setFormData({
        title: '', date: new Date().toISOString().split('T')[0], time: '12:00', location: '', description: '',
        category: 'REHEARSAL', branchId: isAdmin ? undefined : currentBranchId, reminderTime: 'NONE', reminderType: 'PUSH'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEvent) onEditEvent({ ...editingEvent, ...formData });
    else onAddEvent(formData);
    setIsModalOpen(false);
  };

  const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">Event Itinerary</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Coordination log for activities</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-indigo-600 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-[22px] text-[10px] sm:text-xs font-black flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 uppercase tracking-widest w-full sm:w-auto">
          <Plus size={18} strokeWidth={2.5} /> Schedule
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
        <div className="xl:col-span-2 space-y-4 sm:space-y-6">
          {sortedEvents.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[48px] p-12 sm:p-24 text-center border border-slate-100 dark:border-slate-800">
              <CalendarIcon size={40} sm:size={48} className="mx-auto mb-6 text-slate-200 dark:text-slate-700" />
              <h4 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-2">Agenda Cleared</h4>
              <p className="text-slate-400 text-xs sm:text-sm max-w-xs mx-auto font-medium">No upcoming activities found. Schedule a rehearsal to get started.</p>
            </div>
          ) : (
            sortedEvents.map((event) => {
              const eventDate = new Date(event.date);
              const styles = CATEGORY_STYLES[event.category];
              return (
                <div key={event.id} className="relative bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm p-6 sm:p-10 flex flex-col sm:flex-row gap-6 sm:gap-10 hover:border-indigo-300 dark:hover:border-indigo-600 transition-all duration-300 group overflow-hidden sm:overflow-visible">
                  
                  <div className="flex sm:flex-col items-center sm:justify-center border-b sm:border-b-0 sm:border-r border-slate-50 dark:border-slate-800 pb-4 sm:pb-0 sm:pr-10 gap-4 sm:gap-0 sm:w-36">
                    <div className="flex flex-col items-center">
                      <p className="text-[10px] sm:text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">{eventDate.toLocaleDateString('en-US', { month: 'short' })}</p>
                      <p className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tighter sm:my-1 leading-none">{eventDate.getDate()}</p>
                      <p className="text-[8px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-1">{eventDate.toLocaleDateString('en-US', { weekday: 'long' })}</p>
                    </div>
                  </div>

                  <div className="flex-1 space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-3 py-1 sm:px-4 sm:py-1.5 rounded-2xl text-[8px] sm:text-[9px] font-black uppercase tracking-[0.1em] border ${styles.bg} ${styles.text} ${styles.border}`}>
                          {event.category}
                        </span>
                        {isAdmin && (
                          <span className="bg-slate-900 dark:bg-slate-800 text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-2xl text-[8px] sm:text-[9px] font-black uppercase tracking-[0.1em] truncate max-w-[100px]">
                            {event.branchId ? branches.find(b => b.id === event.branchId)?.name : 'Primary'}
                          </span>
                        )}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">{event.title}</h4>
                      <p className="text-slate-400 dark:text-slate-500 text-[11px] sm:text-sm font-medium mt-1 sm:mt-2 line-clamp-2 leading-relaxed">{event.description}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 pt-2">
                      <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest shrink-0"><Clock size={14} className="text-indigo-600 dark:text-indigo-400" /> {event.time}</div>
                      <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest truncate"><MapPin size={14} className="text-indigo-600 dark:text-indigo-400 shrink-0" /> {event.location}</div>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:justify-center gap-2 sm:gap-3 shrink-0">
                    <button onClick={() => handleOpenModal(event)} className="flex-1 sm:flex-none w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-indigo-600 hover:text-white rounded-2xl transition-all shadow-sm active:scale-95"><Edit size={18} /></button>
                    <button onClick={() => onDeleteEvent(event.id)} className="flex-1 sm:flex-none w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-rose-500 hover:text-white rounded-2xl transition-all shadow-sm active:scale-95"><Trash size={18} /></button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-950 p-8 sm:p-10 rounded-[32px] sm:rounded-[48px] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-white/5 rounded-bl-[100%]"></div>
            <h4 className="text-[9px] sm:text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-6 sm:mb-10">Engagement Mix</h4>
            <div className="space-y-6 sm:space-y-10">
              <div><p className="text-5xl sm:text-6xl font-black tracking-tighter mb-1 sm:mb-2 leading-none">{events.length}</p><p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Planned Activities</p></div>
              <div className="space-y-3 sm:space-y-4">
                {Object.keys(CATEGORY_STYLES).map((cat) => (
                  <div key={cat} className="flex items-center justify-between text-[9px] sm:text-[10px] font-black uppercase tracking-widest border-b border-white/5 pb-2">
                    <span className="text-white/40">{cat}</span><span className="text-white">{events.filter(e => e.category === cat).length}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[56px] w-full max-w-2xl shadow-2xl border border-white/10 dark:border-slate-800 overflow-hidden animate-in zoom-in-95">
            <div className="px-8 py-6 sm:px-14 sm:py-10 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/20 dark:bg-slate-950/20">
              <div>
                <h3 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-none">{editingEvent ? 'Modify Activity' : 'Reserve Slot'}</h3>
                <p className="text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 truncate">Global itinerary setup</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 sm:p-4 bg-white dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-2xl shadow-sm">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 sm:p-14 space-y-6 sm:space-y-8 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
                <div className="md:col-span-2 space-y-2 sm:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Label Designation</label>
                  <input required type="text" className="w-full px-6 py-4 sm:px-8 sm:py-5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl sm:rounded-3xl font-black text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-all text-sm" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Calendar Date</label>
                  <input 
                    required 
                    type="date" 
                    className="w-full px-6 py-4 sm:px-8 sm:py-5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl sm:rounded-3xl font-black text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-all text-sm" 
                    value={formData.date} 
                    onChange={(e) => setFormData({...formData, date: e.target.value})} 
                  />
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Session Start</label>
                  <input 
                    required 
                    type="time" 
                    className="w-full px-6 py-4 sm:px-8 sm:py-5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl sm:rounded-3xl font-black text-slate-900 dark:text-white outline-none focus:border-indigo-600 transition-all text-sm" 
                    value={formData.time} 
                    onChange={(e) => setFormData({...formData, time: e.target.value})} 
                  />
                </div>
              </div>
              <div className="pt-4 sm:pt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="order-2 sm:order-1 flex-1 py-4 sm:py-6 text-[10px] font-black text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800 rounded-[24px] sm:rounded-[32px] hover:text-slate-600 dark:hover:text-white transition-all uppercase tracking-widest">Discard</button>
                <button type="submit" className="order-1 sm:order-2 flex-1 py-4 sm:py-6 text-[10px] font-black text-white bg-indigo-600 rounded-[24px] sm:rounded-[32px] hover:bg-indigo-700 shadow-xl shadow-indigo-600/30 transition-all uppercase tracking-widest active:scale-95">Commit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventCalendar;
