
export enum UserRole {
  ADMIN = 'ADMIN',
  BRANCH_MANAGER = 'BRANCH_MANAGER'
}

export enum MemberStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum PaymentStatus {
  UNPAID = 'UNPAID',
  HALF = 'HALF',
  FULL = 'FULL'
}

export enum MovementType {
  ALLOCATION = 'ALLOCATION',
  SALE = 'SALE',
  RETURN = 'RETURN'
}

export type EventCategory = 'REHEARSAL' | 'FESTIVAL' | 'MEETING' | 'SOCIAL';
export type ReminderTime = 'NONE' | '15_MIN' | '1_HOUR' | '1_DAY' | '2_DAYS';
export type ReminderType = 'PUSH' | 'EMAIL' | 'BOTH';

export interface ClubEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  branchId?: string;
  description: string;
  category: EventCategory;
  reminderTime?: ReminderTime;
  reminderType?: ReminderType;
}

export interface StockMovement {
  id: string;
  date: string;
  branchId: string;
  type: MovementType;
  quantity: number;
  size?: string;
  notes?: string;
}

export interface Branch {
  id: string;
  name: string;
  managerName: string;
  allocatedDresses: number;
  soldDresses: number;
  reservedDresses: number;
  revenue: number;
  sizeAllocation?: Record<string, number>;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  dressSize: string;
  paymentStatus: PaymentStatus;
  paymentAmount: number;
  branchId: string;
  status: MemberStatus;
  registeredAt: string;
}

export interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  amount: number;
  date: string;
  branchId?: string;
  description: string;
}

export interface GlobalStats {
  totalDresses: number;
  allocatedDresses: number;
  soldDresses: number;
  remainingDresses: number;
  totalRevenue: number;
  totalExpenses: number;
  remittances: number;
  outstandingBalance: number;
}

export type NotificationType = 'INFO' | 'SUCCESS' | 'WARNING' | 'DANGER';

export interface ClubNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: string;
  read: boolean;
}
