import { create } from 'zustand';

export type UserRole = 'citizen' | 'worker' | 'admin';
export type ReportStatus = 'pending' | 'assigned' | 'completed';
export type WasteType = 'plastic' | 'paper' | 'glass' | 'organic' | 'metal' | 'electronic' | 'hazardous' | 'mixed';

export interface WasteReport {
  id: string;
  title: string;
  description: string;
  wasteType: WasteType;
  imageUrl: string;
  lat: number;
  lng: number;
  status: ReportStatus;
  citizenId: string;
  citizenName: string;
  workerId?: string;
  workerName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AppState {
  user: User | null;
  reports: WasteReport[];
  users: User[];
  setUser: (user: User | null) => void;
  addReport: (report: WasteReport) => void;
  updateReport: (id: string, updates: Partial<WasteReport>) => void;
  setReports: (reports: WasteReport[]) => void;
}

// Mock data
const mockUsers: User[] = [
  { id: '1', name: 'Alex Green', email: 'alex@eco.com', role: 'citizen' },
  { id: '2', name: 'Sam Rivers', email: 'sam@eco.com', role: 'worker' },
  { id: '3', name: 'Jordan Park', email: 'jordan@eco.com', role: 'admin' },
];

const mockReports: WasteReport[] = [
  {
    id: '1', title: 'Plastic bottles near park', description: 'Large pile of plastic bottles dumped near the entrance of Central Park.',
    wasteType: 'plastic', imageUrl: '', lat: 40.785091, lng: -73.968285, status: 'pending',
    citizenId: '1', citizenName: 'Alex Green', createdAt: '2026-03-28T10:00:00Z', updatedAt: '2026-03-28T10:00:00Z',
  },
  {
    id: '2', title: 'Electronic waste on sidewalk', description: 'Old monitors and keyboards left on the sidewalk.',
    wasteType: 'electronic', imageUrl: '', lat: 40.758896, lng: -73.985130, status: 'assigned',
    citizenId: '1', citizenName: 'Alex Green', workerId: '2', workerName: 'Sam Rivers',
    createdAt: '2026-03-27T14:00:00Z', updatedAt: '2026-03-28T09:00:00Z',
  },
  {
    id: '3', title: 'Paper waste behind office', description: 'Boxes of paper waste behind the office building.',
    wasteType: 'paper', imageUrl: '', lat: 40.748817, lng: -73.985428, status: 'completed',
    citizenId: '1', citizenName: 'Alex Green', workerId: '2', workerName: 'Sam Rivers',
    createdAt: '2026-03-25T08:00:00Z', updatedAt: '2026-03-27T16:00:00Z',
  },
  {
    id: '4', title: 'Glass shards near school', description: 'Broken glass bottles near the playground.',
    wasteType: 'glass', imageUrl: '', lat: 40.730610, lng: -73.935242, status: 'pending',
    citizenId: '1', citizenName: 'Alex Green', createdAt: '2026-03-29T06:00:00Z', updatedAt: '2026-03-29T06:00:00Z',
  },
];

export const useAppStore = create<AppState>((set) => ({
  user: null,
  reports: mockReports,
  users: mockUsers,
  setUser: (user) => set({ user }),
  addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
  updateReport: (id, updates) =>
    set((state) => ({
      reports: state.reports.map((r) => (r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r)),
    })),
  setReports: (reports) => set({ reports }),
}));
