
import { Branch, Member, UserRole, MemberStatus, PaymentStatus, GlobalStats, Transaction, StockMovement, MovementType, ClubEvent, ClubNotification } from '../types';

export const INITIAL_BRANCHES: Branch[] = [
  { 
    id: 'b1', 
    name: 'Anaji', 
    managerName: 'Kofi Mensah', 
    allocatedDresses: 50, 
    soldDresses: 20, 
    reservedDresses: 5, 
    revenue: 12000,
    sizeAllocation: { 'S': 10, 'M': 20, 'L': 15, 'XL': 5 }
  },
  { 
    id: 'b2', 
    name: 'Tanokrom', 
    managerName: 'Ama Serwaa', 
    allocatedDresses: 30, 
    soldDresses: 10, 
    reservedDresses: 2, 
    revenue: 5500,
    sizeAllocation: { 'S': 5, 'M': 10, 'L': 10, 'XL': 5 }
  },
  { 
    id: 'b3', 
    name: 'Takoradi', 
    managerName: 'Kwame Boateng', 
    allocatedDresses: 40, 
    soldDresses: 15, 
    reservedDresses: 8, 
    revenue: 9200,
    sizeAllocation: { 'S': 8, 'M': 12, 'L': 12, 'XL': 8 }
  },
];

export const INITIAL_STOCK_MOVEMENTS: StockMovement[] = [
  { id: 'sm1', date: '2023-10-01', branchId: 'b1', type: MovementType.ALLOCATION, quantity: 50, notes: 'Initial season setup' },
  { id: 'sm2', date: '2023-10-02', branchId: 'b1', type: MovementType.SALE, quantity: 1, size: 'L', notes: 'Member Kwesi Appiah' },
  { id: 'sm3', date: '2023-10-03', branchId: 'b2', type: MovementType.ALLOCATION, quantity: 30, notes: 'Branch launch' },
  { id: 'sm4', date: '2023-10-04', branchId: 'b3', type: MovementType.ALLOCATION, quantity: 40, notes: 'Pre-event stock' },
  { id: 'sm5', date: '2023-10-05', branchId: 'b1', type: MovementType.RETURN, quantity: 2, size: 'M', notes: 'Defective fabric swap' },
];

export const INITIAL_MEMBERS: Member[] = [
  { id: 'm1', name: 'Kwesi Appiah', email: 'kwesi@example.com', phone: '0244123456', dressSize: 'L', paymentStatus: PaymentStatus.FULL, paymentAmount: 500, branchId: 'b1', status: MemberStatus.APPROVED, registeredAt: '2023-10-01' },
  { id: 'm2', name: 'Abena Osei', email: 'abena@example.com', phone: '0555987654', dressSize: 'M', paymentStatus: PaymentStatus.HALF, paymentAmount: 250, branchId: 'b1', status: MemberStatus.PENDING, registeredAt: '2023-10-05' },
  { id: 'm3', name: 'Yaw Antwi', email: 'yaw@example.com', phone: '0200555666', dressSize: 'XL', paymentStatus: PaymentStatus.UNPAID, paymentAmount: 0, branchId: 'b2', status: MemberStatus.PENDING, registeredAt: '2023-10-06' },
  { id: 'm4', name: 'Esi Mansa', email: 'esi@example.com', phone: '0277111222', dressSize: 'S', paymentStatus: PaymentStatus.FULL, paymentAmount: 500, branchId: 'b3', status: MemberStatus.APPROVED, registeredAt: '2023-10-02' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 't1', type: 'INCOME', category: 'Membership', amount: 500, date: '2023-10-01', branchId: 'b1', description: 'Kwesi Appiah Registration' },
  { id: 't2', type: 'EXPENSE', category: 'Maintenance', amount: 200, date: '2023-10-03', description: 'Accra storage rent' },
  { id: 't3', type: 'INCOME', category: 'Membership', amount: 500, date: '2023-10-02', branchId: 'b3', description: 'Esi Mansa Registration' },
];

export const INITIAL_EVENTS: ClubEvent[] = [
  { 
    id: 'e1', 
    title: 'Season Rehearsal', 
    date: '2023-12-15', 
    time: '18:00', 
    location: 'Takoradi Mall', 
    branchId: 'b1', 
    description: 'First major rehearsal for the masquerade season.',
    category: 'REHEARSAL'
  },
  { 
    id: 'e2', 
    title: '25th Matching Kickoff', 
    date: '2023-12-20', 
    time: '10:00', 
    location: 'G.S.T.S', 
    branchId: 'b2', 
    description: 'Official launch of the masquerade festival in Kumasi.',
    category: 'FESTIVAL'
  },
  { 
    id: 'e3', 
    title: 'Manager Strategy Meeting', 
    date: '2023-12-22', 
    time: '09:00', 
    location: 'Primary Hub (Global)', 
    description: 'Year-end performance review and strategy for next year.',
    category: 'MEETING'
  },
];

export const INITIAL_NOTIFICATIONS: ClubNotification[] = [
  { id: 'n1', title: 'Welcome to ClubHub', message: 'You have successfully logged into the management suite.', type: 'SUCCESS', timestamp: new Date().toISOString(), read: false },
  { id: 'n2', title: 'Low Stock Alert', message: 'Takoradi branch inventory is below 20%.', type: 'WARNING', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false },
  { id: 'n3', title: 'Pending Approval', message: 'Yaw Antwi is awaiting membership confirmation.', type: 'INFO', timestamp: new Date(Date.now() - 7200000).toISOString(), read: true },
];

export const INITIAL_STATS: GlobalStats = {
  totalDresses: 200,
  allocatedDresses: 120,
  soldDresses: 45,
  remainingDresses: 80,
  totalRevenue: 26700,
  totalExpenses: 4500,
  remittances: 18000,
  outstandingBalance: 4200,
};
