
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Truck, 
  Package, 
  History, 
  Menu, 
  X, 
  Plus, 
  LogOut,
  Settings,
  ShieldAlert
} from 'lucide-react';
import { Vehicle, InventoryItem, TransactionLog, AppTab, TransactionType } from './types';
import { storage } from './services/storage';
import { AuthProvider, useAuth } from './components/AuthContext';
import Dashboard from './components/Dashboard';
import VehicleManager from './components/VehicleManager';
import InventoryManager from './components/InventoryManager';
import HistoryLogs from './components/HistoryLogs';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';

const FleetApp: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [logs, setLogs] = useState<TransactionLog[]>([]);

  useEffect(() => {
    setVehicles(storage.getVehicles());
    setInventory(storage.getInventory());
    setLogs(storage.getLogs());
  }, []);

  useEffect(() => storage.saveVehicles(vehicles), [vehicles]);
  useEffect(() => storage.saveInventory(inventory), [inventory]);
  useEffect(() => storage.saveLogs(logs), [logs]);

  if (!user) return <Login />;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'vehicles', label: 'Vehicles', icon: Truck },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'history', label: 'History Logs', icon: History },
  ];

  if (isAdmin) {
    navItems.push({ id: 'admin-panel', label: 'Admin Panel', icon: ShieldAlert });
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard vehicles={vehicles} inventory={inventory} logs={logs} />;
      case 'vehicles': return <VehicleManager vehicles={vehicles} setVehicles={setVehicles} />;
      case 'inventory': return <InventoryManager inventory={inventory} setInventory={setInventory} vehicles={vehicles} setLogs={setLogs} />;
      case 'history': return <HistoryLogs logs={logs} />;
      case 'admin-panel': return <AdminPanel />;
      default: return <Dashboard vehicles={vehicles} inventory={inventory} logs={logs} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {isSidebarOpen && <div className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-50 transform transition-transform duration-200 lg:translate-x-0 lg:static ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Truck className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-slate-900">FleetPro</span>
          </div>
          <button className="lg:hidden" onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6 text-slate-500" /></button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => { setActiveTab(item.id as AppTab); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm ring-1 ring-blue-100' : 'text-slate-600 hover:bg-slate-100'}`}>
              <item.icon className="w-5 h-5" /> {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 sticky top-0 z-30">
          <button className="lg:hidden p-2 -ml-2 text-slate-600" onClick={() => setIsSidebarOpen(true)}><Menu className="w-6 h-6" /></button>
          <div className="flex-1 px-4 lg:px-0">
            <h1 className="text-lg font-bold text-slate-800 capitalize truncate">{activeTab.replace('-', ' ')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-900">{user.username}</p>
              <p className="text-xs text-slate-500">{user.role}</p>
            </div>
            <button onClick={logout} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 hover:bg-red-50 hover:text-red-600 transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => (
  <AuthProvider>
    <FleetApp />
  </AuthProvider>
);

export default App;
