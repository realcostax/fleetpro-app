
import React, { useState } from 'react';
import { 
  Package, 
  Search,
  PackagePlus,
  PackageMinus
} from 'lucide-react';
import { Vehicle, InventoryItem, TransactionLog, TransactionType } from '../types';
import { useAuth } from './AuthContext';

interface InventoryManagerProps {
  inventory: InventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
  vehicles: Vehicle[];
  setLogs: React.Dispatch<React.SetStateAction<TransactionLog[]>>;
}

const InventoryManager: React.FC<InventoryManagerProps> = ({ 
  inventory, 
  setInventory, 
  vehicles, 
  setLogs 
}) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'consume' | 'receive'>('consume');
  const [searchQuery, setSearchQuery] = useState('');

  // Form States
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedItem, setSelectedItem] = useState('');
  const [qty, setQty] = useState(1);
  const [itemName, setItemName] = useState('');

  const handleReception = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || qty <= 0 || !user) return;

    setInventory(prev => {
      const existing = prev.find(i => i.name.toLowerCase() === itemName.toLowerCase());
      if (existing) {
        return prev.map(i => i.id === existing.id ? { ...i, quantity: i.quantity + qty } : i);
      }
      return [...prev, { id: crypto.randomUUID(), name: itemName, quantity: qty }];
    });

    const newLog: TransactionLog = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      vehiclePlate: 'WAREHOUSE',
      itemName: itemName,
      quantity: qty,
      type: TransactionType.RECEPTION,
      performedBy: user.username // Audit logging
    };
    setLogs(prev => [newLog, ...prev]);

    setItemName('');
    setQty(1);
  };

  const handleConsumption = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVehicle || !selectedItem || qty <= 0 || !user) return;

    const item = inventory.find(i => i.id === selectedItem);
    if (!item || item.quantity < qty) {
      alert("Insufficient stock!");
      return;
    }

    setInventory(prev => prev.map(i => i.id === selectedItem ? { ...i, quantity: i.quantity - qty } : i));

    const newLog: TransactionLog = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      vehiclePlate: selectedVehicle,
      itemName: item.name,
      quantity: qty,
      type: TransactionType.CONSUMPTION,
      performedBy: user.username // Audit logging
    };
    setLogs(prev => [newLog, ...prev]);

    setQty(1);
  };

  const filteredInventory = inventory.filter(i => 
    i.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="flex border-b border-slate-200">
            <button onClick={() => setActiveTab('consume')} className={`flex-1 py-4 text-sm font-bold transition-colors flex items-center justify-center gap-2 ${activeTab === 'consume' ? 'text-blue-600 bg-blue-50/50 border-b-2 border-blue-600' : 'text-slate-500'}`}><PackageMinus className="w-4 h-4" /> Use / Consume</button>
            <button onClick={() => setActiveTab('receive')} className={`flex-1 py-4 text-sm font-bold transition-colors flex items-center justify-center gap-2 ${activeTab === 'receive' ? 'text-emerald-600 bg-emerald-50/50 border-b-2 border-emerald-600' : 'text-slate-500'}`}><PackagePlus className="w-4 h-4" /> Receive Stock</button>
          </div>
          <div className="p-8">
            {activeTab === 'consume' ? (
              <form onSubmit={handleConsumption} className="space-y-6">
                <div><label className="block text-sm font-semibold text-slate-700 mb-2">Assign to Vehicle</label><select required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none" value={selectedVehicle} onChange={(e) => setSelectedVehicle(e.target.value)}><option value="">Select a Vehicle...</option>{vehicles.map(v => (<option key={v.plate} value={v.plate}>{v.plate} ({v.model || v.driver})</option>))}</select></div>
                <div><label className="block text-sm font-semibold text-slate-700 mb-2">Item</label><select required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none" value={selectedItem} onChange={(e) => setSelectedItem(e.target.value)}><option value="">Select Item...</option>{inventory.map(item => (<option key={item.id} value={item.id} disabled={item.quantity <= 0}>{item.name} ({item.quantity})</option>))}</select></div>
                <div><label className="block text-sm font-semibold text-slate-700 mb-2">Qty</label><input type="number" min="1" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" value={qty} onChange={(e) => setQty(parseInt(e.target.value) || 0)} /></div>
                <button type="submit" disabled={vehicles.length === 0 || inventory.length === 0} className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-slate-200 transition-all">Confirm Usage</button>
              </form>
            ) : (
              <form onSubmit={handleReception} className="space-y-6">
                <div><label className="block text-sm font-semibold text-slate-700 mb-2">Item Name</label><input type="text" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none" value={itemName} onChange={(e) => setItemName(e.target.value)} /></div>
                <div><label className="block text-sm font-semibold text-slate-700 mb-2">Qty</label><input type="number" min="1" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" value={qty} onChange={(e) => setQty(parseInt(e.target.value) || 0)} /></div>
                <button type="submit" className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700">Receive Stock</button>
              </form>
            )}
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-200"><h3 className="text-lg font-bold text-slate-900 mb-4">Stock Overview</h3><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="text" placeholder="Filter..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} /></div></div>
          <div className="flex-1 overflow-y-auto max-h-[400px]">
            <table className="w-full text-left">
              <thead className="bg-slate-50 sticky top-0"><tr className="text-[10px] text-slate-500 uppercase font-bold tracking-wider"><th className="px-6 py-3">Item</th><th className="px-6 py-3 text-right">Qty</th><th className="px-6 py-3 text-center">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">{filteredInventory.map((item) => (<tr key={item.id} className="hover:bg-slate-50 transition-colors"><td className="px-6 py-4 font-semibold text-slate-900">{item.name}</td><td className="px-6 py-4 text-right font-bold">{item.quantity}</td><td className="px-6 py-4 text-center"><span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${item.quantity < 5 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>{item.quantity < 5 ? 'Low' : 'OK'}</span></td></tr>))}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryManager;
