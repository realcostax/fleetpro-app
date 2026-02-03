
import { Vehicle, InventoryItem, TransactionLog, User } from '../types';

const KEYS = {
  VEHICLES: 'fleet_manager_vehicles',
  INVENTORY: 'fleet_manager_inventory',
  LOGS: 'fleet_manager_logs',
  USERS: 'fleet_manager_users',
  SESSION: 'fleet_manager_session'
};

export const storage = {
  // Users
  getUsers: (): User[] => {
    const data = localStorage.getItem(KEYS.USERS);
    const users = data ? JSON.parse(data) : [];
    // Seed default admin if empty
    if (users.length === 0) {
      const defaultAdmin: User = {
        id: '1',
        username: 'admin',
        password: 'admin123',
        role: 'Admin',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem(KEYS.USERS, JSON.stringify([defaultAdmin]));
      return [defaultAdmin];
    }
    return users;
  },
  saveUsers: (users: User[]) => {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  },

  // Session
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(KEYS.SESSION);
    return data ? JSON.parse(data) : null;
  },
  setSession: (user: User | null) => {
    if (user) localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
    else localStorage.removeItem(KEYS.SESSION);
  },

  // Fleet Data
  getVehicles: (): Vehicle[] => {
    const data = localStorage.getItem(KEYS.VEHICLES);
    return data ? JSON.parse(data) : [];
  },
  saveVehicles: (vehicles: Vehicle[]) => {
    localStorage.setItem(KEYS.VEHICLES, JSON.stringify(vehicles));
  },
  
  getInventory: (): InventoryItem[] => {
    const data = localStorage.getItem(KEYS.INVENTORY);
    return data ? JSON.parse(data) : [];
  },
  saveInventory: (inventory: InventoryItem[]) => {
    localStorage.setItem(KEYS.INVENTORY, JSON.stringify(inventory));
  },
  
  getLogs: (): TransactionLog[] => {
    const data = localStorage.getItem(KEYS.LOGS);
    return data ? JSON.parse(data) : [];
  },
  saveLogs: (logs: TransactionLog[]) => {
    localStorage.setItem(KEYS.LOGS, JSON.stringify(logs));
  }
};
