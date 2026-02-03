
export type Role = 'Admin' | 'Operateur';

export interface User {
  id: string;
  username: string;
  password?: string;
  role: Role;
  createdAt: string;
}

export interface Vehicle {
  plate: string;
  driver: string;
  model: string;
  oilType: string;
  wheelRef: string;
  notes: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
}

export enum TransactionType {
  RECEPTION = 'RECEPTION',
  CONSUMPTION = 'CONSUMPTION'
}

export interface TransactionLog {
  id: string;
  timestamp: string;
  vehiclePlate: string;
  itemName: string;
  quantity: number;
  type: TransactionType;
  performedBy: string; // New field for audit tracking
}

export type AppTab = 'dashboard' | 'vehicles' | 'inventory' | 'history' | 'admin-panel';
