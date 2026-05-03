export type UserRole = 'user' | 'admin' | 'moderator' | 'owner';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: UserRole;
  createdAt: number;
  balance: number;
  currency: string;
  streak: number;
  lastActive: number;
  coins: number;
  isBanned?: boolean;
}

export type TransactionType = 'income' | 'expense';

export type Category = 
  | 'Pocket Money' | 'Gift' | 'Side Hustle' // Income
  | 'Food' | 'Games' | 'Shopping' | 'School' | 'Transport'; // Expense

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: TransactionType;
  category: Category;
  description: string;
  date: number; // timestamp
}

export interface SavingsGoal {
  id: string;
  userId: string;
  title: string; // e.g., "Phone", "Shoes"
  targetAmount: number;
  currentAmount: number;
  createdAt: number;
  deadline?: number;
}

export interface Reward {
  id: string;
  userId: string;
  title: string;
  description: string;
  unlockedAt: number;
  icon: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  authorId: string;
}
